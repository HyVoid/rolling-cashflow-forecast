import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDays,
  computeWeekBucket,
  runCashFlowModel,
} from './calculations';
import { SEED_WORKBOOK_DATA } from '../data/seedData';
import {
  parseCsvForTarget,
  validateBackupPayload,
} from '../utils/io';
import { WorkbookData } from '../types/cashflow';

function cloneSeed(): WorkbookData {
  return JSON.parse(JSON.stringify(SEED_WORKBOOK_DATA)) as WorkbookData;
}

test('computeWeekBucket assigns W0_Overdue, W1..W16, W17_Beyond, and Missing_Date accurately', () => {
  const start = '2026-12-07';
  assert.equal(computeWeekBucket('', start), 'Missing_Date');
  assert.equal(computeWeekBucket('2026-12-06', start), 'W0_Overdue');
  assert.equal(computeWeekBucket('2026-12-07', start), 'W1');
  assert.equal(computeWeekBucket('2026-12-13', start), 'W1');
  assert.equal(computeWeekBucket('2026-12-14', start), 'W2');
  assert.equal(computeWeekBucket(addDays(start, 15 * 7 + 6), start), 'W16');
  assert.equal(computeWeekBucket(addDays(start, 16 * 7), start), 'W17_Beyond');
});

test('SOS Sales Order deduplication subtracts matched QBO A/R and prevents double counting', () => {
  const data = cloneSeed();
  const output = runCashFlowModel(data);
  // SO-2101: OrderValue 42000, Paid 12600 (30% deposit for Bark & Hound), Invoiced 29400, QBO AR INV-4118 open 29400
  const so2101 = output.sosSo.find((r) => r.soNo === 'SO-2101');
  assert.ok(so2101);
  assert.equal(so2101.matchedQboArOpen, 29400);
  assert.equal(so2101.remainingDeposit, 0);
  assert.equal(so2101.remainingUnbilledFinal, 0);

  // SO-2124: OrderValue 68000, Private Label (40% dep = 27200), Paid 10000 -> Remaining Deposit = 17200, Final = 40800
  const so2124 = output.sosSo.find((r) => r.soNo === 'SO-2124');
  assert.ok(so2124);
  assert.equal(so2124.remainingDeposit, 17200);
  assert.equal(so2124.remainingUnbilledFinal, 40800);
});

test('SOS Purchase Order avoids Paid A/P Resurrection Trap when partial receipt A/P is paid off', () => {
  const data = cloneSeed();
  // PO-1082: PO_Amount 64000, Received 32000, PrepayPct 20%, PrepaymentPaid 12800
  // Even if QBO A/P bill BILL-8819 is completely paid off (openBalance = 0),
  // remainingUnbilledBalance must remain (64000 - 32000) * (1 - 0.2) = 25600, NOT resurrect the paid 32000!
  data.qboAp = data.qboAp.map((b) =>
    b.billNo === 'BILL-8819' ? { ...b, openBalance: 0 } : b
  );
  const output = runCashFlowModel(data);
  const po1082 = output.sosPo.find((r) => r.poNo === 'PO-1082');
  assert.ok(po1082);
  assert.equal(po1082.remainingPrepayment, 0);
  assert.equal(po1082.remainingUnbilledBalance, 25600);
});

test('16-week cash balance chain obeys EndingCash_t = BeginningCash_t + Inflows_t - Outflows_t', () => {
  const data = cloneSeed();
  const output = runCashFlowModel(data);
  assert.equal(output.forecast16Weeks.length, 16);
  assert.equal(output.forecast16Weeks[0].beginningCash, data.rules.beginningBankCash);

  for (let i = 0; i < output.forecast16Weeks.length; i += 1) {
    const wk = output.forecast16Weeks[i];
    assert.ok(wk.beginningCash !== null && wk.endingCash !== null);
    assert.equal(
      Math.round((wk.beginningCash + wk.totalInflows - wk.totalOutflows) * 100),
      Math.round(wk.endingCash * 100)
    );
    if (i > 0) {
      assert.equal(wk.beginningCash, output.forecast16Weeks[i - 1].endingCash);
    }
  }
});

