import {
  CashEvent,
  CheckStatus,
  ComputedQboApRow,
  ComputedQboArRow,
  ComputedSosPoRow,
  ComputedSosSoRow,
  ForecastWeekKey,
  ModelOutput,
  ReconciliationCheck,
  ReconciliationIssue,
  RiskFlag,
  WeekBucket,
  WeeklyCfColumn,
  WorkbookData,
} from '../types/cashflow';

export const FORECAST_WEEKS: ForecastWeekKey[] = [
  'W1',
  'W2',
  'W3',
  'W4',
  'W5',
  'W6',
  'W7',
  'W8',
  'W9',
  'W10',
  'W11',
  'W12',
  'W13',
  'W14',
  'W15',
  'W16',
];

const MS_PER_DAY = 86_400_000;

export function normalizeKey(val: string | undefined | null): string {
  return (val ?? '').trim().toUpperCase();
}

export function parseIsoDateUtc(dateStr: string | undefined | null): number | null {
  if (!dateStr) return null;
  const trimmed = dateStr.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utc = Date.UTC(year, month - 1, day);
  const d = new Date(utc);
  if (
    d.getUTCFullYear() !== year ||
    d.getUTCMonth() !== month - 1 ||
    d.getUTCDate() !== day
  ) {
    return null;
  }
  return utc;
}

