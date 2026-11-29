import {
  BalanceTrigger,
  ConfidenceTier,
  CustomerTermRow,
  OpExCategory,
  OpExFrequency,
  OtherOpExRow,
  PoStatus,
  QboApRow,
  QboArRow,
  SoStatus,
  SosPoRow,
  SosSoRow,
  VendorTermRow,
  WorkbookData,
} from '../types/cashflow';

export type CsvImportTarget =
  | 'qbo_ar'
  | 'qbo_ap'
  | 'sos_so'
  | 'sos_po'
  | 'vendor_terms'
  | 'customer_terms'
  | 'other_opex';

export interface CsvTargetSpec {
  target: CsvImportTarget;
  label: string;
  requiredHeaders: string[];
  optionalHeaders: string[];
  sampleCsv: string;
}

export const CSV_TARGET_SPECS: CsvTargetSpec[] = [
  {
    target: 'qbo_ar',
    label: '03 QBO A/R (Open Invoices)',
    requiredHeaders: [
      'Invoice_No',
      'Customer',
      'SO_Ref_No',
      'Invoice_Date',
      'Due_Date',
      'Total_Amount',
      'Open_Balance',
    ],
    optionalHeaders: ['Override_Pay_Date'],
    sampleCsv:
      'Invoice_No,Customer,SO_Ref_No,Invoice_Date,Due_Date,Total_Amount,Open_Balance,Override_Pay_Date\nINV-4150,Metro Pet Supply,SO-2150,2026-12-08,2027-01-07,22500,22500,',
  },
  {
    target: 'qbo_ap',
    label: '04 QBO A/P (Unpaid Bills)',
    requiredHeaders: [
      'Bill_No',
      'Vendor',
      'PO_Ref_No',
      'Bill_Date',
      'Due_Date',
      'Bill_Total',
      'Open_Balance',
    ],
    optionalHeaders: ['Override_Pay_Date'],
    sampleCsv:
      'Bill_No,Vendor,PO_Ref_No,Bill_Date,Due_Date,Bill_Total,Open_Balance,Override_Pay_Date\nBILL-8855,Pacific Pet Packaging Co.,PO-1105,2026-12-08,2027-01-07,16400,16400,',
  },
  {
    target: 'sos_so',
    label: '05 SOS Sales Orders',
    requiredHeaders: [
      'SO_No',
      'Customer',
      'Channel',
      'SO_Status',
      'Order_Date',
      'Expected_Ship_Date',
      'Order_Value',
      'Amount_Paid_SOS',
      'Amount_Invoiced_SOS',
    ],
    optionalHeaders: ['Override_Deposit_Pct', 'Override_Dep_Date', 'Override_Ship_Date'],
    sampleCsv:
      'SO_No,Customer,Channel,SO_Status,Order_Date,Expected_Ship_Date,Order_Value,Amount_Paid_SOS,Amount_Invoiced_SOS\nSO-2155,Alpine Pet Retail,Wholesale,Open,2026-12-10,2027-01-20,38000,0,0',
  },
  {
    target: 'sos_po',
    label: '06 SOS Purchase Orders',
    requiredHeaders: [
      'PO_No',
      'Supplier',
      'PO_Status',
      'PO_Date',
      'Expected_Receipt_Date',
      'PO_Amount',
      'Received_Amount',
      'Prepayment_Paid',
      'Payment_Terms_SOS',
    ],
    optionalHeaders: [
      'Override_Prepay_Pct',
      'Override_Receipt_Date',
      'Override_Balance_Pay_Date',
    ],
    sampleCsv:
      'PO_No,Supplier,PO_Status,PO_Date,Expected_Receipt_Date,PO_Amount,Received_Amount,Prepayment_Paid,Payment_Terms_SOS\nPO-1110,Midwest Organic Protein Mills,Open,2026-12-12,2027-01-26,42000,0,0,20% Prepay / Net 15',
  },
  {
    target: 'vendor_terms',
    label: '07 Vendor Payment Terms',
    requiredHeaders: [
      'Supplier_Name',
      'Prepay_Pct',
      'Prepay_Timing_Days',
      'Balance_Trigger',
      'Net_Terms_Days',
    ],
    optionalHeaders: ['Notes'],
    sampleCsv:
      'Supplier_Name,Prepay_Pct,Prepay_Timing_Days,Balance_Trigger,Net_Terms_Days,Notes\nNordic Rawhide Tannery,0.25,0,On_Receipt,30,Agreed Q1 terms',
  },
  {
    target: 'customer_terms',
    label: '07 Customer Default Terms',
    requiredHeaders: [
      'Channel_or_Customer',
      'Deposit_Pct',
      'Final_Pct',
      'Final_Pay_Offset_Days',
    ],
    optionalHeaders: [],
    sampleCsv:
      'Channel_or_Customer,Deposit_Pct,Final_Pct,Final_Pay_Offset_Days\nRegional Distributors,0.4,0.6,-3',
  },
  {
    target: 'other_opex',
    label: '07 Fixed Operating Expenses',
    requiredHeaders: [
      'Item_Name',
      'Category',
      'Confidence',
      'Frequency',
      'Amount',
      'First_Pay_Date',
    ],
    optionalHeaders: ['End_Date'],
    sampleCsv:
      'Item_Name,Category,Confidence,Frequency,Amount,First_Pay_Date,End_Date\nCommercial Liability Insurance,Other,Confirmed,Monthly,1850,2026-12-28,',
  },
];

