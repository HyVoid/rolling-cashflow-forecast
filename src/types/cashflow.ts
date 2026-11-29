export type TabId =
  | 'dashboard'
  | 'engine'
  | 'qbo_ar'
  | 'qbo_ap'
  | 'sos_so'
  | 'sos_po'
  | 'rules'
  | 'checks';

export type WeekBucket =
  | 'W0_Overdue'
  | 'W1'
  | 'W2'
  | 'W3'
  | 'W4'
  | 'W5'
  | 'W6'
  | 'W7'
  | 'W8'
  | 'W9'
  | 'W10'
  | 'W11'
  | 'W12'
  | 'W13'
  | 'W14'
  | 'W15'
  | 'W16'
  | 'W17_Beyond'
  | 'Missing_Date';

export type ForecastWeekKey =
  | 'W1'
  | 'W2'
  | 'W3'
  | 'W4'
  | 'W5'
  | 'W6'
  | 'W7'
  | 'W8'
  | 'W9'
  | 'W10'
  | 'W11'
  | 'W12'
  | 'W13'
  | 'W14'
  | 'W15'
  | 'W16';

export type ConfidenceTier = 'Confirmed' | 'Estimated';
export type OverdueArRule = 'W0_Overdue' | 'W1' | 'W2';
export type BalanceTrigger = 'On_Receipt' | 'Before_Ship';
export type SoStatus = 'Open' | 'Partial' | 'Closed' | 'Cancelled' | 'Void';
export type PoStatus = 'Open' | 'Partial' | 'Received' | 'Closed' | 'Cancelled';
export type OpExCategory = 'Payroll' | 'Rent' | 'Tax' | 'Debt' | 'Other';
export type OpExFrequency = 'Bi-Weekly' | 'Monthly' | 'One-Off';
export type RiskFlag = 'OK' | 'WARNING - BELOW MIN' | 'CRITICAL - NEGATIVE';
export type CheckStatus = 'PASS' | 'WARNING' | 'FAIL';

export interface GlobalRules {
  forecastStartDate: string; // YYYY-MM-DD (Monday of W1)
  beginningBankCash: number;
  minCashThreshold: number;
  defaultSoDepositPct: number; // 0 to 1, e.g., 0.5
  defaultFinalPayLeadDays: number; // e.g., -3
  overdueArBucketRule: OverdueArRule;
  scenarioArDelayWeeks: 0 | 1 | 2;
}

export interface VendorTermRow {
  id: string;
  supplierName: string;
  prepayPct: number; // 0 to 1
  prepayTimingDays: number;
  balanceTrigger: BalanceTrigger;
  netTermsDays: number;
  notes: string;
}

export interface CustomerTermRow {
  id: string;
  channelOrCustomer: string;
  depositPct: number; // 0 to 1
  finalPct: number; // 0 to 1
  finalPayOffsetDays: number;
}

export interface OtherOpExRow {
  id: string;
  itemName: string;
  category: OpExCategory;
  confidence: ConfidenceTier;
  frequency: OpExFrequency;
  amount: number;
  firstPayDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD or ''
}

export interface QboArRow {
  id: string;
  invoiceNo: string;
  customer: string;
  soRefNo: string;
  invoiceDate: string;
  dueDate: string;
  totalAmount: number;
  openBalance: number;
  overridePayDate: string;
}

export interface QboApRow {
  id: string;
  billNo: string;
  vendor: string;
  poRefNo: string;
  billDate: string;
  dueDate: string;
  billTotal: number;
  openBalance: number;
  overridePayDate: string;
}

export interface SosSoRow {
  id: string;
  soNo: string;
  customer: string;
  channel: string;
  soStatus: SoStatus;
  orderDate: string;
  expectedShipDate: string;
  orderValue: number;
  amountPaidSos: number;
  amountInvoicedSos: number;
  overrideDepositPct: number | null;
  overrideDepDate: string;
  overrideShipDate: string;
}

export interface SosPoRow {
  id: string;
  poNo: string;
  supplier: string;
  poStatus: PoStatus;
  poDate: string;
  expectedReceiptDate: string;
  poAmount: number;
  receivedAmount: number;
  prepaymentPaid: number;
  paymentTermsSos: string;
  overridePrepayPct: number | null;
  overrideReceiptDate: string;
  overrideBalancePayDate: string;
}

export interface WorkbookData {
  version: number;
  rules: GlobalRules;
  vendorTerms: VendorTermRow[];
  customerTerms: CustomerTermRow[];
  otherOpEx: OtherOpExRow[];
  qboAr: QboArRow[];
  qboAp: QboApRow[];
  sosSo: SosSoRow[];
  sosPo: SosPoRow[];
}