export function formatIsoDateUtc(utcMs: number): string {
  const d = new Date(utcMs);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(dateStr: string, days: number): string {
  const base = parseIsoDateUtc(dateStr);
  if (base === null) return '';
  return formatIsoDateUtc(base + Math.round(days) * MS_PER_DAY);
}

export function addMonthsIso(dateStr: string, monthsToAdd: number): string {
  const base = parseIsoDateUtc(dateStr);
  if (base === null) return '';
  const d = new Date(base);
  const origDay = d.getUTCDate();
  const targetYear = d.getUTCFullYear() + Math.floor((d.getUTCMonth() + monthsToAdd) / 12);
  const targetMonth = (((d.getUTCMonth() + monthsToAdd) % 12) + 12) % 12;
  const lastDayOfTargetMonth = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const clampedDay = Math.min(origDay, lastDayOfTargetMonth);
  return formatIsoDateUtc(Date.UTC(targetYear, targetMonth, clampedDay));
}

export function computeWeekBucket(
  cashDateStr: string | undefined | null,
  forecastStartDateStr: string
): WeekBucket {
  const cashMs = parseIsoDateUtc(cashDateStr);
  const startMs = parseIsoDateUtc(forecastStartDateStr);
  if (cashMs === null || startMs === null) return 'Missing_Date';
  const diffDays = Math.floor((cashMs - startMs) / MS_PER_DAY);
  const wk = Math.floor(diffDays / 7) + 1;
  if (wk < 1) return 'W0_Overdue';
  if (wk > 16) return 'W17_Beyond';
  return `W${wk}` as ForecastWeekKey;
}

export function round2(val: number): number {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}

function expandOpExEvents(data: WorkbookData): CashEvent[] {
  const { forecastStartDate } = data.rules;
  const startMs = parseIsoDateUtc(forecastStartDate);
  if (startMs === null) return [];
  const end16Ms = startMs + 16 * 7 * MS_PER_DAY - MS_PER_DAY; // inclusive end of W16
  const events: CashEvent[] = [];

  for (const row of data.otherOpEx) {
    if (!Number.isFinite(row.amount) || row.amount <= 0) continue;
    const firstMs = parseIsoDateUtc(row.firstPayDate);
    if (firstMs === null) {
      events.push({
        id: `opex-${row.id}-missing`,
        date: '',
        week: 'Missing_Date',
        source: 'Fixed OpEx',
        docNo: row.category.toUpperCase(),
        counterparty: row.itemName,
        direction: 'Outflow',
        confidence: row.confidence,
        amount: round2(row.amount),
        sourceTab: 'rules',
      });
      continue;
    }

    const endMs = row.endDate ? parseIsoDateUtc(row.endDate) : null;

    if (row.frequency === 'One-Off') {
      if (endMs !== null && firstMs > endMs) continue;
      const week = computeWeekBucket(row.firstPayDate, forecastStartDate);
      events.push({
        id: `opex-${row.id}-${row.firstPayDate}`,
        date: row.firstPayDate,
        week,
        source: 'Fixed OpEx',
        docNo: row.category.toUpperCase(),
        counterparty: row.itemName,
        direction: 'Outflow',
        confidence: row.confidence,
        amount: round2(row.amount),
        sourceTab: 'rules',
      });
      continue;
    }

    if (row.frequency === 'Bi-Weekly') {
      const stepMs = 14 * MS_PER_DAY;
      let cursor = firstMs;
      if (cursor < startMs) {
        const jumps = Math.ceil((startMs - cursor) / stepMs);
        cursor += jumps * stepMs;
      }
      let idx = 0;
      while (cursor <= end16Ms && idx < 40) {
        if (endMs !== null && cursor > endMs) break;
        const dateStr = formatIsoDateUtc(cursor);
        const week = computeWeekBucket(dateStr, forecastStartDate);
        events.push({
          id: `opex-${row.id}-${dateStr}`,
          date: dateStr,
          week,
          source: 'Fixed OpEx',
          docNo: row.category.toUpperCase(),
          counterparty: row.itemName,
          direction: 'Outflow',
          confidence: row.confidence,
          amount: round2(row.amount),
          sourceTab: 'rules',
        });
        cursor += stepMs;
        idx += 1;
      }
      continue;
    }

    if (row.frequency === 'Monthly') {
      let monthOffset = 0;
      let guard = 0;
      while (guard < 120) {
        const dateStr = addMonthsIso(row.firstPayDate, monthOffset);
        const ms = parseIsoDateUtc(dateStr);
        if (ms === null || ms > end16Ms) break;
        if (endMs !== null && ms > endMs) break;
        if (ms >= startMs) {
          const week = computeWeekBucket(dateStr, forecastStartDate);
          events.push({
            id: `opex-${row.id}-${dateStr}`,
            date: dateStr,
            week,
            source: 'Fixed OpEx',
            docNo: row.category.toUpperCase(),
            counterparty: row.itemName,
            direction: 'Outflow',
            confidence: row.confidence,
            amount: round2(row.amount),
            sourceTab: 'rules',
          });
        }
        monthOffset += 1;
        guard += 1;
      }
    }
  }

  return events;
}

export function runCashFlowModel(data: WorkbookData): ModelOutput {
  const { rules, vendorTerms, customerTerms } = data;
  const delayDays = rules.scenarioArDelayWeeks * 7;

  // 1. Compute 03_QBO_AR
  const computedAr: ComputedQboArRow[] = data.qboAr.map((row) => {
    const baseDate = row.overridePayDate.trim() || row.dueDate.trim();
    const effectivePayDate = baseDate ? addDays(baseDate, delayDays) : '';
    const rawWeek = computeWeekBucket(effectivePayDate, rules.forecastStartDate);
    let forecastWeek: WeekBucket = rawWeek;
    if (
      rawWeek === 'W0_Overdue' &&
      !row.overridePayDate.trim() &&
      rules.overdueArBucketRule !== 'W0_Overdue'
    ) {
      forecastWeek = rules.overdueArBucketRule;
    }
    return {
      ...row,
      effectivePayDate,
      rawWeek,
      forecastWeek,
      confidenceTier: 'Confirmed',
      cleanSoKey: normalizeKey(row.soRefNo),
    };
  });

  // 2. Compute 04_QBO_AP
  const computedAp: ComputedQboApRow[] = data.qboAp.map((row) => {
    const effectivePayDate = row.overridePayDate.trim() || row.dueDate.trim();
    const forecastWeek = computeWeekBucket(effectivePayDate, rules.forecastStartDate);
    return {
      ...row,
      effectivePayDate,
      forecastWeek,
      confidenceTier: 'Confirmed',
      cleanPoKey: normalizeKey(row.poRefNo),
    };
  });

  // Index QBO A/R by Clean_SO_Key and QBO A/P by Clean_PO_Key
  const arOpenBySoKey = new Map<string, number>();
  for (const ar of computedAr) {
    if (!ar.cleanSoKey) continue;
    arOpenBySoKey.set(
      ar.cleanSoKey,
      round2((arOpenBySoKey.get(ar.cleanSoKey) ?? 0) + ar.openBalance)
    );
  }

  const apOpenByPoKey = new Map<string, number>();
  for (const ap of computedAp) {
    if (!ap.cleanPoKey) continue;
    apOpenByPoKey.set(
      ap.cleanPoKey,
      round2((apOpenByPoKey.get(ap.cleanPoKey) ?? 0) + ap.openBalance)
    );
  }

  // Index Customer Terms & Vendor Terms
  const customerTermMap = new Map(
    customerTerms.map((t) => [normalizeKey(t.channelOrCustomer), t])
  );
  const vendorTermMap = new Map(
    vendorTerms.map((t) => [normalizeKey(t.supplierName), t])
  );

  // 3. Compute 05_SOS_Sales_Orders
  const computedSo: ComputedSosSoRow[] = data.sosSo.map((row) => {
    const cleanSoKey = normalizeKey(row.soNo);
    const termByCustomer = customerTermMap.get(normalizeKey(row.customer));
    const termByChannel = customerTermMap.get(normalizeKey(row.channel));
    const matchedTerm = termByCustomer ?? termByChannel;

    const depositPct =
      row.overrideDepositPct !== null && Number.isFinite(row.overrideDepositPct)
        ? row.overrideDepositPct
        : matchedTerm
          ? matchedTerm.depositPct
          : rules.defaultSoDepositPct;

    const finalPayOffsetDays = matchedTerm
      ? matchedTerm.finalPayOffsetDays
      : rules.defaultFinalPayLeadDays;

    const matchedQboArOpen = arOpenBySoKey.get(cleanSoKey) ?? 0;
    const statusActiveFlag: 0 | 1 =
      row.soStatus === 'Closed' || row.soStatus === 'Cancelled' || row.soStatus === 'Void'
        ? 0
        : 1;

    const depositTotal = row.orderValue * depositPct;
    const remainingDeposit =
      statusActiveFlag === 0 ? 0 : round2(Math.max(0, depositTotal - row.amountPaidSos));

    const depositDueDate =
      remainingDeposit === 0
        ? ''
        : row.overrideDepDate.trim() || (row.orderDate ? addDays(row.orderDate, 3) : '');

    const depositWeek: WeekBucket | '' =
      remainingDeposit === 0
        ? ''
        : computeWeekBucket(depositDueDate, rules.forecastStartDate);

    // Core deduplication formula: deduct paid/deposit and MAX(invoiced_sos, matched_qbo_ar_open)
    const remainingUnbilledFinal =
      statusActiveFlag === 0
        ? 0
        : round2(
            Math.max(
              0,
              row.orderValue -
                Math.max(row.amountPaidSos, depositTotal) -
                Math.max(row.amountInvoicedSos, matchedQboArOpen)
            )
          );

    const baseShipDate = row.overrideShipDate.trim() || row.expectedShipDate.trim();
    const finalPayDueDate =
      remainingUnbilledFinal === 0
        ? ''
        : baseShipDate
          ? addDays(baseShipDate, finalPayOffsetDays + delayDays)
          : '';

    const finalPayWeek: WeekBucket | '' =
      remainingUnbilledFinal === 0
        ? ''
        : computeWeekBucket(finalPayDueDate, rules.forecastStartDate);

    return {
      ...row,
      cleanSoKey,
      depositPct,
      finalPayOffsetDays,
      matchedQboArOpen,
      statusActiveFlag,
      remainingDeposit,
      depositDueDate,
      depositWeek,
      remainingUnbilledFinal,
      finalPayDueDate,
      finalPayWeek,
      confidenceTier: 'Estimated',
    };
  });

  // 4. Compute 06_SOS_Purchase_Orders (with Paid A/P Resurrection Trap protection)
  const computedPo: ComputedSosPoRow[] = data.sosPo.map((row) => {
    const cleanPoKey = normalizeKey(row.poNo);
    const matchedVendor = vendorTermMap.get(normalizeKey(row.supplier));
    const vendorTermMatched = Boolean(matchedVendor);

    const prepayPct =
      row.overridePrepayPct !== null && Number.isFinite(row.overridePrepayPct)
        ? row.overridePrepayPct
        : matchedVendor
          ? matchedVendor.prepayPct
          : 0;
    const prepayTimingDays = matchedVendor ? matchedVendor.prepayTimingDays : 0;
    const netTermsDays = matchedVendor ? matchedVendor.netTermsDays : 30;

    const matchedQboApOpen = apOpenByPoKey.get(cleanPoKey) ?? 0;
    const statusActiveFlag: 0 | 1 =
      row.poStatus === 'Closed' || row.poStatus === 'Cancelled' || row.poStatus === 'Received'
        ? 0
        : 1;

    const remainingPrepayment =
      statusActiveFlag === 0
        ? 0
        : round2(Math.max(0, row.poAmount * prepayPct - row.prepaymentPaid));

    const prepayDueDate =
      remainingPrepayment === 0
        ? ''
        : row.poDate
          ? addDays(row.poDate, prepayTimingDays)
          : '';

    const prepayWeek: WeekBucket | '' =
      remainingPrepayment === 0
        ? ''
        : computeWeekBucket(prepayDueDate, rules.forecastStartDate);

    // Prevent Paid A/P Resurrection: received goods are handled by QBO A/P (or already paid)
    // Also deduct pre-receipt QBO A/P overlap via MAX(Received_Amount, Matched_QBO_AP_Open)
    const remainingUnbilledBalance =
      statusActiveFlag === 0
        ? 0
        : round2(
            Math.max(
              0,
              (row.poAmount - Math.max(row.receivedAmount, matchedQboApOpen)) *
                (1 - prepayPct)
            )
          );

    const baseReceiptDate =
      row.overrideReceiptDate.trim() || row.expectedReceiptDate.trim();
    const balanceDueDate =
      remainingUnbilledBalance === 0
        ? ''
        : row.overrideBalancePayDate.trim() ||
          (baseReceiptDate ? addDays(baseReceiptDate, netTermsDays) : '');

    const balanceWeek: WeekBucket | '' =
      remainingUnbilledBalance === 0
        ? ''
        : computeWeekBucket(balanceDueDate, rules.forecastStartDate);

    return {
      ...row,
      cleanPoKey,
      vendorTermMatched,
      prepayPct,
      prepayTimingDays,
      netTermsDays,
      matchedQboApOpen,
      statusActiveFlag,
      remainingPrepayment,
      prepayDueDate,
      prepayWeek,
      remainingUnbilledBalance,
      balanceDueDate,
      balanceWeek,
      confidenceTier: 'Estimated',
    };
  });

  // 5. Build complete Event Ledger for Drill-Down and Top 5 tables
  const events: CashEvent[] = [];

  for (const ar of computedAr) {
    if (ar.openBalance <= 0) continue;
    events.push({
      id: `ar-${ar.id}`,
      date: ar.effectivePayDate,
      week: ar.forecastWeek,
      source: 'QBO A/R',
      docNo: ar.invoiceNo,
      counterparty: ar.customer,
      direction: 'Inflow',
      confidence: 'Confirmed',
      amount: round2(ar.openBalance),
      sourceTab: 'qbo_ar',
    });
  }

  for (const so of computedSo) {
    if (so.remainingDeposit > 0 && so.depositWeek) {
      events.push({
        id: `so-dep-${so.id}`,
        date: so.depositDueDate,
        week: so.depositWeek,
        source: 'SOS SO Deposit',
        docNo: so.soNo,
        counterparty: so.customer,
        direction: 'Inflow',
        confidence: 'Estimated',
        amount: so.remainingDeposit,
        sourceTab: 'sos_so',
      });
    }
    if (so.remainingUnbilledFinal > 0 && so.finalPayWeek) {
      events.push({
        id: `so-fin-${so.id}`,
        date: so.finalPayDueDate,
        week: so.finalPayWeek,
        source: 'SOS SO Final',
        docNo: so.soNo,
        counterparty: so.customer,
        direction: 'Inflow',
        confidence: 'Estimated',
        amount: so.remainingUnbilledFinal,
        sourceTab: 'sos_so',
      });
    }
  }

  for (const ap of computedAp) {
    if (ap.openBalance <= 0) continue;
    events.push({
      id: `ap-${ap.id}`,
      date: ap.effectivePayDate,
      week: ap.forecastWeek,
      source: 'QBO A/P',
      docNo: ap.billNo,
      counterparty: ap.vendor,
      direction: 'Outflow',
      confidence: 'Confirmed',
      amount: round2(ap.openBalance),
      sourceTab: 'qbo_ap',
    });
  }

  for (const po of computedPo) {
    if (po.remainingPrepayment > 0 && po.prepayWeek) {
      events.push({
        id: `po-pre-${po.id}`,
        date: po.prepayDueDate,
        week: po.prepayWeek,
        source: 'SOS PO Prepay',
        docNo: po.poNo,
        counterparty: po.supplier,
        direction: 'Outflow',
        confidence: 'Estimated',
        amount: po.remainingPrepayment,
        sourceTab: 'sos_po',
      });
    }
    if (po.remainingUnbilledBalance > 0 && po.balanceWeek) {
      events.push({
        id: `po-bal-${po.id}`,
        date: po.balanceDueDate,
        week: po.balanceWeek,
        source: 'SOS PO Balance',
        docNo: po.poNo,
        counterparty: po.supplier,
        direction: 'Outflow',
        confidence: 'Estimated',
        amount: po.remainingUnbilledBalance,
        sourceTab: 'sos_po',
      });
    }
  }

  const opExEvents = expandOpExEvents(data);
  events.push(...opExEvents);

  // 6. Build 02_Weekly_CF_Engine columns (W0_Overdue, W1..W16, W17_Beyond)
  const bucketKeys: Array<'W0_Overdue' | ForecastWeekKey | 'W17_Beyond'> = [
    'W0_Overdue',
    ...FORECAST_WEEKS,
    'W17_Beyond',
  ];

  const weeklyColumns: WeeklyCfColumn[] = [];
  let rollingCash = round2(rules.beginningBankCash);

  for (const key of bucketKeys) {
    const isForecastWeek = key !== 'W0_Overdue' && key !== 'W17_Beyond';
    const weekIdx = isForecastWeek ? Number(key.slice(1)) - 1 : -1;
    const weekStartDate = isForecastWeek
      ? addDays(rules.forecastStartDate, weekIdx * 7)
      : '';
    const weekEndDate = isForecastWeek
      ? addDays(rules.forecastStartDate, weekIdx * 7 + 6)
      : '';

    const weekEvents = events.filter((e) => e.week === key);

    const inflowsQboAr = round2(
      weekEvents
        .filter((e) => e.source === 'QBO A/R')
        .reduce((s, e) => s + e.amount, 0)
    );
    const inflowsSosSoDeposit = round2(
      weekEvents
        .filter((e) => e.source === 'SOS SO Deposit')
        .reduce((s, e) => s + e.amount, 0)
    );
    const inflowsSosSoFinal = round2(
      weekEvents
        .filter((e) => e.source === 'SOS SO Final')
        .reduce((s, e) => s + e.amount, 0)
    );

    const confirmedInflows = inflowsQboAr;
    const estimatedInflows = round2(inflowsSosSoDeposit + inflowsSosSoFinal);
    const totalInflows = round2(confirmedInflows + estimatedInflows);

    const outflowsQboAp = round2(
      weekEvents
        .filter((e) => e.source === 'QBO A/P')
        .reduce((s, e) => s + e.amount, 0)
    );
    const outflowsSosPoPrepay = round2(
      weekEvents
        .filter((e) => e.source === 'SOS PO Prepay')
        .reduce((s, e) => s + e.amount, 0)
    );
    const outflowsSosPoBalance = round2(
      weekEvents
        .filter((e) => e.source === 'SOS PO Balance')
        .reduce((s, e) => s + e.amount, 0)
    );
    const outflowsOtherOpEx = round2(
      weekEvents
        .filter((e) => e.source === 'Fixed OpEx')
        .reduce((s, e) => s + e.amount, 0)
    );

    const confirmedOpEx = round2(
      weekEvents
        .filter((e) => e.source === 'Fixed OpEx' && e.confidence === 'Confirmed')
        .reduce((s, e) => s + e.amount, 0)
    );
    const estimatedOpEx = round2(
      weekEvents
        .filter((e) => e.source === 'Fixed OpEx' && e.confidence === 'Estimated')
        .reduce((s, e) => s + e.amount, 0)
    );

    const confirmedOutflows = round2(outflowsQboAp + confirmedOpEx);
    const estimatedOutflows = round2(
      outflowsSosPoPrepay + outflowsSosPoBalance + estimatedOpEx
    );
    const totalOutflows = round2(
      outflowsQboAp + outflowsSosPoPrepay + outflowsSosPoBalance + outflowsOtherOpEx
    );
    const netWeeklyCashFlow = round2(totalInflows - totalOutflows);

    let beginningCash: number | null = null;
    let endingCash: number | null = null;
    let cashCushion: number | null = null;
    let riskFlag: RiskFlag | null = null;

    if (isForecastWeek) {
      beginningCash = rollingCash;
      endingCash = round2(beginningCash + netWeeklyCashFlow);
      cashCushion = round2(endingCash - rules.minCashThreshold);
      riskFlag =
        endingCash < 0
          ? 'CRITICAL - NEGATIVE'
          : endingCash < rules.minCashThreshold
            ? 'WARNING - BELOW MIN'
            : 'OK';
      rollingCash = endingCash;
    }

    weeklyColumns.push({
      key,
      label:
        key === 'W0_Overdue' ? 'W0 Overdue' : key === 'W17_Beyond' ? 'W17+ Beyond' : key,
      weekStartDate,
      weekEndDate,
      beginningCash,
      inflowsQboAr,
      inflowsSosSoDeposit,
      inflowsSosSoFinal,
      confirmedInflows,
      estimatedInflows,
      totalInflows,
      outflowsQboAp,
      outflowsSosPoPrepay,
      outflowsSosPoBalance,
      outflowsOtherOpEx,
      confirmedOutflows,
      estimatedOutflows,
      totalOutflows,
      netWeeklyCashFlow,
      endingCash,
      cashCushion,
      riskFlag,
    });
  }

  const forecast16Weeks = weeklyColumns.filter(
    (c) => c.key !== 'W0_Overdue' && c.key !== 'W17_Beyond'
  );

  // Aggregate 16-week KPIs
  let lowestCashBalance = Infinity;
  let lowestCashWeek: ForecastWeekKey = 'W1';
  let weeksBelowThreshold = 0;
  let negativeCashWeeks = 0;

  for (const col of forecast16Weeks) {
    const end = col.endingCash ?? 0;
    if (end < lowestCashBalance) {
      lowestCashBalance = end;
      lowestCashWeek = col.key as ForecastWeekKey;
    }
    if (end < rules.minCashThreshold) weeksBelowThreshold += 1;
    if (end < 0) negativeCashWeeks += 1;
  }

  const sumCol = (fn: (c: WeeklyCfColumn) => number) =>
    round2(forecast16Weeks.reduce((acc, c) => acc + fn(c), 0));

  const totals16W = {
    inflowsQboAr: sumCol((c) => c.inflowsQboAr),
    inflowsSosSoDeposit: sumCol((c) => c.inflowsSosSoDeposit),
    inflowsSosSoFinal: sumCol((c) => c.inflowsSosSoFinal),
    confirmedInflows: sumCol((c) => c.confirmedInflows),
    estimatedInflows: sumCol((c) => c.estimatedInflows),
    totalInflows: sumCol((c) => c.totalInflows),
    outflowsQboAp: sumCol((c) => c.outflowsQboAp),
    outflowsSosPoPrepay: sumCol((c) => c.outflowsSosPoPrepay),
    outflowsSosPoBalance: sumCol((c) => c.outflowsSosPoBalance),
    outflowsOtherOpEx: sumCol((c) => c.outflowsOtherOpEx),
    confirmedOutflows: sumCol((c) => c.confirmedOutflows),
    estimatedOutflows: sumCol((c) => c.estimatedOutflows),
    totalOutflows: sumCol((c) => c.totalOutflows),
    netCashFlow: sumCol((c) => c.netWeeklyCashFlow),
    endingCashW16: forecast16Weeks[forecast16Weeks.length - 1]?.endingCash ?? rules.beginningBankCash,
    lowestCashBalance: lowestCashBalance === Infinity ? rules.beginningBankCash : lowestCashBalance,
    lowestCashWeek,
    weeksBelowThreshold,
    negativeCashWeeks,
  };

  // 7. Build 08_Reconciliation_Checks (6 automated audit gates)
  const isDatedBucket = (w: WeekBucket | ''): boolean =>
    w !== '' && w !== 'Missing_Date';

  // CHK-01: Full Amount Tie-Out
  const arRawTotal = round2(computedAr.reduce((s, r) => s + r.openBalance, 0));
  const arBucketed = round2(
    computedAr
      .filter((r) => isDatedBucket(r.forecastWeek))
      .reduce((s, r) => s + r.openBalance, 0)
  );
  const arMissing = round2(
    computedAr
      .filter((r) => r.forecastWeek === 'Missing_Date')
      .reduce((s, r) => s + r.openBalance, 0)
  );

  const apRawTotal = round2(computedAp.reduce((s, r) => s + r.openBalance, 0));
  const apBucketed = round2(
    computedAp
      .filter((r) => isDatedBucket(r.forecastWeek))
      .reduce((s, r) => s + r.openBalance, 0)
  );
  const apMissing = round2(
    computedAp
      .filter((r) => r.forecastWeek === 'Missing_Date')
      .reduce((s, r) => s + r.openBalance, 0)
  );

  const soRawTotal = round2(computedSo.reduce((s, r) => s + r.orderValue, 0));
  const soBucketed = round2(
    computedSo.reduce(
      (s, r) =>
        s +
        (isDatedBucket(r.depositWeek) ? r.remainingDeposit : 0) +
        (isDatedBucket(r.finalPayWeek) ? r.remainingUnbilledFinal : 0),
      0
    )
  );
  const soMissing = round2(
    computedSo.reduce(
      (s, r) =>
        s +
        (r.depositWeek === 'Missing_Date' ? r.remainingDeposit : 0) +
        (r.finalPayWeek === 'Missing_Date' ? r.remainingUnbilledFinal : 0),
      0
    )
  );
  const soAdjustments = round2(
    computedSo.reduce(
      (s, r) => s + (r.orderValue - r.remainingDeposit - r.remainingUnbilledFinal),
      0
    )
  );

  const poRawTotal = round2(computedPo.reduce((s, r) => s + r.poAmount, 0));
  const poBucketed = round2(
    computedPo.reduce(
      (s, r) =>
        s +
        (isDatedBucket(r.prepayWeek) ? r.remainingPrepayment : 0) +
        (isDatedBucket(r.balanceWeek) ? r.remainingUnbilledBalance : 0),
      0
    )
  );
  const poMissing = round2(
    computedPo.reduce(
      (s, r) =>
        s +
        (r.prepayWeek === 'Missing_Date' ? r.remainingPrepayment : 0) +
        (r.balanceWeek === 'Missing_Date' ? r.remainingUnbilledBalance : 0),
      0
    )
  );
  const poAdjustments = round2(
    computedPo.reduce(
      (s, r) => s + (r.poAmount - r.remainingPrepayment - r.remainingUnbilledBalance),
      0
    )
  );

  const tieOutBreakdown = [
    {
      table: '03 QBO A/R (Open Balance)',
      rawTotal: arRawTotal,
      bucketedTotal: arBucketed,
      adjustmentsAndDeductions: 0,
      unallocatedMissingDate: arMissing,
      variance: round2(arRawTotal - arBucketed),
    },
    {
      table: '04 QBO A/P (Open Balance)',
      rawTotal: apRawTotal,
      bucketedTotal: apBucketed,
      adjustmentsAndDeductions: 0,
      unallocatedMissingDate: apMissing,
      variance: round2(apRawTotal - apBucketed),
    },
    {
      table: '05 SOS Sales Orders (Order Value)',
      rawTotal: soRawTotal,
      bucketedTotal: soBucketed,
      adjustmentsAndDeductions: soAdjustments,
      unallocatedMissingDate: soMissing,
      variance: round2(soRawTotal - (soBucketed + soAdjustments)),
    },
    {
      table: '06 SOS Purchase Orders (PO Amount)',
      rawTotal: poRawTotal,
      bucketedTotal: poBucketed,
      adjustmentsAndDeductions: poAdjustments,
      unallocatedMissingDate: poMissing,
      variance: round2(poRawTotal - (poBucketed + poAdjustments)),
    },
  ];

  const chk1Issues: ReconciliationIssue[] = tieOutBreakdown
    .filter((t) => Math.abs(t.variance) >= 0.01)
    .map((t) => ({
      docNo: t.table.slice(0, 6).trim(),
      sourceTab: t.table.startsWith('03')
        ? 'qbo_ar'
        : t.table.startsWith('04')
          ? 'qbo_ap'
          : t.table.startsWith('05')
            ? 'sos_so'
            : 'sos_po',
      sourceLabel: t.table,
      detail: `Unallocated amount outside dated buckets (W0 to W17+): ${t.unallocatedMissingDate > 0 ? 'caused by missing dates' : 'formula discrepancy'}`,
      amount: Math.abs(t.variance),
    }));

  const chk1: ReconciliationCheck = {
    id: 'CHK-01',
    title: 'Full Amount Tie-Out (No Dollar Left Behind)',
    purpose:
      'Verifies Raw Imported Totals = Bucketed (W0 + W1..W16 + W17+) + Paid / Received / Closed / Deduplicated Adjustments within $0.01.',
    status: chk1Issues.length > 0 ? 'FAIL' : 'PASS',
    issueCount: chk1Issues.length,
    affectedAmount: round2(chk1Issues.reduce((s, i) => s + i.amount, 0)),
    summary:
      chk1Issues.length === 0
        ? '100% of imported open balances and orders reconcile across W0, W1-W16, W17+, and deductions.'
        : `${chk1Issues.length} table(s) have unallocated balances outside dated week buckets.`,
    issues: chk1Issues,
  };

  // CHK-02: Duplicate Document IDs
  const chk2Issues: ReconciliationIssue[] = [];
  const checkDupes = <T,>(
    rows: T[],
    getKey: (r: T) => string,
    getAmount: (r: T) => number,
    sourceTab: 'qbo_ar' | 'qbo_ap' | 'sos_so' | 'sos_po',
    sourceLabel: string
  ) => {
    const counts = new Map<string, { count: number; total: number }>();
    for (const r of rows) {
      const k = normalizeKey(getKey(r));
      if (!k) continue;
      const prev = counts.get(k) ?? { count: 0, total: 0 };
      counts.set(k, { count: prev.count + 1, total: round2(prev.total + getAmount(r)) });
    }
    for (const [k, info] of counts.entries()) {
      if (info.count > 1) {
        chk2Issues.push({
          docNo: k,
          sourceTab,
          sourceLabel,
          detail: `Appears ${info.count} times in ${sourceLabel}. Clear duplicate paste rows.`,
          amount: info.total,
        });
      }
    }
  };
  checkDupes(computedAr, (r) => r.invoiceNo, (r) => r.openBalance, 'qbo_ar', '03 QBO A/R');
  checkDupes(computedAp, (r) => r.billNo, (r) => r.openBalance, 'qbo_ap', '04 QBO A/P');
  checkDupes(computedSo, (r) => r.soNo, (r) => r.orderValue, 'sos_so', '05 SOS Sales Orders');
  checkDupes(computedPo, (r) => r.poNo, (r) => r.poAmount, 'sos_po', '06 SOS Purchase Orders');

  const chk2: ReconciliationCheck = {
    id: 'CHK-02',
    title: 'Duplicate Document ID Detection',
    purpose:
      'Scans Invoice_No, Bill_No, SO_No, and PO_No for duplicate rows from overlapping weekly exports.',
    status: chk2Issues.length > 0 ? 'FAIL' : 'PASS',
    issueCount: chk2Issues.length,
    affectedAmount: round2(chk2Issues.reduce((s, i) => s + i.amount, 0)),
    summary:
      chk2Issues.length === 0
        ? 'No duplicate invoice, bill, sales order, or purchase order numbers detected.'
        : `${chk2Issues.length} duplicate document ID(s) detected across source tables.`,
    issues: chk2Issues,
  };

  // CHK-03: Missing Critical Dates
  const chk3Issues: ReconciliationIssue[] = [];
  for (const ar of computedAr) {
    if (ar.openBalance > 0 && ar.forecastWeek === 'Missing_Date') {
      chk3Issues.push({
        docNo: ar.invoiceNo,
        sourceTab: 'qbo_ar',
        sourceLabel: '03 QBO A/R',
        detail: `${ar.customer} invoice is missing Due_Date / Override_Pay_Date.`,
        amount: ar.openBalance,
      });
    }
  }
  for (const ap of computedAp) {
    if (ap.openBalance > 0 && ap.forecastWeek === 'Missing_Date') {
      chk3Issues.push({
        docNo: ap.billNo,
        sourceTab: 'qbo_ap',
        sourceLabel: '04 QBO A/P',
        detail: `${ap.vendor} bill is missing Due_Date / Override_Pay_Date.`,
        amount: ap.openBalance,
      });
    }
  }
  for (const so of computedSo) {
    if (so.remainingDeposit > 0 && so.depositWeek === 'Missing_Date') {
      chk3Issues.push({
        docNo: so.soNo,
        sourceTab: 'sos_so',
        sourceLabel: '05 SOS Sales Orders',
        detail: `${so.customer} deposit event is missing Order_Date / Override_Dep_Date.`,
        amount: so.remainingDeposit,
      });
    }
    if (so.remainingUnbilledFinal > 0 && so.finalPayWeek === 'Missing_Date') {
      chk3Issues.push({
        docNo: so.soNo,
        sourceTab: 'sos_so',
        sourceLabel: '05 SOS Sales Orders',
        detail: `${so.customer} final payment event is missing Expected_Ship_Date / Override_Ship_Date.`,
        amount: so.remainingUnbilledFinal,
      });
    }
  }
  for (const po of computedPo) {
    if (po.remainingPrepayment > 0 && po.prepayWeek === 'Missing_Date') {
      chk3Issues.push({
        docNo: po.poNo,
        sourceTab: 'sos_po',
        sourceLabel: '06 SOS Purchase Orders',
        detail: `${po.supplier} prepayment event is missing PO_Date.`,
        amount: po.remainingPrepayment,
      });
    }
    if (po.remainingUnbilledBalance > 0 && po.balanceWeek === 'Missing_Date') {
      chk3Issues.push({
        docNo: po.poNo,
        sourceTab: 'sos_po',
        sourceLabel: '06 SOS Purchase Orders',
        detail: `${po.supplier} balance payment is missing Expected_Receipt_Date / Override_Balance_Pay_Date.`,
        amount: po.remainingUnbilledBalance,
      });
    }
  }

  const chk3: ReconciliationCheck = {
    id: 'CHK-03',
    title: 'Missing Critical Date Detection',
    purpose:
      'Catches active invoices, bills, sales orders, or purchase orders missing expected ship, receipt, or payment dates.',
    status: chk3Issues.length > 0 ? 'FAIL' : 'PASS',
    issueCount: chk3Issues.length,
    affectedAmount: round2(chk3Issues.reduce((s, i) => s + i.amount, 0)),
    summary:
      chk3Issues.length === 0
        ? 'All active receivables, payables, and orders have valid forecast dates.'
        : `${chk3Issues.length} active cash flow event(s) are excluded from weekly buckets due to missing dates.`,
    issues: chk3Issues,
  };

  // CHK-04: Unmapped Vendor Terms
  const chk4Issues: ReconciliationIssue[] = computedPo
    .filter(
      (po) =>
        po.statusActiveFlag === 1 &&
        !po.vendorTermMatched &&
        (po.remainingPrepayment > 0 || po.remainingUnbilledBalance > 0)
    )
    .map((po) => ({
      docNo: po.poNo,
      sourceTab: 'rules' as const,
      sourceLabel: '06 SOS PO -> 07 Vendor Terms',
      detail: `Supplier "${po.supplier}" is not mapped in Vendor Terms (defaulting to 0% prepay / Net 30).`,
      amount: round2(po.remainingPrepayment + po.remainingUnbilledBalance),
    }));

  const chk4: ReconciliationCheck = {
    id: 'CHK-04',
    title: 'Unmapped Vendor Terms Warning',
    purpose:
      'Identifies active SOS Purchase Orders whose supplier does not exist in tbl_Vendor_Terms.',
    status: chk4Issues.length > 0 ? 'WARNING' : 'PASS',
    issueCount: chk4Issues.length,
    affectedAmount: round2(chk4Issues.reduce((s, i) => s + i.amount, 0)),
    summary:
      chk4Issues.length === 0
        ? 'All active PO suppliers match an explicit payment term profile.'
        : `${chk4Issues.length} active PO(s) use fallback Net 30 terms because the supplier is not in Vendor Terms.`,
    issues: chk4Issues,
  };

  // CHK-05: Cross-System Amount Inversion
  const chk5Issues: ReconciliationIssue[] = [];
  for (const so of computedSo) {
    if (so.matchedQboArOpen > so.orderValue + 0.01) {
      chk5Issues.push({
        docNo: so.soNo,
        sourceTab: 'sos_so',
        sourceLabel: '05 SOS Sales Orders',
        detail: `Matched QBO A/R ($${so.matchedQboArOpen.toLocaleString('en-US')}) exceeds SO Order Value ($${so.orderValue.toLocaleString('en-US')}). Check SO_Ref_No or tax mismatch.`,
        amount: round2(so.matchedQboArOpen - so.orderValue),
      });
    }
  }
  for (const po of computedPo) {
    if (po.matchedQboApOpen > po.poAmount + 0.01) {
      chk5Issues.push({
        docNo: po.poNo,
        sourceTab: 'sos_po',
        sourceLabel: '06 SOS Purchase Orders',
        detail: `Matched QBO A/P ($${po.matchedQboApOpen.toLocaleString('en-US')}) exceeds PO Amount ($${po.poAmount.toLocaleString('en-US')}). Check PO_Ref_No or change orders.`,
        amount: round2(po.matchedQboApOpen - po.poAmount),
      });
    }
  }

  const chk5: ReconciliationCheck = {
    id: 'CHK-05',
    title: 'Cross-System Amount Inversion',
    purpose:
      'Flags QBO A/R > SOS Order Value or QBO A/P > SOS PO Amount caused by reference typos or unsynced change orders.',
    status: chk5Issues.length > 0 ? 'FAIL' : 'PASS',
    issueCount: chk5Issues.length,
    affectedAmount: round2(chk5Issues.reduce((s, i) => s + i.amount, 0)),
    summary:
      chk5Issues.length === 0
        ? 'No cross-system amount inversions between QBO and SOS Inventory.'
        : `${chk5Issues.length} order(s) show QBO open balance exceeding the linked SOS order total.`,
    issues: chk5Issues,
  };

  // CHK-06: Overdue (W0) Exposure
  const chk6Issues: ReconciliationIssue[] = events
    .filter((e) => e.week === 'W0_Overdue')
    .map((e) => ({
      docNo: e.docNo,
      sourceTab: e.sourceTab,
      sourceLabel: e.source,
      detail: `${e.counterparty} (${e.direction}) due ${e.date} sits in W0 Overdue. Set an Override_Pay_Date to schedule into W1-W16.`,
      amount: e.amount,
    }));

  const chk6: ReconciliationCheck = {
    id: 'CHK-06',
    title: 'Historical Overdue (W0) Exposure',
    purpose:
      'Surfaces overdue A/R, A/P, or order events sitting in W0_Overdue so finance can assign realistic Override_Pay_Date targets.',
    status: chk6Issues.length > 0 ? 'WARNING' : 'PASS',
    issueCount: chk6Issues.length,
    affectedAmount: round2(chk6Issues.reduce((s, i) => s + i.amount, 0)),
    summary:
      chk6Issues.length === 0
        ? 'Zero unscheduled overdue items in the W0_Overdue bucket.'
        : `${chk6Issues.length} overdue item(s) remain in W0_Overdue and are excluded from W1-W16 cash balance projection.`,
    issues: chk6Issues,
  };

  const checks: ReconciliationCheck[] = [chk1, chk2, chk3, chk4, chk5, chk6];
  const healthStatus: CheckStatus = checks.some((c) => c.status === 'FAIL')
    ? 'FAIL'
    : checks.some((c) => c.status === 'WARNING')
      ? 'WARNING'
      : 'PASS';

  // Top 5 Receivables & Payables in Next 4 Weeks (W1..W4)
  const nearTermWeeks = new Set<WeekBucket>(['W1', 'W2', 'W3', 'W4']);
  const top4WeekReceivables = events
    .filter((e) => e.direction === 'Inflow' && nearTermWeeks.has(e.week))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  const top4WeekPayables = events
    .filter((e) => e.direction === 'Outflow' && nearTermWeeks.has(e.week))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return {
    qboAr: computedAr,
    qboAp: computedAp,
    sosSo: computedSo,
    sosPo: computedPo,
    events,
    weeklyColumns,
    forecast16Weeks,
    totals16W,
    checks,
    healthStatus,
    top4WeekReceivables,
    top4WeekPayables,
    tieOutBreakdown,
  };
}
