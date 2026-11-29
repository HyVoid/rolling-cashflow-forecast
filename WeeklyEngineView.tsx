import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ForecastWeekKey,
  ModelOutput,
  TabId,
  WeekBucket,
  WeeklyCfColumn,
} from '../types/cashflow';
import { formatCurrency, formatShortDate } from '../utils/io';
import { DataBarCell } from './DataBarCell';

interface WeeklyEngineViewProps {
  model: ModelOutput;
  minCashThreshold: number;
  selectedWeek: WeekBucket;
  onSelectWeek: (week: WeekBucket) => void;
  scenarioArDelayWeeks: 0 | 1 | 2;
  onChangeScenario: (weeks: 0 | 1 | 2) => void;
  onNavigateTab: (tab: TabId) => void;
}

export const WeeklyEngineView: React.FC<WeeklyEngineViewProps> = ({
  model,
  minCashThreshold,
  selectedWeek,
  onSelectWeek,
  scenarioArDelayWeeks,
  onChangeScenario,
  onNavigateTab,
}) => {
  const { weeklyColumns, totals16W, events } = model;

  const w0Col = weeklyColumns.find((c) => c.key === 'W0_Overdue')!;
  const w17Col = weeklyColumns.find((c) => c.key === 'W17_Beyond')!;
  const w1To16 = weeklyColumns.filter(
    (c) => c.key !== 'W0_Overdue' && c.key !== 'W17_Beyond'
  );

  const drillEvents = events
    .filter((e) => e.week === selectedWeek)
    .sort((a, b) => b.amount - a.amount);
  const maxDrillAmount = Math.max(...drillEvents.map((e) => e.amount), 1);

  const drillInflowTotal = drillEvents
    .filter((e) => e.direction === 'Inflow')
    .reduce((s, e) => s + e.amount, 0);
  const drillOutflowTotal = drillEvents
    .filter((e) => e.direction === 'Outflow')
    .reduce((s, e) => s + e.amount, 0);

  const renderMetricRow = (
    label: string,
    confidence: string,
    getter: (c: WeeklyCfColumn) => number | null,
    total16Val: number | null,
    options?: {
      bold?: boolean;
      highlight?: boolean;
      checkThreshold?: boolean;
      checkNegative?: boolean;
    }
  ) => {
    const formatCell = (val: number | null) => {
      if (val === null) return '—';
      return formatCurrency(val);
    };

    const isCellAnomaly = (val: number | null) => {
      if (val === null) return false;
      if (options?.checkThreshold) return val < minCashThreshold;
      if (options?.checkNegative) return val < 0;
      return false;
    };

    return (
      <tr
        style={{
          fontWeight: options?.bold ? 600 : 400,
          backgroundColor: options?.highlight ? 'var(--table-header-bg)' : undefined,
        }}
      >
        <td
          className="sticky left-0 z-10 min-w-[235px] border-r"
          style={{
            backgroundColor: options?.highlight ? 'var(--bg)' : 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--brand)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span>{label}</span>
            {confidence && (
              <span className="text-[10px] uppercase" style={{ color: 'var(--muted)' }}>
                {confidence}
              </span>
            )}
          </div>
        </td>
        {/* W0 Overdue */}
        <td
          className="text-right tabular-nums border-r"
          style={{
            borderColor: 'var(--border)',
            color:
              selectedWeek === 'W0_Overdue' ? 'var(--accent)' : 'var(--muted)',
          }}
        >
          {formatCell(getter(w0Col))}
        </td>
        {/* W1..W16 */}
        {w1To16.map((col) => {
          const val = getter(col);
          const anomaly = isCellAnomaly(val);
          const isSelected = selectedWeek === col.key;
          return (
            <td
              key={col.key}
              className="text-right tabular-nums"
              style={{
                backgroundColor: anomaly
                  ? 'var(--anomaly-bg)'
                  : isSelected
                    ? 'var(--accent-tint)'
                    : undefined,
                color: anomaly
                  ? 'var(--danger)'
                  : options?.highlight
                    ? 'var(--brand)'
                    : 'var(--body-text)',
                fontWeight: anomaly || options?.bold ? 600 : 400,
              }}
            >
              {formatCell(val)}
            </td>
          );
        })}
        {/* Total 16W */}
        <td
          className="text-right tabular-nums font-semibold border-l"
          style={{
            borderColor: 'var(--table-header-sep)',
            color: 'var(--brand)',
            backgroundColor: 'var(--table-header-bg)',
          }}
        >
          {formatCell(total16Val)}
        </td>
        {/* W17+ Beyond */}
        <td
          className="text-right tabular-nums border-l"
          style={{
            borderColor: 'var(--border)',
            color:
              selectedWeek === 'W17_Beyond' ? 'var(--accent)' : 'var(--muted)',
          }}
        >
          {formatCell(getter(w17Col))}
        </td>
      </tr>
    );
  };

  return (
    <div className="view-enter space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="page-title">02 Weekly Cash Flow Engine</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
            Rolling 16-week liquidity schedule (W0 Overdue, W1–W16, W17+ Beyond). Click any week header or Risk Flag cell to inspect underlying events below.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg"
          style={{ backgroundColor: 'var(--surface)', boxShadow: 'var(--shadow-sm)' }}
        >
          <span
            className="text-xs font-semibold uppercase"
            style={{ color: 'var(--muted)', letterSpacing: '0.05em' }}
          >
            Scenario Delay
          </span>
          {([0, 1, 2] as const).map((wk) => {
            const active = scenarioArDelayWeeks === wk;
            return (
              <button
                key={wk}
                type="button"
                onClick={() => onChangeScenario(wk)}
                className="px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--brand)' : 'transparent',
                  color: active ? 'var(--surface)' : 'var(--brand)',
                }}
              >
                {wk === 0 ? 'Base' : `+${wk}w`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 16-Week Rolling Table */}
      <div className="surface-table-card">
        <div className="overflow-x-auto">
          <table className="cf-table text-[12px]">
            <thead>
              <tr>
                <th className="sticky left-0 z-20 text-left min-w-[215px] border-r" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}>
                  Cash Flow Line Item
                </th>
                <th
                  className="text-right border-r cursor-pointer"
                  style={{
                    borderColor: 'var(--border)',
                    color: selectedWeek === 'W0_Overdue' ? 'var(--accent)' : 'var(--brand)',
                  }}
                  onClick={() => onSelectWeek('W0_Overdue')}
                >
                  <div>W0</div>
                  <div className="text-[9.5px] font-normal normal-case" style={{ color: 'var(--muted)' }}>
                    Overdue
                  </div>
                </th>
                {w1To16.map((col) => {
                  const active = selectedWeek === col.key;
                  return (
                    <th
                      key={col.key}
                      className="text-right cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--accent-tint)' : undefined,
                        color: active ? 'var(--accent)' : 'var(--brand)',
                      }}
                      onClick={() => onSelectWeek(col.key as ForecastWeekKey)}
                    >
                      <div>{col.key}</div>
                      <div
                        className="text-[9.5px] font-normal normal-case"
                        style={{ color: 'var(--muted)' }}
                      >
                        {formatShortDate(col.weekStartDate)}
                      </div>
                    </th>
                  );
                })}
                <th
                  className="text-right border-l"
                  style={{ borderColor: 'var(--table-header-sep)' }}
                >
                  Total 16W
                </th>
                <th
                  className="text-right border-l cursor-pointer"
                  style={{
                    borderColor: 'var(--border)',
                    color: selectedWeek === 'W17_Beyond' ? 'var(--accent)' : 'var(--brand)',
                  }}
                  onClick={() => onSelectWeek('W17_Beyond')}
                >
                  <div>W17+</div>
                  <div className="text-[9.5px] font-normal normal-case" style={{ color: 'var(--muted)' }}>
                    Beyond
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {renderMetricRow(
                'Beginning Cash Balance',
                'Confirmed',
                (c) => c.beginningCash,
                null,
                { bold: true, highlight: true }
              )}

              {/* Inflows */}
              {renderMetricRow('1. QBO A/R Invoiced Collections', 'Confirmed', (c) => c.inflowsQboAr, totals16W.inflowsQboAr)}
              {renderMetricRow('2. SOS SO Remaining Deposits', 'Estimated', (c) => c.inflowsSosSoDeposit, totals16W.inflowsSosSoDeposit)}
              {renderMetricRow('3. SOS SO Unbilled Final Payments', 'Estimated', (c) => c.inflowsSosSoFinal, totals16W.inflowsSosSoFinal)}
              {renderMetricRow('Confirmed Inflows', '', (c) => c.confirmedInflows, totals16W.confirmedInflows)}
              {renderMetricRow('Estimated Inflows', '', (c) => c.estimatedInflows, totals16W.estimatedInflows)}
              {renderMetricRow('Total Cash Inflows', '', (c) => c.totalInflows, totals16W.totalInflows, {
                bold: true,
                highlight: true,
              })}

              {/* Outflows */}
              {renderMetricRow('1. QBO A/P Unpaid Bills', 'Confirmed', (c) => c.outflowsQboAp, totals16W.outflowsQboAp)}
              {renderMetricRow('2. SOS PO Remaining Prepayments', 'Estimated', (c) => c.outflowsSosPoPrepay, totals16W.outflowsSosPoPrepay)}
              {renderMetricRow('3. SOS PO Unreceived Balance', 'Estimated', (c) => c.outflowsSosPoBalance, totals16W.outflowsSosPoBalance)}
              {renderMetricRow('4. Fixed Operating Expenses', 'Confirmed', (c) => c.outflowsOtherOpEx, totals16W.outflowsOtherOpEx)}
              {renderMetricRow('Total Cash Outflows', '', (c) => c.totalOutflows, totals16W.totalOutflows, {
                bold: true,
                highlight: true,
              })}

              {/* Net & Ending */}
              {renderMetricRow('Net Weekly Cash Flow', '', (c) => c.netWeeklyCashFlow, totals16W.netCashFlow, {
                bold: true,
              })}
              {renderMetricRow('Ending Cash Balance', '', (c) => c.endingCash, totals16W.endingCashW16, {
                bold: true,
                highlight: true,
                checkThreshold: true,
              })}
              {renderMetricRow(
                'Cash Cushion vs. Threshold',
                '',
                (c) => c.cashCushion,
                totals16W.endingCashW16 - minCashThreshold,
                { checkNegative: true }
              )}

              {/* Clickable Risk Flag Matrix Row */}
              <tr>
                <td
                  className="sticky left-0 z-10 font-semibold border-r"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border)',
                    color: 'var(--brand)',
                  }}
                >
                  Risk Flag (Click to Drill Down)
                </td>
                <td className="text-center border-r" style={{ borderColor: 'var(--border)' }}>
                  <button
                    type="button"
                    onClick={() => onSelectWeek('W0_Overdue')}
                    className={`status-badge interactive-cell ${
                      w0Col.totalInflows + w0Col.totalOutflows > 0
                        ? 'status-badge-danger'
                        : 'status-badge-neutral'
                    }`}
                    aria-label="Inspect W0 Overdue items"
                  >
                    {w0Col.totalInflows + w0Col.totalOutflows > 0 ? 'OVERDUE' : 'CLEAR'}
                  </button>
                </td>
                {w1To16.map((col) => {
                  const isRisk = col.riskFlag !== 'OK';
                  const shortFlag =
                    col.riskFlag === 'CRITICAL - NEGATIVE'
                      ? 'CRIT'
                      : col.riskFlag === 'WARNING - BELOW MIN'
                        ? 'WARN'
                        : 'OK';
                  return (
                    <td key={col.key} className="text-center">
                      <button
                        type="button"
                        onClick={() => onSelectWeek(col.key as ForecastWeekKey)}
                        className={`status-badge interactive-cell ${
                          isRisk ? 'status-badge-danger' : 'status-badge-neutral'
                        }`}
                        title={`${col.key}: ${col.riskFlag}`}
                        aria-label={`Inspect ${col.key} events (${col.riskFlag})`}
                      >
                        {shortFlag}
                      </button>
                    </td>
                  );
                })}
                <td
                  className="text-center border-l"
                  style={{
                    borderColor: 'var(--table-header-sep)',
                    backgroundColor: 'var(--table-header-bg)',
                  }}
                >
                  <span
                    className={`status-badge ${
                      totals16W.weeksBelowThreshold > 0
                        ? 'status-badge-danger'
                        : 'status-badge-ok'
                    }`}
                  >
                    {totals16W.weeksBelowThreshold > 0
                      ? `${totals16W.weeksBelowThreshold} AT RISK`
                      : 'ALL OK'}
                  </span>
                </td>
                <td className="text-center border-l" style={{ borderColor: 'var(--border)' }}>
                  <button
                    type="button"
                    onClick={() => onSelectWeek('W17_Beyond')}
                    className="status-badge status-badge-neutral interactive-cell"
                    aria-label="Inspect W17+ Beyond events"
                  >
                    FUTURE
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Event-Level Drill-Down Panel */}
      <div className="surface-table-card">
        <div
          className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <h2 className="section-title">Event-Level Weekly Drill-Down</h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
              Every cash inflow and outflow document aggregated into the selected bucket.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label
                htmlFor="select-drill-week"
                className="text-xs font-semibold uppercase"
                style={{ color: 'var(--muted)', letterSpacing: '0.05em' }}
              >
                Select_Week
              </label>
              <select
                id="select-drill-week"
                value={selectedWeek}
                onChange={(e) => onSelectWeek(e.target.value as WeekBucket)}
                className="cell-input font-semibold"
              >
                <option value="W0_Overdue">W0_Overdue (Historical Overdue)</option>
                {w1To16.map((w) => (
                  <option key={w.key} value={w.key}>
                    {w.key} ({formatShortDate(w.weekStartDate)} – {formatShortDate(w.weekEndDate)})
                    {w.riskFlag !== 'OK' ? ` · ${w.riskFlag}` : ''}
                  </option>
                ))}
                <option value="W17_Beyond">W17_Beyond (Beyond 16 Weeks)</option>
                <option value="Missing_Date">Missing_Date (Unallocated)</option>
              </select>
            </div>
            <div className="text-xs tabular-nums" style={{ color: 'var(--muted)' }}>
              In: <strong style={{ color: 'var(--brand)' }}>{formatCurrency(drillInflowTotal)}</strong>{' '}
              · Out: <strong style={{ color: 'var(--brand)' }}>{formatCurrency(drillOutflowTotal)}</strong>{' '}
              · Net:{' '}
              <strong style={{ color: 'var(--accent)' }}>
                {formatCurrency(drillInflowTotal - drillOutflowTotal)}
              </strong>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="cf-table">
            <thead>
              <tr>
                <th className="text-left">Cash Date</th>
                <th className="text-left">Source</th>
                <th className="text-left">Document No</th>
                <th className="text-left">Counterparty</th>
                <th className="text-left">Direction</th>
                <th className="text-left">Confidence</th>
                <th className="text-right">Amount</th>
                <th className="text-right">Source Sheet</th>
              </tr>
            </thead>
            <tbody>
              {drillEvents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-8" style={{ color: 'var(--muted)' }}>
                    No cash flow events scheduled in {selectedWeek}.
                  </td>
                </tr>
              ) : (
                drillEvents.map((ev) => (
                  <tr key={ev.id}>
                    <td className="tabular-nums">{ev.date || 'Missing'}</td>
                    <td>{ev.source}</td>
                    <td className="font-medium tabular-nums" style={{ color: 'var(--brand)' }}>
                      {ev.docNo || '—'}
                    </td>
                    <td>{ev.counterparty}</td>
                    <td>
                      <span className="status-badge status-badge-neutral">{ev.direction}</span>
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
                      <DataBarCell value={ev.amount} maxValue={maxDrillAmount} />
                    </td>
                    <td className="text-right">
                      <button
                        type="button"
                        className="btn-action"
                        onClick={() => onNavigateTab(ev.sourceTab)}
                      >
                        Open <ArrowUpRight size={12} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