export interface ComputedQboArRow extends QboArRow {
  effectivePayDate: string;
  rawWeek: WeekBucket;
  forecastWeek: WeekBucket;
  confidenceTier: 'Confirmed';
  cleanSoKey: string;
}

export interface ComputedQboApRow extends QboApRow {
  effectivePayDate: string;
  forecastWeek: WeekBucket;
  confidenceTier: 'Confirmed';
  cleanPoKey: string;
}

export interface ComputedSosSoRow extends SosSoRow {
  cleanSoKey: string;
  depositPct: number;
  finalPayOffsetDays: number;
  matchedQboArOpen: number;
  statusActiveFlag: 0 | 1;
  remainingDeposit: number;
  depositDueDate: string;
  depositWeek: WeekBucket | '';
  remainingUnbilledFinal: number;
  finalPayDueDate: string;
  finalPayWeek: WeekBucket | '';
  confidenceTier: 'Estimated';
}

export interface ComputedSosPoRow extends SosPoRow {
  cleanPoKey: string;
  vendorTermMatched: boolean;
  prepayPct: number;
  prepayTimingDays: number;
  netTermsDays: number;
  matchedQboApOpen: number;
  statusActiveFlag: 0 | 1;
  remainingPrepayment: number;
  prepayDueDate: string;
  prepayWeek: WeekBucket | '';
  remainingUnbilledBalance: number;
  balanceDueDate: string;
  balanceWeek: WeekBucket | '';
  confidenceTier: 'Estimated';
}

export interface CashEvent {
  id: string;
  date: string;
  week: WeekBucket;
  source:
    | 'QBO A/R'
    | 'SOS SO Deposit'
    | 'SOS SO Final'
    | 'QBO A/P'
    | 'SOS PO Prepay'
    | 'SOS PO Balance'
    | 'Fixed OpEx';
  docNo: string;
  counterparty: string;
  direction: 'Inflow' | 'Outflow';
  confidence: ConfidenceTier;
  amount: number;
  sourceTab: TabId;
}

export interface WeeklyCfColumn {
  key: 'W0_Overdue' | ForecastWeekKey | 'W17_Beyond';
  label: string;
  weekStartDate: string;
  weekEndDate: string;
  beginningCash: number | null;
  inflowsQboAr: number;
  inflowsSosSoDeposit: number;
  inflowsSosSoFinal: number;
  confirmedInflows: number;
  estimatedInflows: number;
  totalInflows: number;
  outflowsQboAp: number;
  outflowsSosPoPrepay: number;
  outflowsSosPoBalance: number;
  outflowsOtherOpEx: number;
  confirmedOutflows: number;
  estimatedOutflows: number;
  totalOutflows: number;
  netWeeklyCashFlow: number;
  endingCash: number | null;
  cashCushion: number | null;
  riskFlag: RiskFlag | null;
}

export interface ReconciliationIssue {
  docNo: string;
  sourceTab: TabId;
  sourceLabel: string;
  detail: string;
  amount: number;
}

export interface ReconciliationCheck {
  id: 'CHK-01' | 'CHK-02' | 'CHK-03' | 'CHK-04' | 'CHK-05' | 'CHK-06';
  title: string;
  purpose: string;
  status: CheckStatus;
  issueCount: number;
  affectedAmount: number;
  summary: string;
  issues: ReconciliationIssue[];
}

export interface ModelOutput {
  qboAr: ComputedQboArRow[];
  qboAp: ComputedQboApRow[];
  sosSo: ComputedSosSoRow[];
  sosPo: ComputedSosPoRow[];
  events: CashEvent[];
  weeklyColumns: WeeklyCfColumn[]; // W0_Overdue, W1..W16, W17_Beyond
  forecast16Weeks: WeeklyCfColumn[]; // W1..W16
  totals16W: {
    inflowsQboAr: number;
    inflowsSosSoDeposit: number;
    inflowsSosSoFinal: number;
    confirmedInflows: number;
    estimatedInflows: number;
    totalInflows: number;
    outflowsQboAp: number;
    outflowsSosPoPrepay: number;
    outflowsSosPoBalance: number;
    outflowsOtherOpEx: number;
    confirmedOutflows: number;
    estimatedOutflows: number;
    totalOutflows: number;
    netCashFlow: number;
    endingCashW16: number;
    lowestCashBalance: number;
    lowestCashWeek: ForecastWeekKey;
    weeksBelowThreshold: number;
    negativeCashWeeks: number;
  };
  checks: ReconciliationCheck[];
  healthStatus: CheckStatus;
  top4WeekReceivables: CashEvent[];
  top4WeekPayables: CashEvent[];
  tieOutBreakdown: {
    table: string;
    rawTotal: number;
    bucketedTotal: number;
    adjustmentsAndDeductions: number;
    unallocatedMissingDate: number;
    variance: number;
  }[];
}
