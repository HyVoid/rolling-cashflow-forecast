import React, { useState } from 'react';
import { ForecastWeekKey, WeeklyCfColumn } from '../types/cashflow';
import { formatCurrency, formatCurrencyCompact, formatShortDate } from '../utils/io';

interface CashFlowComboChartProps {
  weeks: WeeklyCfColumn[];
  minCashThreshold: number;
  onSelectWeek: (week: ForecastWeekKey) => void;
}

export const CashFlowComboChart: React.FC<CashFlowComboChartProps> = ({
  weeks,
  minCashThreshold,
  onSelectWeek,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 760;
  const height = 310;
  const padLeft = 64;
  const padRight = 22;
  const padTop = 24;
  const padBottom = 46;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allValues = weeks.flatMap((w) => [
    w.totalInflows,
    w.totalOutflows,
    w.endingCash ?? 0,
    minCashThreshold,
    0,
  ]);
  const rawMax = Math.max(...allValues, 10000);
  const rawMin = Math.min(...allValues, 0);
  const span = Math.max(rawMax - rawMin, 10000);
  const yMax = rawMax + span * 0.1;
  const yMin = rawMin < 0 ? rawMin - span * 0.12 : 0;
  const yRange = Math.max(yMax - yMin, 1);

  const yPos = (val: number) => padTop + ((yMax - val) / yRange) * plotH;
  const zeroY = yPos(0);
  const thresholdY = yPos(minCashThreshold);

  const stepW = plotW / Math.max(weeks.length, 1);
  const barW = Math.max(6, Math.min(13, stepW * 0.3));

  const ticks = 4;
  const tickValues = Array.from({ length: ticks + 1 }, (_, i) => yMin + (yRange * i) / ticks);

  const linePoints = weeks
    .map((w, idx) => {
      const cx = padLeft + idx * stepW + stepW / 2;
      const cy = yPos(w.endingCash ?? 0);
      return `${cx.toFixed(1)},${cy.toFixed(1)}`;
    })
    .join(' ');

  const hoveredWeek = hoveredIdx !== null ? weeks[hoveredIdx] : null;

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="section-title">16-Week Cash Flow &amp; Balance Trajectory</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
            Weekly inflows vs. outflows against projected ending cash balance and minimum safety threshold. Click any week to drill down.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--muted)' }}>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: 'var(--brand)', opacity: 0.72 }}
            />
            Inflows
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: 'var(--brand)', opacity: 0.22 }}
            />
            Outflows
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block w-4 h-0.5"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            Ending Cash
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block w-4 border-t-2 border-dashed"
              style={{ borderColor: 'var(--danger)' }}
            />
            Min Threshold
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[540px]"
          role="img"
          aria-label="16-Week Rolling Cash Flow Combo Chart showing weekly inflows, outflows, ending cash balance, and minimum threshold"
        >
          {/* Horizontal grid lines */}
          {tickValues.map((tv, i) => {
            const y = yPos(tv);
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth={1}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--muted)"
                  className="tabular-nums"
                >
                  {formatCurrencyCompact(tv)}
                </text>
              </g>
            );
          })}

          {/* Zero baseline */}
          <line
            x1={padLeft}
            y1={zeroY}
            x2={width - padRight}
            y2={zeroY}
            stroke="var(--table-header-sep)"
            strokeWidth={1.2}
          />

          {/* Min Cash Threshold Line */}
          <line
            x1={padLeft}
            y1={thresholdY}
            x2={width - padRight}
            y2={thresholdY}
            stroke="var(--danger)"
            strokeWidth={1.5}
            strokeDasharray="5 4"
          />
          <text
            x={width - padRight - 2}
            y={thresholdY - 5}
            textAnchor="end"
            fontSize="10"
            fontWeight="600"
            fill="var(--danger)"
          >
            Min {formatCurrencyCompact(minCashThreshold)}
          </text>

          {/* Bars per week */}
          {weeks.map((w, idx) => {
            const cx = padLeft + idx * stepW + stepW / 2;
            const inTop = yPos(w.totalInflows);
            const inH = Math.max(0, zeroY - inTop);
            const outTop = yPos(w.totalOutflows);
            const outH = Math.max(0, zeroY - outTop);
            const isHovered = hoveredIdx === idx;
            const isBreach = (w.endingCash ?? 0) < minCashThreshold;

            return (
              <g
                key={w.key}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => onSelectWeek(w.key as ForecastWeekKey)}
              >
                <rect
                  x={padLeft + idx * stepW}
                  y={padTop}
                  width={stepW}
                  height={plotH}
                  fill={isHovered ? 'var(--table-header-bg)' : 'transparent'}
                  rx={4}
                />
                {/* Inflows bar */}
                <rect
                  x={cx - barW - 1.5}
                  y={inTop}
                  width={barW}
                  height={inH}
                  rx={2}
                  fill="var(--brand)"
                  fillOpacity={0.72}
                />
                {/* Outflows bar */}
                <rect
                  x={cx + 1.5}
                  y={outTop}
                  width={barW}
                  height={outH}
                  rx={2}
                  fill="var(--brand)"
                  fillOpacity={0.22}
                />
                {/* X-axis Week label */}
                <text
                  x={cx}
                  y={height - 22}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight={isBreach || isHovered ? '600' : '500'}
                  fill={isBreach ? 'var(--danger)' : 'var(--brand)'}
                >
                  {w.key}
                </text>
                <text
                  x={cx}
                  y={height - 9}
                  textAnchor="middle"
                  fontSize="9"
                  fill="var(--muted)"
                >
                  {idx % 2 === 0 ? formatShortDate(w.weekStartDate) : ''}
                </text>
              </g>
            );
          })}

          {/* Ending Cash Balance Line */}
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth={2.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            points={linePoints}
          />

          {/* Ending Cash Nodes */}
          {weeks.map((w, idx) => {
            const cx = padLeft + idx * stepW + stepW / 2;
            const cy = yPos(w.endingCash ?? 0);
            const isBreach = (w.endingCash ?? 0) < minCashThreshold;
            const isHovered = hoveredIdx === idx;
            return (
              <circle
                key={`pt-${w.key}`}
                cx={cx}
                cy={cy}
                r={isHovered ? 5.5 : isBreach ? 4.5 : 3.2}
                fill={isBreach ? 'var(--danger)' : 'var(--accent)'}
                stroke="var(--surface)"
                strokeWidth={1.8}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => onSelectWeek(w.key as ForecastWeekKey)}
              />
            );
          })}
        </svg>
      </div>

      {/* Live readout bar below chart */}
      <div
        className="mt-2 pt-2.5 flex flex-wrap items-center justify-between gap-3 text-xs border-t"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
      >
        {hoveredWeek ? (
          <>
            <span style={{ color: 'var(--brand)', fontWeight: 600 }}>
              {hoveredWeek.key} ({formatShortDate(hoveredWeek.weekStartDate)} –{' '}
              {formatShortDate(hoveredWeek.weekEndDate)})
            </span>
            <span className="tabular-nums">
              Inflows: <strong style={{ color: 'var(--brand)' }}>{formatCurrency(hoveredWeek.totalInflows)}</strong>
            </span>
            <span className="tabular-nums">
              Outflows: <strong style={{ color: 'var(--brand)' }}>{formatCurrency(hoveredWeek.totalOutflows)}</strong>
            </span>
            <span className="tabular-nums">
              Ending Cash:{' '}
              <strong
                style={{
                  color:
                    (hoveredWeek.endingCash ?? 0) < minCashThreshold
                      ? 'var(--danger)'
                      : 'var(--accent)',
                }}
              >
                {formatCurrency(hoveredWeek.endingCash ?? 0)}
              </strong>
            </span>
          </>
        ) : (
          <span>Hover over a week for exact inflows, outflows, and ending cash; click to inspect event-level ledger.</span>
        )}
      </div>
    </div>
  );
};