export function formatCurrency(value: number): string {
  const abs = Math.abs(value);
  const formatted = abs.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });
  return value < 0 ? `-${formatted}` : formatted;
}

export function formatCurrencyCompact(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(2)}M`;
  if (abs >= 1_000) return `${sign}$${(abs / 1_000).toFixed(1)}k`;
  return `${sign}$${Math.round(abs).toLocaleString('en-US')}`;
}

export function formatPercent(value: number): string {
  return `${(value * 100).toLocaleString('en-US', { maximumFractionDigits: 1 })}%`;
}

export function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Never';
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return '—';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const d = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function getBackupFilename(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `16-week-rolling-cash-flow-forecast-backup-${y}-${m}-${d}.json`;
}

export function validateBackupPayload(
  raw: unknown
): { ok: true; data: WorkbookData } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Backup file must contain a valid JSON object.' };
  }
  const obj = raw as Record<string, unknown>;
  const data = (obj.data && typeof obj.data === 'object' ? obj.data : obj) as Record<
    string,
    unknown
  >;

  if (!data.rules || typeof data.rules !== 'object') {
    return { ok: false, error: 'Backup is missing the required "rules" configuration object.' };
  }
  const rules = data.rules as Record<string, unknown>;
  if (
    typeof rules.forecastStartDate !== 'string' ||
    typeof rules.beginningBankCash !== 'number' ||
    typeof rules.minCashThreshold !== 'number'
  ) {
    return {
      ok: false,
      error:
        'Backup "rules" is invalid: forecastStartDate, beginningBankCash, and minCashThreshold are required.',
    };
  }

  const requiredArrays = [
    'vendorTerms',
    'customerTerms',
    'otherOpEx',
    'qboAr',
    'qboAp',
    'sosSo',
    'sosPo',
  ] as const;

  for (const key of requiredArrays) {
    if (!Array.isArray(data[key])) {
      return { ok: false, error: `Backup is missing required table array "${key}".` };
    }
  }

  return { ok: true, data: data as unknown as WorkbookData };
}

/** RFC-4180 compliant CSV parser handling quoted fields and escaped quotes */
export function parseCsvText(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  const text = csvText.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i += 1;
      row.push(field.trim());
      if (row.some((cell) => cell !== '')) rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field.trim());
      if (row.some((cell) => cell !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  row.push(field.trim());
  if (row.some((cell) => cell !== '')) rows.push(row);
  return rows;
}

function parseNumberStrict(raw: string, fieldName: string, rowNum: number): number {
  const cleaned = raw.replace(/[$,\s%]/g, '');
  if (cleaned === '') return 0;
  const num = Number(cleaned);
  if (!Number.isFinite(num)) {
    throw new Error(`Row ${rowNum}: "${fieldName}" must be a valid number (got "${raw}").`);
  }
  return num;
}

function parsePctStrict(raw: string, fieldName: string, rowNum: number): number {
  const trimmed = raw.trim();
  if (trimmed === '') return 0;
  const hasPct = trimmed.endsWith('%');
  const num = parseNumberStrict(trimmed, fieldName, rowNum);
  const ratio = hasPct || num > 1 ? num / 100 : num;
  if (ratio < 0 || ratio > 1) {
    throw new Error(
      `Row ${rowNum}: "${fieldName}" must be between 0% and 100% (got "${raw}").`
    );
  }
  return ratio;
}

function makeId(prefix: string, idx: number): string {
  return `${prefix}-csv-${Date.now()}-${idx}`;
}

export function parseCsvForTarget(
  target: CsvImportTarget,
  csvText: string
):
  | { ok: true; rows: unknown[] }
  | { ok: false; error: string } {
  const spec = CSV_TARGET_SPECS.find((s) => s.target === target);
  if (!spec) return { ok: false, error: 'Unsupported import target.' };

  const matrix = parseCsvText(csvText);
  if (matrix.length < 2) {
    return {
      ok: false,
      error: 'CSV must include a header row and at least one data row.',
    };
  }

  const headerIndex = new Map<string, number>();
  matrix[0].forEach((h, idx) => {
    headerIndex.set(h.trim().toLowerCase(), idx);
  });

  const missing = spec.requiredHeaders.filter(
    (req) => !headerIndex.has(req.toLowerCase())
  );
  if (missing.length > 0) {
    return {
      ok: false,
      error: `Missing required CSV column(s): ${missing.join(', ')}.`,
    };
  }

  const getCell = (row: string[], colName: string): string => {
    const idx = headerIndex.get(colName.toLowerCase());
    if (idx === undefined) return '';
    return (row[idx] ?? '').trim();
  };

  try {
    const dataRows = matrix.slice(1);
    if (target === 'qbo_ar') {
      const parsed: QboArRow[] = dataRows.map((r, i) => ({
        id: makeId('ar', i),
        invoiceNo: getCell(r, 'Invoice_No'),
        customer: getCell(r, 'Customer'),
        soRefNo: getCell(r, 'SO_Ref_No'),
        invoiceDate: getCell(r, 'Invoice_Date'),
        dueDate: getCell(r, 'Due_Date'),
        totalAmount: parseNumberStrict(getCell(r, 'Total_Amount'), 'Total_Amount', i + 2),
        openBalance: parseNumberStrict(getCell(r, 'Open_Balance'), 'Open_Balance', i + 2),
        overridePayDate: getCell(r, 'Override_Pay_Date'),
      }));
      return { ok: true, rows: parsed };
    }

    if (target === 'qbo_ap') {
      const parsed: QboApRow[] = dataRows.map((r, i) => ({
        id: makeId('ap', i),
        billNo: getCell(r, 'Bill_No'),
        vendor: getCell(r, 'Vendor'),
        poRefNo: getCell(r, 'PO_Ref_No'),
        billDate: getCell(r, 'Bill_Date'),
        dueDate: getCell(r, 'Due_Date'),
        billTotal: parseNumberStrict(getCell(r, 'Bill_Total'), 'Bill_Total', i + 2),
        openBalance: parseNumberStrict(getCell(r, 'Open_Balance'), 'Open_Balance', i + 2),
        overridePayDate: getCell(r, 'Override_Pay_Date'),
      }));
      return { ok: true, rows: parsed };
    }

    if (target === 'sos_so') {
      const validStatuses: SoStatus[] = ['Open', 'Partial', 'Closed', 'Cancelled', 'Void'];
      const parsed: SosSoRow[] = dataRows.map((r, i) => {
        const rawStatus = getCell(r, 'SO_Status') || 'Open';
        const status = validStatuses.find(
          (s) => s.toLowerCase() === rawStatus.toLowerCase()
        );
        if (!status) {
          throw new Error(
            `Row ${i + 2}: Invalid SO_Status "${rawStatus}". Expected one of ${validStatuses.join(', ')}.`
          );
        }
        const ovDepRaw = getCell(r, 'Override_Deposit_Pct');
        return {
          id: makeId('so', i),
          soNo: getCell(r, 'SO_No'),
          customer: getCell(r, 'Customer'),
          channel: getCell(r, 'Channel') || 'Wholesale',
          soStatus: status,
          orderDate: getCell(r, 'Order_Date'),
          expectedShipDate: getCell(r, 'Expected_Ship_Date'),
          orderValue: parseNumberStrict(getCell(r, 'Order_Value'), 'Order_Value', i + 2),
          amountPaidSos: parseNumberStrict(
            getCell(r, 'Amount_Paid_SOS'),
            'Amount_Paid_SOS',
            i + 2
          ),
          amountInvoicedSos: parseNumberStrict(
            getCell(r, 'Amount_Invoiced_SOS'),
            'Amount_Invoiced_SOS',
            i + 2
          ),
          overrideDepositPct:
            ovDepRaw === '' ? null : parsePctStrict(ovDepRaw, 'Override_Deposit_Pct', i + 2),
          overrideDepDate: getCell(r, 'Override_Dep_Date'),
          overrideShipDate: getCell(r, 'Override_Ship_Date'),
        };
      });
      return { ok: true, rows: parsed };
    }

    if (target === 'sos_po') {
      const validStatuses: PoStatus[] = ['Open', 'Partial', 'Received', 'Closed', 'Cancelled'];
      const parsed: SosPoRow[] = dataRows.map((r, i) => {
        const rawStatus = getCell(r, 'PO_Status') || 'Open';
        const status = validStatuses.find(
          (s) => s.toLowerCase() === rawStatus.toLowerCase()
        );
        if (!status) {
          throw new Error(
            `Row ${i + 2}: Invalid PO_Status "${rawStatus}". Expected one of ${validStatuses.join(', ')}.`
          );
        }
        const ovPreRaw = getCell(r, 'Override_Prepay_Pct');
        return {
          id: makeId('po', i),
          poNo: getCell(r, 'PO_No'),
          supplier: getCell(r, 'Supplier'),
          poStatus: status,
          poDate: getCell(r, 'PO_Date'),
          expectedReceiptDate: getCell(r, 'Expected_Receipt_Date'),
          poAmount: parseNumberStrict(getCell(r, 'PO_Amount'), 'PO_Amount', i + 2),
          receivedAmount: parseNumberStrict(
            getCell(r, 'Received_Amount'),
            'Received_Amount',
            i + 2
          ),
          prepaymentPaid: parseNumberStrict(
            getCell(r, 'Prepayment_Paid'),
            'Prepayment_Paid',
            i + 2
          ),
          paymentTermsSos: getCell(r, 'Payment_Terms_SOS'),
          overridePrepayPct:
            ovPreRaw === '' ? null : parsePctStrict(ovPreRaw, 'Override_Prepay_Pct', i + 2),
          overrideReceiptDate: getCell(r, 'Override_Receipt_Date'),
          overrideBalancePayDate: getCell(r, 'Override_Balance_Pay_Date'),
        };
      });
      return { ok: true, rows: parsed };
    }

    if (target === 'vendor_terms') {
      const parsed: VendorTermRow[] = dataRows.map((r, i) => {
        const rawTrig = getCell(r, 'Balance_Trigger');
        const balanceTrigger: BalanceTrigger =
          rawTrig.toLowerCase() === 'before_ship' ? 'Before_Ship' : 'On_Receipt';
        return {
          id: makeId('vt', i),
          supplierName: getCell(r, 'Supplier_Name'),
          prepayPct: parsePctStrict(getCell(r, 'Prepay_Pct'), 'Prepay_Pct', i + 2),
          prepayTimingDays: parseNumberStrict(
            getCell(r, 'Prepay_Timing_Days'),
            'Prepay_Timing_Days',
            i + 2
          ),
          balanceTrigger,
          netTermsDays: parseNumberStrict(
            getCell(r, 'Net_Terms_Days'),
            'Net_Terms_Days',
            i + 2
          ),
          notes: getCell(r, 'Notes'),
        };
      });
      return { ok: true, rows: parsed };
    }

    if (target === 'customer_terms') {
      const parsed: CustomerTermRow[] = dataRows.map((r, i) => ({
        id: makeId('ct', i),
        channelOrCustomer: getCell(r, 'Channel_or_Customer'),
        depositPct: parsePctStrict(getCell(r, 'Deposit_Pct'), 'Deposit_Pct', i + 2),
        finalPct: parsePctStrict(getCell(r, 'Final_Pct'), 'Final_Pct', i + 2),
        finalPayOffsetDays: parseNumberStrict(
          getCell(r, 'Final_Pay_Offset_Days'),
          'Final_Pay_Offset_Days',
          i + 2
        ),
      }));
      return { ok: true, rows: parsed };
    }

    // other_opex
    const validCategories: OpExCategory[] = ['Payroll', 'Rent', 'Tax', 'Debt', 'Other'];
    const validFreqs: OpExFrequency[] = ['Bi-Weekly', 'Monthly', 'One-Off'];
    const parsed: OtherOpExRow[] = dataRows.map((r, i) => {
      const rawCat = getCell(r, 'Category');
      const category =
        validCategories.find((c) => c.toLowerCase() === rawCat.toLowerCase()) ?? 'Other';
      const rawFreq = getCell(r, 'Frequency');
      const frequency =
        validFreqs.find((f) => f.toLowerCase() === rawFreq.toLowerCase()) ?? 'Monthly';
      const rawConf = getCell(r, 'Confidence');
      const confidence: ConfidenceTier =
        rawConf.toLowerCase() === 'estimated' ? 'Estimated' : 'Confirmed';
      return {
        id: makeId('op', i),
        itemName: getCell(r, 'Item_Name'),
        category,
        confidence,
        frequency,
        amount: parseNumberStrict(getCell(r, 'Amount'), 'Amount', i + 2),
        firstPayDate: getCell(r, 'First_Pay_Date'),
        endDate: getCell(r, 'End_Date'),
      };
    });
    return { ok: true, rows: parsed };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to parse CSV rows.',
    };
  }
}
