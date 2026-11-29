import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import { ForecastWeekKey, ModelOutput, TabId } from '../types/cashflow';
import { formatCurrency, formatShortDate } from '../utils/io';
import { CashFlowComboChart, ConfidenceStackedChart } from './Charts';
import { DataBarCell } from './DataBarCell';

interface DashboardViewProps {
  model: ModelOutput;
  beginningBankCash: number;
  minCashThreshold: number;
  scenarioArDelayWeeks: 0 | 1 | 2;
  onChangeScenario: (weeks: 0 | 1 | 2) => void;
  onNavigateTab: (tab: TabId) => void;
  onDrillDownWeek: (week: ForecastWeekKey) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  model,
  beginningBankCash,
  minCashThreshold,
  scenarioArDelayWeeks,
  onChangeScenario,
  onNavigateTab,
  onDrillDownWeek,
}) => {
  const { totals16W, forecast16Weeks, checks, healthStatus, top4WeekReceivables, top4WeekPayables } =
    model;

  const failingChecks = checks.filter((c) => c.status === 'FAIL');
  const warningChecks = checks.filter((c) => c.status === 'WARNING');
  const totalCheckIssues = checks.reduce((s, c) => s + c.issueCount, 0);
  const totalCheckAmount = checks.reduce((s, c) => s + c.affectedAmount, 0);

  const riskWeeks = forecast16Weeks.filter(
    (w) => w.riskFlag === 'WARNING - BELOW MIN' || w.riskFlag === 'CRITICAL - NEGATIVE'
  );

  const confirmedSharePct =
    totals16W.totalInflows > 0
      ? Math.round((totals16W.confirmedInflows / totals16W.totalInflows) * 100)
      : 0;

  const maxRecv = Math.max(...top4WeekReceivables.map((e) => e.amount), 1);
  const maxPay = Math.max(...top4WeekPayables.map((e) => e.amount), 1);

  const hasLiquidityBreach = totals16W.weeksBelowThreshold > 0;

  // Actionable executive insight derived directly from model outputs
  let insightHeadline = 'Liquidity position remains above minimum safety threshold across all 16 weeks.';
  let insightBody = `Projected ending cash finishes W16 at ${formatCurrency(totals16W.endingCashW16)}, maintaining at least ${formatCurrency(totals16W.lowestCashBalance - minCashThreshold)} cushion above the ${formatCurrency(minCashThreshold)} floor (lowest point in ${totals16W.lowestCashWeek}).`;

  if (totals16W.negativeCashWeeks > 0) {
    insightHeadline = `Immediate action required: cash balance turns negative in ${totals16W.negativeCashWeeks} week(s), troughing at ${formatCurrency(totals16W.lowestCashBalance)} in ${totals16W.lowestCashWeek}.`;
    insightBody = `Accelerate collection on top near-term receivables or renegotiate upcoming purchase order balance dates before ${totals16W.lowestCashWeek}. Click ${totals16W.lowestCashWeek} in the chart or risk table to inspect exact driving documents.`;
  } else if (hasLiquidityBreach) {
    insightHeadline = `Cash cushion dips below the ${formatCurrency(minCashThreshold)} safety line in ${totals16W.weeksBelowThreshold} week(s), bottoming at ${formatCurrency(totals16W.lowestCashBalance)} in ${totals16W.lowestCashWeek}.`;
    insightBody = `Shortfall vs. safety floor reaches ${formatCurrency(Math.abs(totals16W.lowestCashBalance - minCashThreshold))}. Review ${totals16W.lowestCashWeek} commitments and consider shifting non-critical vendor payments or expediting wholesale deposits.`;
  }

  return (
    <div className="view-enter space-y-8">
      {/* Header Row + Stress Test Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="page-title">Executive Cash Risk Dashboard</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
            Rolling 16-week liquidity outlook combining QuickBooks Online A/R &amp; A/P with SOS Inventory order commitments.
          </p>
        </div>

        {/* Scenario Stress Test Toggle */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg"
          style={{ backgroundColor: 'var(--surface)', boxShadow: 'var(--shadow-sm)' }}
        >
          <span
            className="text-xs font-semibold uppercase"
            style={{ color: 'var(--muted)', letterSpacing: '0.05em' }}
          >
            A/R Delay Stress Test
          </span>
          <div className="inline-flex items-center gap-1" role="group" aria-label="A/R Delay Stress Test Scenario">
            {([0, 1, 2] as const).map((wk) => {
              const active = scenarioArDelayWeeks === wk;
              return (
                <button
                  key={wk}
                  type="button"
                  onClick={() => onChangeScenario(wk)}
                  className="px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--brand)' : 'transparent',
                    color: active ? 'var(--surface)' : 'var(--brand)',
                  }}
                >
                  {wk === 0 ? 'Base (0w)' : `+${wk}w Delay`}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Data Health Banner linked to 08_Reconciliation_Checks */}
      <button
        type="button"
        onClick={() => onNavigateTab('checks')}
        className="w-full text-left surface-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer interactive-cell"
        style={{
          backgroundColor:
            healthStatus === 'FAIL'
              ? 'var(--anomaly-bg)'
              : healthStatus === 'PASS'
                ? 'var(--ok-bg)'
                : 'var(--surface)',
        }}
        aria-label="Inspect Data Reconciliation Checks"
      >
        <div className="flex items-center gap-3">
          {healthStatus === 'PASS' ? (
            <CheckCircle2 size={18} style={{ color: 'var(--ok)' }} aria-hidden="true" />
          ) : healthStatus === 'FAIL' ? (
            <ShieldAlert size={18} style={{ color: 'var(--danger)' }} aria-hidden="true" />
          ) : (
            <AlertTriangle size={18} style={{ color: 'var(--danger)' }} aria-hidden="true" />
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`status-badge ${
                  healthStatus === 'PASS'
                    ? 'status-badge-ok'
                    : 'status-badge-danger'
                }`}
              >
                {healthStatus === 'PASS'
                  ? 'ALL CHECKS PASSED'
                  : healthStatus === 'FAIL'
                    ? `ACTION REQUIRED: ${failingChecks.length} FAIL / ${warningChecks.length} WARNING`
                    : `REVIEW RECOMMENDED: ${warningChecks.length} WARNING(S)`}
              </span>
              <span className="text-xs font-medium" style={{ color: 'var(--brand)' }}>
                {healthStatus === 'PASS'
                  ? 'All 6 reconciliation gates passed with zero unallocated variance.'
                  : `${totalCheckIssues} item(s) flagged across 08 Reconciliation Checks (${formatCurrency(totalCheckAmount)} affected).`}
              </span>
            </div>
          </div>
        </div>
        <span
          className="inline-flex items-center gap-1 text-xs font-semibold shrink-0"
          style={{ color: 'var(--accent)' }}
        >
          Open Diagnostics <ArrowRight size={14} aria-hidden="true" />
        </span>
      </button>

      {/* 5 Core KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="surface-card surface-card-lift p-5">
          <div
            className="text-[11px] font-semibold uppercase"
            style={{ color: 'var(--muted)', letterSpacing: 'var(--tracking-label)' }}
          >
            Beginning Cash
          </div>
          <div className="kpi-value mt-2">{formatCurrency(beginningBankCash)}</div>
          <div className="text-xs mt-2" style={{ color: 'var(--muted)' }}>
            W1 start: {formatShortDate(forecast16Weeks[0]?.weekStartDate ?? '')}
          </div>
        </div>

        <div className="surface-card surface-card-lift p-5">
          <div
            className="text-[11px] font-semibold uppercase"
            style={{ color: 'var(--muted)', letterSpacing: 'var(--tracking-label)' }}
          >
            16-Week Ending Cash
          </div>
          <div
            className="kpi-value mt-2"
            style={{
              color:
                totals16W.endingCashW16 < minCashThreshold ? 'var(--danger)' : 'var(--brand)',
            }}
          >
            {formatCurrency(totals16W.endingCashW16)}
          </div>
          <div className="text-xs mt-2" style={{ color: 'var(--muted)' }}>
            Floor: {formatCurrency(minCashThreshold)}
          </div>
        </div>

        <div
          className="surface-card surface-card-lift p-5 cursor-pointer"
          style={{
            backgroundColor: hasLiquidityBreach ? 'var(--anomaly-bg)' : 'var(--surface)',
          }}
          onClick={() => onDrillDownWeek(totals16W.lowestCashWeek)}
        >
          <div
            className="text-[11px] font-semibold uppercase"
            style={{ color: 'var(--muted)', letterSpacing: 'var(--tracking-label)' }}
          >
            Lowest Cash Balance
          </div>
          <div
            className="kpi-value mt-2"
            style={{ color: hasLiquidityBreach ? 'var(--danger)' : 'var(--brand)' }}
          >
            {formatCurrency(totals16W.lowestCashBalance)}
          </div>
          <div
            className={`text-xs mt-2 ${hasLiquidityBreach ? 'anomaly-text' : ''}`}
            style={{ color: hasLiquidityBreach ? 'var(--danger)' : 'var(--muted)' }}
          >
            Occurs in {totals16W.lowestCashWeek}
            {hasLiquidityBreach ? ' · Below threshold' : ' · Above floor'}
          </div>
        </div>

        <div
          className="surface-card surface-card-lift p-5"
          style={{
            backgroundColor: hasLiquidityBreach ? 'var(--anomaly-bg)' : 'var(--surface)',
          }}
        >
          <div
            className="text-[11px] font-semibold uppercase"
            style={{ color: 'var(--muted)', letterSpacing: 'var(--tracking-label)' }}
          >
            Weeks Below Threshold
          </div>
          <div
            className="kpi-value mt-2"
            style={{ color: hasLiquidityBreach ? 'var(--danger)' : 'var(--brand)' }}
          >
            {totals16W.weeksBelowThreshold}
            <span className="text-base font-normal ml-1.5" style={{ color: 'var(--muted)' }}>
              / 16
            </span>
          </div>
          <div
            className={`text-xs mt-2 ${hasLiquidityBreach ? 'anomaly-text' : ''}`}
            style={{ color: hasLiquidityBreach ? 'var(--danger)' : 'var(--muted)' }}
          >
            {totals16W.negativeCashWeeks > 0
              ? `${totals16W.negativeCashWeeks} week(s) negative`
              : hasLiquidityBreach
                ? 'Action required'
                : 'No safety breach'}
          </div>
        </div>

        <div className="surface-card surface-card-lift p-5">
          <div
            className="text-[11px] font-semibold uppercase"
            style={{ color: 'var(--muted)', letterSpacing: 'var(--tracking-label)' }}
          >
            Net Cash Flow (16W)
          </div>
          <div className="kpi-value mt-2">{formatCurrency(totals16W.netCashFlow)}</div>
          <div className="text-xs mt-2 tabular-nums" style={{ color: 'var(--muted)' }}>
            In {formatCurrency(totals16W.totalInflows)} ({confirmedSharePct}% confirmed)
          </div>
        </div>
      </div>

      {/* Insight / Recommendation Block */}
      <div className="insight-block">
        <div
          className="text-[11px] font-semibold uppercase mb-1"
          style={{ color: 'var(--accent)', letterSpacing: 'var(--tracking-label)' }}
        >
          Liquidity Insight &amp; Recommended Action
        </div>
        <div className="text-sm font-semibold" style={{ color: 'var(--brand)' }}>
          {insightHeadline}
        </div>
        <p className="text-xs mt-1" style={{ color: 'var(--body-text)' }}>
          {insightBody}
        </p>
      </div>

      {/* Charts Row: Primary Combo Chart (65%) + Secondary Certainty Chart (35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="surface-card p-6 lg:col-span-8">
          <CashFlowComboChart
            weeks={forecast16Weeks}
            minCashThreshold={minCashThreshold}
            onSelectWeek={onDrillDownWeek}
          />
        </div>
        <div className="surface-card p-6 lg:col-span-4">
          <ConfidenceStackedChart
            weeks={forecast16Weeks}
            onSelectWeek={onDrillDownWeek}
          />
        </div>
      </div>

      {/* Risk Weeks Alert Summary Table */}
      <div className="surface-table-card">
        <div
          className="px-6 py-4 flex items-center justify-between gap-4 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <h2 className="section-title">Risk Week Alert Summary</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
              Weeks where projected ending cash falls below the {formatCurrency(minCashThreshold)} minimum safety threshold.
            </p>
          </div>
          <button
            type="button"
            className="btn-action"
            onClick={() => onNavigateTab('engine')}
          >
            Full 16-Week Engine <ArrowRight size={13} aria-hidden="true" />
          </button>
        </div>

        {riskWeeks.length === 0 ? (
          <div className="px-6 py-8 text-center text-xs" style={{ color: 'var(--muted)' }}>
            No weeks breach the minimum cash threshold under the current{' '}
            {scenarioArDelayWeeks === 0
              ? 'base scenario'
              : `+${scenarioArDelayWeeks}-week A/R delay scenario`}
            .
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="cf-table">
              <thead>
                <tr>
                  <th className="text-left">Week</th>
                  <th className="text-left">Date Range</th>
                  <th className="text-right">Inflows</th>
                  <th className="text-right">Outflows</th>
                  <th className="text-right">Ending Cash</th>
                  <th className="text-right">Shortfall vs. Min</th>
                  <th className="text-left">Risk Flag</th>
                  <th className="text-right">Drill-Down</th>
                </tr>
              </thead>
              <tbody>
                {riskWeeks.map((wk) => (
                  <tr key={wk.key} className="anomaly-row">
                    <td className="font-semibold" style={{ color: 'var(--brand)' }}>
                      {wk.key}
                    </td>
                    <td style={{ color: 'var(--muted)' }}>
                      {formatShortDate(wk.weekStartDate)} – {formatShortDate(wk.weekEndDate)}
                    </td>
                    <td className="text-right tabular-nums">{formatCurrency(wk.totalInflows)}</td>
                    <td className="text-right tabular-nums">{formatCurrency(wk.totalOutflows)}</td>
                    <td className="text-right tabular-nums anomaly-text">
                      {formatCurrency(wk.endingCash ?? 0)}
                    </td>
                    <td className="text-right tabular-nums anomaly-text">
                      {formatCurrency(wk.cashCushion ?? 0)}
                    </td>
                    <td>
                      <span className="status-badge status-badge-danger">{wk.riskFlag}</span>
                    </td>
                    <td className="text-right">
                      <button
                        type="button"
                        className="btn-action"
                        onClick={() => onDrillDownWeek(wk.key as ForecastWeekKey)}
                      >
                        Inspect {wk.key}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Bottom Action Lists: Next 4 Weeks Top 5 Receivables & Top 5 Payables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="surface-table-card">
          <div
            className="px-6 py-4 border-b flex items-center justify-between"
            style={{ borderColor: 'var(--border)' }}
          >
            <div>
              <h2 className="section-title">Next 4 Weeks · Top 5 Receivables</h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                Largest scheduled inflows in W1–W4 for Monday collections follow-up.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="cf-table">
              <thead>
                <tr>
                  <th className="text-left">Week</th>
                  <th className="text-left">Document</th>
                  <th className="text-left">Customer</th>
                  <th className="text-left">Certainty</th>
                  <th className="text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {top4WeekReceivables.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6" style={{ color: 'var(--muted)' }}>
                      No receivables scheduled in W1–W4.
                    </td>
                  </tr>
                ) : (
                  top4WeekReceivables.map((ev) => (
                    <tr key={ev.id}>
                      <td className="font-semibold" style={{ color: 'var(--brand)' }}>
                        {ev.week}
                      </td>
                      <td className="tabular-nums">{ev.docNo}</td>
                      <td>
                        <div className="font-medium" style={{ color: 'var(--brand)' }}>
                          {ev.counterparty}
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          {ev.source} · {formatShortDate(ev.date)}
                        </div>
                      </td>
                      <td>
                        <span
                          className={`status-badge ${
                            ev.confidence === 'Confirmed'
                              ? 'status-badge-brand'
                              : 'status-badge-neutral'
                          }`}
                        >
                          {ev.confidence}
                        </span>
                      </td>
                      <td>
                        <DataBarCell value={ev.amount} maxValue={maxRecv} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="surface-table-card">
          <div
            className="px-6 py-4 border-b flex items-center justify-between"
            style={{ borderColor: 'var(--border)' }}
          >
            <div>
              <h2 className="section-title">Next 4 Weeks · Top 5 Payables</h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                Largest scheduled outflows in W1–W4 for vendor payment prioritization.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="cf-table">
              <thead>
                <tr>
                  <th className="text-left">Week</th>
                  <th className="text-left">Document</th>
                  <th className="text-left">Payee</th>
                  <th className="text-left">Certainty</th>
                  <th className="text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {top4WeekPayables.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6" style={{ color: 'var(--muted)' }}>
                      No payables scheduled in W1–W4.
                    </td>
                  </tr>
                ) : (
                  top4WeekPayables.map((ev) => (
                    <tr key={ev.id}>
                      <td className="font-semibold" style={{ color: 'var(--brand)' }}>
                        {ev.week}
                      </td>
                      <td className="tabular-nums">{ev.docNo}</td>
                      <td>
                        <div className="font-medium" style={{ color: 'var(--brand)' }}>
                          {ev.counterparty}
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                          {ev.source} · {formatShortDate(ev.date)}
                        </div>
                      </td>
                      <td>
                        <span
                          className={`status-badge ${
                            ev.confidence === 'Confirmed'
                              ? 'status-badge-brand'
                              : 'status-badge-neutral'
                          }`}
                        >
                          {ev.confidence}
                        </span>
                      </td>
                      <td>
                        <DataBarCell value={ev.amount} maxValue={maxPay} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