interface ConfidenceStackedChartProps {
  weeks: WeeklyCfColumn[];
  onSelectWeek: (week: ForecastWeekKey) => void;
}

export const ConfidenceStackedChart: React.FC<ConfidenceStackedChartProps> = ({
  weeks,
  onSelectWeek,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 420;
  const height = 310;
  const padLeft = 52;
  const padRight = 14;
  const padTop = 24;
  const padBottom = 46;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxInflow = Math.max(...weeks.map((w) => w.totalInflows), 10000) * 1.12;
  const yPos = (val: number) => padTop + ((maxInflow - val) / maxInflow) * plotH;
  const baseLineY = padTop + plotH;

  const stepW = plotW / Math.max(weeks.length, 1);
  const barW = Math.max(8, Math.min(16, stepW * 0.62));
  const ticks = [0, maxInflow * 0.33, maxInflow * 0.66, maxInflow];

  const hoveredWeek = hoveredIdx !== null ? weeks[hoveredIdx] : null;

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="section-title">Inflow Certainty Mix</h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
            Confirmed QBO A/R vs. Estimated SOS Order collections.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--muted)' }}>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: 'var(--brand)' }}
            />
            Confirmed
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block w-2.5 h-2.5 rounded-sm"
              style={{ backgroundColor: 'var(--accent)', opacity: 0.45 }}
            />
            Estimated
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto flex-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[320px]"
          role="img"
          aria-label="Stacked Column Chart of Confirmed versus Estimated Weekly Inflows"
        >
          {ticks.map((tv, i) => {
            const y = yPos(tv);
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth={1}
                />
                <text
                  x={padLeft - 6}
                  y={y + 3.5}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--muted)"
                  className="tabular-nums"
                >
                  {formatCurrencyCompact(tv)}
                </text>
              </g>
            );
          })}

          {weeks.map((w, idx) => {
            const cx = padLeft + idx * stepW + stepW / 2;
            const confH = Math.max(0, baseLineY - yPos(w.confirmedInflows));
            const estH = Math.max(0, baseLineY - yPos(w.estimatedInflows));
            const confY = baseLineY - confH;
            const estY = confY - estH;
            const isHovered = hoveredIdx === idx;

            return (
              <g
                key={w.key}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => onSelectWeek(w.key as ForecastWeekKey)}
              >
                <rect
                  x={padLeft + idx * stepW}
                  y={padTop}
                  width={stepW}
                  height={plotH}
                  fill={isHovered ? 'var(--table-header-bg)' : 'transparent'}
                  rx={3}
                />
                {estH > 0 && (
                  <rect
                    x={cx - barW / 2}
                    y={estY}
                    width={barW}
                    height={estH}
                    rx={2}
                    fill="var(--accent)"
                    fillOpacity={0.45}
                  />
                )}
                {confH > 0 && (
                  <rect
                    x={cx - barW / 2}
                    y={confY}
                    width={barW}
                    height={confH}
                    rx={2}
                    fill="var(--brand)"
                  />
                )}
                <text
                  x={cx}
                  y={height - 20}
                  textAnchor="middle"
                  fontSize="9.5"
                  fill={isHovered ? 'var(--brand)' : 'var(--muted)'}
                  fontWeight={isHovered ? '600' : '500'}
                >
                  {idx % 2 === 0 ? w.key : ''}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        className="mt-2 pt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs border-t"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
      >
        {hoveredWeek ? (
          <>
            <span style={{ color: 'var(--brand)', fontWeight: 600 }}>{hoveredWeek.key}</span>
            <span className="tabular-nums">
              Confirmed: <strong style={{ color: 'var(--brand)' }}>{formatCurrency(hoveredWeek.confirmedInflows)}</strong>
            </span>
            <span className="tabular-nums">
              Estimated: <strong style={{ color: 'var(--accent)' }}>{formatCurrency(hoveredWeek.estimatedInflows)}</strong>
            </span>
          </>
        ) : (
          <span>Separates invoiced A/R certainty from shipment-dependent order cash.</span>
        )}
      </div>
    </div>
  );
};