test('Scenario A/R Delay shifts QBO A/R and SO Final Payment dates by +7 days per week', () => {
  const baseData = cloneSeed();
  const delayedData = cloneSeed();
  delayedData.rules.scenarioArDelayWeeks = 1;

  const baseOut = runCashFlowModel(baseData);
  const delayedOut = runCashFlowModel(delayedData);

  const baseInv = baseOut.qboAr.find((r) => r.invoiceNo === 'INV-4118');
  const delayedInv = delayedOut.qboAr.find((r) => r.invoiceNo === 'INV-4118');
  assert.ok(baseInv && delayedInv);
  assert.equal(delayedInv.effectivePayDate, addDays(baseInv.effectivePayDate, 7));

  const baseSo = baseOut.sosSo.find((r) => r.soNo === 'SO-2119');
  const delayedSo = delayedOut.sosSo.find((r) => r.soNo === 'SO-2119');
  assert.ok(baseSo && delayedSo);
  assert.equal(delayedSo.finalPayDueDate, addDays(baseSo.finalPayDueDate, 7));
});

test('Reconciliation checks detect CHK-01 tie-out, CHK-02 duplicates, CHK-03 missing dates, CHK-04 unmapped vendor, CHK-05 inversion, CHK-06 W0 overdue', () => {
  const data = cloneSeed();
  // Seed has 1 unmapped vendor (Nordic Rawhide Tannery) and 1 W0 overdue A/P (BILL-8804)
  const seedOut = runCashFlowModel(data);
  const seedChk1 = seedOut.checks.find((c) => c.id === 'CHK-01')!;
  const seedChk4 = seedOut.checks.find((c) => c.id === 'CHK-04')!;
  const seedChk6 = seedOut.checks.find((c) => c.id === 'CHK-06')!;
  assert.equal(seedChk1.status, 'PASS');
  assert.equal(seedChk4.status, 'WARNING');
  assert.equal(seedChk6.status, 'WARNING');

  // Inject duplicate invoice, missing date, and A/R inversion
  data.qboAr.push({
    ...data.qboAr[1],
    id: 'ar-dup',
    openBalance: 50000, // pushes SO-2101 matched AR above OrderValue 42000
  });
  data.sosSo[2].expectedShipDate = '';

  const errOut = runCashFlowModel(data);
  assert.equal(errOut.checks.find((c) => c.id === 'CHK-02')!.status, 'FAIL');
  assert.equal(errOut.checks.find((c) => c.id === 'CHK-03')!.status, 'FAIL');
  assert.equal(errOut.checks.find((c) => c.id === 'CHK-05')!.status, 'FAIL');
  assert.equal(errOut.healthStatus, 'FAIL');
});

test('Backup validation and CSV import validate schemas cleanly', () => {
  const validRes = validateBackupPayload(cloneSeed());
  assert.equal(validRes.ok, true);

  const invalidRes = validateBackupPayload({ hello: 'world' });
  assert.equal(invalidRes.ok, false);

  const csvOk = parseCsvForTarget(
    'qbo_ar',
    'Invoice_No,Customer,SO_Ref_No,Invoice_Date,Due_Date,Total_Amount,Open_Balance\nINV-9001,"Acme, Pets Inc.",SO-9001,2026-12-08,2027-01-07,"$12,500",12500'
  );
  assert.equal(csvOk.ok, true);
  if (csvOk.ok) {
    assert.equal(csvOk.rows.length, 1);
  }

  const csvMissing = parseCsvForTarget('qbo_ar', 'Invoice_No,Customer\nINV-1,Test');
  assert.equal(csvMissing.ok, false);
});
