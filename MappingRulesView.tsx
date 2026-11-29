import React from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import {
  BalanceTrigger,
  ConfidenceTier,
  CustomerTermRow,
  GlobalRules,
  OpExCategory,
  OpExFrequency,
  OtherOpExRow,
  OverdueArRule,
  VendorTermRow,
} from '../types/cashflow';
import { CsvImportTarget } from '../utils/io';

interface MappingRulesViewProps {
  rules: GlobalRules;
  vendorTerms: VendorTermRow[];
  customerTerms: CustomerTermRow[];
  otherOpEx: OtherOpExRow[];
  onChangeRules: (next: GlobalRules) => void;
  onChangeVendorTerms: (next: VendorTermRow[]) => void;
  onChangeCustomerTerms: (next: CustomerTermRow[]) => void;
  onChangeOtherOpEx: (next: OtherOpExRow[]) => void;
  onOpenCsvImport: (target: CsvImportTarget) => void;
}

const OPEX_CATEGORIES: OpExCategory[] = ['Payroll', 'Rent', 'Tax', 'Debt', 'Other'];
const OPEX_FREQUENCIES: OpExFrequency[] = ['Bi-Weekly', 'Monthly', 'One-Off'];

export const MappingRulesView: React.FC<MappingRulesViewProps> = ({
  rules,
  vendorTerms,
  customerTerms,
  otherOpEx,
  onChangeRules,
  onChangeVendorTerms,
  onChangeCustomerTerms,
  onChangeOtherOpEx,
  onOpenCsvImport,
}) => {
  const updateRule = <K extends keyof GlobalRules>(key: K, value: GlobalRules[K]) => {
    onChangeRules({ ...rules, [key]: value });
  };

  return (
    <div className="view-enter space-y-8">
      <div>
        <h1 className="page-title">07 Mapping Rules &amp; Global Parameters</h1>
        <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
          Central control hub driving W1–W16 date bucketing, vendor and customer payment terms, stress-test delays, and recurring fixed operating expenses. Every edit recalculates the workbook immediately.
        </p>
      </div>

      {/* Section A: Global Control Panel */}
      <section className="surface-card p-6">
        <div className="mb-4">
          <h2 className="section-title">Section A · Global Control Panel</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
            Update Forecast_Start_Date every Monday morning and enter verified Beginning_Bank_Cash.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <label
              htmlFor="rule-forecast-start"
              className="block text-[11px] font-semibold uppercase mb-1.5"
              style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
            >
              Forecast_Start_Date (W1 Monday)
            </label>
            <input
              id="rule-forecast-start"
              type="date"
              value={rules.forecastStartDate}
              onChange={(e) => updateRule('forecastStartDate', e.target.value)}
              className="cell-input w-full tabular-nums font-medium"
            />
          </div>

          <div>
            <label
              htmlFor="rule-beginning-cash"
              className="block text-[11px] font-semibold uppercase mb-1.5"
              style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
            >
              Beginning_Bank_Cash ($)
            </label>
            <input
              id="rule-beginning-cash"
              type="number"
              step="1000"
              value={rules.beginningBankCash}
              onChange={(e) => updateRule('beginningBankCash', Number(e.target.value) || 0)}
              className="cell-input w-full text-right tabular-nums font-semibold"
            />
          </div>

          <div>
            <label
              htmlFor="rule-min-threshold"
              className="block text-[11px] font-semibold uppercase mb-1.5"
              style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
            >
              Min_Cash_Threshold ($)
            </label>
            <input
              id="rule-min-threshold"
              type="number"
              step="1000"
              value={rules.minCashThreshold}
              onChange={(e) => updateRule('minCashThreshold', Number(e.target.value) || 0)}
              className="cell-input w-full text-right tabular-nums font-semibold"
            />
          </div>

          <div>
            <label
              htmlFor="rule-default-deposit"
              className="block text-[11px] font-semibold uppercase mb-1.5"
              style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
            >
              Default_SO_Deposit_Pct (%)
            </label>
            <input
              id="rule-default-deposit"
              type="number"
              min="0"
              max="100"
              step="5"
              value={Math.round(rules.defaultSoDepositPct * 100)}
              onChange={(e) =>
                updateRule(
                  'defaultSoDepositPct',
                  Math.min(1, Math.max(0, (Number(e.target.value) || 0) / 100))
                )
              }
              className="cell-input w-full text-right tabular-nums"
            />
          </div>

          <div>
            <label
              htmlFor="rule-final-lead-days"
              className="block text-[11px] font-semibold uppercase mb-1.5"
              style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
            >
              Default_Final_Pay_LeadDays
            </label>
            <input
              id="rule-final-lead-days"
              type="number"
              value={rules.defaultFinalPayLeadDays}
              onChange={(e) =>
                updateRule('defaultFinalPayLeadDays', Number(e.target.value) || 0)
              }
              className="cell-input w-full text-right tabular-nums"
            />
            <span className="text-[11px]" style={{ color: 'var(--muted)' }}>
              Negative = days before expected ship date (e.g., -3)
            </span>
          </div>

          <div>
            <label
              htmlFor="rule-overdue-ar"
              className="block text-[11px] font-semibold uppercase mb-1.5"
              style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
            >
              Overdue_AR_Bucket_Rule
            </label>
            <select
              id="rule-overdue-ar"
              value={rules.overdueArBucketRule}
              onChange={(e) =>
                updateRule('overdueArBucketRule', e.target.value as OverdueArRule)
              }
              className="cell-input w-full"
            >
              <option value="W1">W1 (Auto-roll overdue A/R into Week 1)</option>
              <option value="W2">W2 (Auto-roll overdue A/R into Week 2)</option>
              <option value="W0_Overdue">W0_Overdue (Isolate in Overdue bucket)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="rule-scenario-delay"
              className="block text-[11px] font-semibold uppercase mb-1.5"
              style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
            >
              Scenario_AR_Delay_Weeks
            </label>
            <select
              id="rule-scenario-delay"
              value={rules.scenarioArDelayWeeks}
              onChange={(e) =>
                updateRule(
                  'scenarioArDelayWeeks',
                  Number(e.target.value) as 0 | 1 | 2
                )
              }
              className="cell-input w-full"
            >
              <option value={0}>0 Weeks (Base Case)</option>
              <option value={1}>+1 Week Delay (Conservative)</option>
              <option value={2}>+2 Weeks Delay (Severe Stress)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Section B: Vendor Payment Terms (tbl_Vendor_Terms) */}
      <section className="surface-table-card">
        <div
          className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <h2 className="section-title">Section B · Vendor Payment Terms (tbl_Vendor_Terms)</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
              Decouples expected warehouse receipt date from actual vendor payment timing.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-action"
              onClick={() => onOpenCsvImport('vendor_terms')}
            >
              <Upload size={13} aria-hidden="true" /> CSV Import
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() =>
                onChangeVendorTerms([
                  ...vendorTerms,
                  {
                    id: `vt-${Date.now()}`,
                    supplierName: 'New Supplier',
                    prepayPct: 0.2,
                    prepayTimingDays: 0,
                    balanceTrigger: 'On_Receipt',
                    netTermsDays: 30,
                    notes: '',
                  },
                ])
              }
            >
              <Plus size={14} aria-hidden="true" /> Add Vendor Term
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="cf-table">
            <thead>
              <tr>
                <th className="text-left">Supplier_Name</th>
                <th className="text-right">Prepay_%</th>
                <th className="text-right">Prepay_Days</th>
                <th className="text-left">Balance_Trigger</th>
                <th className="text-right">Net_Terms_Days</th>
                <th className="text-left">Notes</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {vendorTerms.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      type="text"
                      value={row.supplierName}
                      onChange={(e) =>
                        onChangeVendorTerms(
                          vendorTerms.map((r) =>
                            r.id === row.id ? { ...r, supplierName: e.target.value } : r
                          )
                        )
                      }
                      aria-label={`Supplier name ${row.supplierName}`}
                      className="cell-input w-56"
                    />
                  </td>
                  <td className="text-right">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="5"
                      value={Math.round(row.prepayPct * 100)}
                      onChange={(e) =>
                        onChangeVendorTerms(
                          vendorTerms.map((r) =>
                            r.id === row.id
                              ? {
                                  ...r,
                                  prepayPct: Math.min(
                                    1,
                                    Math.max(0, (Number(e.target.value) || 0) / 100)
                                  ),
                                }
                              : r
                          )
                        )
                      }
                      aria-label={`Prepay percent for ${row.supplierName}`}
                      className="cell-input w-20 text-right tabular-nums"
                    />
                  </td>
                  <td className="text-right">
                    <input
                      type="number"
                      value={row.prepayTimingDays}
                      onChange={(e) =>
                        onChangeVendorTerms(
                          vendorTerms.map((r) =>
                            r.id === row.id
                              ? { ...r, prepayTimingDays: Number(e.target.value) || 0 }
                              : r
                          )
                        )
                      }
                      aria-label={`Prepay timing days for ${row.supplierName}`}
                      className="cell-input w-20 text-right tabular-nums"
                    />
                  </td>
                  <td>
                    <select
                      value={row.balanceTrigger}
                      onChange={(e) =>
                        onChangeVendorTerms(
                          vendorTerms.map((r) =>
                            r.id === row.id
                              ? { ...r, balanceTrigger: e.target.value as BalanceTrigger }
                              : r
                          )
                        )
                      }
                      aria-label={`Balance trigger for ${row.supplierName}`}
                      className="cell-input w-32"
                    >
                      <option value="On_Receipt">On_Receipt</option>
                      <option value="Before_Ship">Before_Ship</option>
                    </select>
                  </td>
                  <td className="text-right">
                    <input
                      type="number"
                      value={row.netTermsDays}
                      onChange={(e) =>
                        onChangeVendorTerms(
                          vendorTerms.map((r) =>
                            r.id === row.id
                              ? { ...r, netTermsDays: Number(e.target.value) || 0 }
                              : r
                          )
                        )
                      }
                      aria-label={`Net terms days for ${row.supplierName}`}
                      className="cell-input w-20 text-right tabular-nums"
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={row.notes}
                      onChange={(e) =>
                        onChangeVendorTerms(
                          vendorTerms.map((r) =>
                            r.id === row.id ? { ...r, notes: e.target.value } : r
                          )
                        )
                      }
                      aria-label={`Notes for ${row.supplierName}`}
                      className="cell-input w-64"
                    />
                  </td>
                  <td className="text-right">
                    <button
                      type="button"
                      onClick={() =>
                        onChangeVendorTerms(vendorTerms.filter((r) => r.id !== row.id))
                      }
                      aria-label={`Delete vendor term ${row.supplierName}`}
                      className="p-1.5 rounded cursor-pointer"
                      style={{ color: 'var(--muted)' }}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section C: Customer Default Terms (tbl_Customer_Terms) */}
      <section className="surface-table-card">
        <div
          className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <h2 className="section-title">Section C · Customer Default Terms (tbl_Customer_Terms)</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
              Defines Deposit vs. Final Payment split by sales channel or named retail account.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-action"
              onClick={() => onOpenCsvImport('customer_terms')}
            >
              <Upload size={13} aria-hidden="true" /> CSV Import
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() =>
                onChangeCustomerTerms([
                  ...customerTerms,
                  {
                    id: `ct-${Date.now()}`,
                    channelOrCustomer: 'New Channel',
                    depositPct: 0.5,
                    finalPct: 0.5,
                    finalPayOffsetDays: -3,
                  },
                ])
              }
            >
              <Plus size={14} aria-hidden="true" /> Add Customer Term
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="cf-table">
            <thead>
              <tr>
                <th className="text-left">Channel_or_Customer</th>
                <th className="text-right">Deposit_%</th>
                <th className="text-right">Final_%</th>
                <th className="text-right">Final_Pay_Offset_Days</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {customerTerms.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      type="text"
                      value={row.channelOrCustomer}
                      onChange={(e) =>
                        onChangeCustomerTerms(
                          customerTerms.map((r) =>
                            r.id === row.id
                              ? { ...r, channelOrCustomer: e.target.value }
                              : r
                          )
                        )
                      }
                      aria-label={`Channel or customer ${row.channelOrCustomer}`}
                      className="cell-input w-64"
                    />
                  </td>
                  <td className="text-right">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="5"
                      value={Math.round(row.depositPct * 100)}
                      onChange={(e) => {
                        const dep = Math.min(
                          1,
                          Math.max(0, (Number(e.target.value) || 0) / 100)
                        );
                        onChangeCustomerTerms(
                          customerTerms.map((r) =>
                            r.id === row.id
                              ? { ...r, depositPct: dep, finalPct: Math.round((1 - dep) * 100) / 100 }
                              : r
                          )
                        );
                      }}
                      aria-label={`Deposit percentage for ${row.channelOrCustomer}`}
                      className="cell-input w-20 text-right tabular-nums"
                    />
                  </td>
                  <td className="text-right tabular-nums" style={{ color: 'var(--brand)' }}>
                    {Math.round(row.finalPct * 100)}%
                  </td>
                  <td className="text-right">
                    <input
                      type="number"
                      value={row.finalPayOffsetDays}
                      onChange={(e) =>
                        onChangeCustomerTerms(
                          customerTerms.map((r) =>
                            r.id === row.id
                              ? { ...r, finalPayOffsetDays: Number(e.target.value) || 0 }
                              : r
                          )
                        )
                      }
                      aria-label={`Final payment offset days for ${row.channelOrCustomer}`}
                      className="cell-input w-24 text-right tabular-nums"
                    />
                  </td>
                  <td className="text-right">
                    <button
                      type="button"
                      onClick={() =>
                        onChangeCustomerTerms(customerTerms.filter((r) => r.id !== row.id))
                      }
                      aria-label={`Delete customer term ${row.channelOrCustomer}`}
                      className="p-1.5 rounded cursor-pointer"
                      style={{ color: 'var(--muted)' }}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section D: Fixed Operating Cash Expenses (tbl_Other_OpEx) */}
      <section className="surface-table-card">
        <div
          className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <h2 className="section-title">
              Section D · Fixed Operating Cash Expenses (tbl_Other_OpEx)
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
              Captures non-A/P fixed cash commitments (Payroll, Rent, Taxes, Debt, Subscriptions) automatically expanded into W1–W16.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn-action"
              onClick={() => onOpenCsvImport('other_opex')}
            >
              <Upload size={13} aria-hidden="true" /> CSV Import
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() =>
                onChangeOtherOpEx([
                  ...otherOpEx,
                  {
                    id: `op-${Date.now()}`,
                    itemName: 'New Operating Expense',
                    category: 'Other',
                    confidence: 'Confirmed',
                    frequency: 'Monthly',
                    amount: 2000,
                    firstPayDate: rules.forecastStartDate,
                    endDate: '',
                  },
                ])
              }
            >
              <Plus size={14} aria-hidden="true" /> Add Fixed Expense
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="cf-table">
            <thead>
              <tr>
                <th className="text-left">Item_Name</th>
                <th className="text-left">Category</th>
                <th className="text-left">Confidence</th>
                <th className="text-left">Frequency</th>
                <th className="text-right">Amount ($)</th>
                <th className="text-left">First_Pay_Date</th>
                <th className="text-left">End_Date</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {otherOpEx.map((row) => (
                <tr key={row.id}>
                  <td>
                    <input
                      type="text"
                      value={row.itemName}
                      onChange={(e) =>
                        onChangeOtherOpEx(
                          otherOpEx.map((r) =>
                            r.id === row.id ? { ...r, itemName: e.target.value } : r
                          )
                        )
                      }
                      aria-label={`Expense item ${row.itemName}`}
                      className="cell-input w-64"
                    />
                  </td>
                  <td>
                    <select
                      value={row.category}
                      onChange={(e) =>
                        onChangeOtherOpEx(
                          otherOpEx.map((r) =>
                            r.id === row.id
                              ? { ...r, category: e.target.value as OpExCategory }
                              : r
                          )
                        )
                      }
                      aria-label={`Category for ${row.itemName}`}
                      className="cell-input w-28"
                    >
                      {OPEX_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select
                      value={row.confidence}
                      onChange={(e) =>
                        onChangeOtherOpEx(
                          otherOpEx.map((r) =>
                            r.id === row.id
                              ? { ...r, confidence: e.target.value as ConfidenceTier }
                              : r
                          )
                        )
                      }
                      aria-label={`Confidence for ${row.itemName}`}
                      className="cell-input w-28"
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Estimated">Estimated</option>
                    </select>
                  </td>
                  <td>
                    <select
                      value={row.frequency}
                      onChange={(e) =>
                        onChangeOtherOpEx(
                          otherOpEx.map((r) =>
                            r.id === row.id
                              ? { ...r, frequency: e.target.value as OpExFrequency }
                              : r
                          )
                        )
                      }
                      aria-label={`Frequency for ${row.itemName}`}
                      className="cell-input w-28"
                    >
                      {OPEX_FREQUENCIES.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="text-right">
                    <input
                      type="number"
                      value={row.amount}
                      onChange={(e) =>
                        onChangeOtherOpEx(
                          otherOpEx.map((r) =>
                            r.id === row.id ? { ...r, amount: Number(e.target.value) || 0 } : r
                          )
                        )
                      }
                      aria-label={`Amount for ${row.itemName}`}
                      className="cell-input w-24 text-right tabular-nums font-semibold"
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      value={row.firstPayDate}
                      onChange={(e) =>
                        onChangeOtherOpEx(
                          otherOpEx.map((r) =>
                            r.id === row.id ? { ...r, firstPayDate: e.target.value } : r
                          )
                        )
                      }
                      aria-label={`First pay date for ${row.itemName}`}
                      className="cell-input w-32 tabular-nums"
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      value={row.endDate}
                      onChange={(e) =>
                        onChangeOtherOpEx(
                          otherOpEx.map((r) =>
                            r.id === row.id ? { ...r, endDate: e.target.value } : r
                          )
                        )
                      }
                      aria-label={`End date for ${row.itemName}`}
                      className="cell-input w-32 tabular-nums"
                    />
                  </td>
                  <td className="text-right">
                    <button
                      type="button"
                      onClick={() =>
                        onChangeOtherOpEx(otherOpEx.filter((r) => r.id !== row.id))
                      }
                      aria-label={`Delete fixed expense ${row.itemName}`}
                      className="p-1.5 rounded cursor-pointer"
                      style={{ color: 'var(--muted)' }}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
