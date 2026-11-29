import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronRight, ShieldAlert } from 'lucide-react';
import { ModelOutput, TabId } from '../types/cashflow';
import { formatCurrency } from '../utils/io';

interface ReconciliationViewProps {
  model: ModelOutput;
  onNavigateTab: (tab: TabId) => void;
}

export const ReconciliationView: React.FC<ReconciliationViewProps> = ({
  model,
  onNavigateTab,
}) => {
  const { checks, healthStatus, tieOutBreakdown } = model;
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'CHK-01': true,
    'CHK-04': true,
    'CHK-06': true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="view-enter space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="page-title">08 Reconciliation &amp; Audit Diagnostics</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
            Six automated quality gates enforcing dollar conservation, duplicate prevention, date completeness, and cross-system integrity before executive sign-off.
          </p>
        </div>

        <span
          className={`status-badge ${
            healthStatus === 'PASS' ? 'status-badge-ok' : 'status-badge-danger'
          }`}
        >
          Overall Status: {healthStatus}
        </span>
      </div>

      {/* 6 Automated Audit Gates */}
      <div className="surface-table-card">
        <div className="px-6 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <h2 className="section-title">Automated Audit Gates (CHK-01 to CHK-06)</h2>
        </div>

        <div>
          {checks.map((chk, idx) => {
            const isExpanded = Boolean(expandedIds[chk.id]);
            const isPass = chk.status === 'PASS';
            return (
              <div
                key={chk.id}
                className={idx < checks.length - 1 ? 'border-b' : ''}
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor:
                    chk.status === 'FAIL' ? 'var(--anomaly-bg)' : 'var(--surface)',
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(chk.id)}
                  className="w-full px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5" style={{ color: 'var(--muted)' }}>
                      {isExpanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="text-xs font-semibold tabular-nums"
                          style={{ color: 'var(--accent)' }}
                        >
                          {chk.id}
                        </span>
                        <span className="text-sm font-semibold" style={{ color: 'var(--brand)' }}>
                          {chk.title}
                        </span>
                      </div>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                        {chk.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 pl-7 sm:pl-0">
                    <div className="text-right tabular-nums text-xs">
                      <div style={{ color: 'var(--brand)', fontWeight: 600 }}>
                        {chk.issueCount} issue(s)
                      </div>
                      <div style={{ color: 'var(--muted)' }}>
                        {formatCurrency(chk.affectedAmount)}
                      </div>
                    </div>
                    <span
                      className={`status-badge ${
                        isPass ? 'status-badge-ok' : 'status-badge-danger'
                      }`}
                    >
                      {isPass ? (
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 size={11} aria-hidden="true" /> PASS
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <ShieldAlert size={11} aria-hidden="true" /> {chk.status}
                        </span>
                      )}
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div
                    className="px-6 pb-4 pt-1 border-t"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                  >
                    <p className="text-xs mb-3" style={{ color: 'var(--muted)' }}>
                      <strong>Control Objective:</strong> {chk.purpose}
                    </p>
                    {chk.issues.length === 0 ? (
                      <div className="text-xs py-2" style={{ color: 'var(--brand)' }}>
                        No exceptions found for {chk.id}.
                      </div>
                    ) : (
                      <div className="overflow-x-auto rounded-md" style={{ backgroundColor: 'var(--surface)' }}>
                        <table className="cf-table">
                          <thead>
                            <tr>
                              <th className="text-left">Document</th>
                              <th className="text-left">Source</th>
                              <th className="text-left">Diagnostic Detail</th>
                              <th className="text-right">Affected Amount</th>
                              <th className="text-right">Resolve</th>
                            </tr>
                          </thead>
                          <tbody>
                            {chk.issues.map((iss, idx) => (
                              <tr key={`${chk.id}-${idx}`}>
                                <td className="font-semibold tabular-nums" style={{ color: 'var(--brand)' }}>
                                  {iss.docNo}
                                </td>
                                <td style={{ color: 'var(--muted)' }}>{iss.sourceLabel}</td>
                                <td>{iss.detail}</td>
                                <td className="text-right tabular-nums anomaly-text">
                                  {formatCurrency(iss.amount)}
                                </td>
                                <td className="text-right">
                                  <button
                                    type="button"
                                    className="btn-action"
                                    onClick={() => onNavigateTab(iss.sourceTab)}
                                  >
                                    Inspect <ArrowUpRight size={12} aria-hidden="true" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CHK-01 Conservation Tie-Out Breakdown Table */}
      <div className="surface-table-card">
        <div className="px-6 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <h2 className="section-title">CHK-01 Full Amount Tie-Out Schedule (No Dollar Left Behind)</h2>
          <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
            Reconciles raw imported totals against W0 + W1–W16 + W17+ dated buckets and paid/invoiced/received deductions.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="cf-table">
            <thead>
              <tr>
                <th className="text-left">Source Workbook Table</th>
                <th className="text-right">Raw Imported Total</th>
                <th className="text-right">Dated Buckets (W0–W17+)</th>
                <th className="text-right">Paid / Dedup / Closed</th>
                <th className="text-right">Missing Date Unallocated</th>
                <th className="text-right">Variance</th>
              </tr>
            </thead>
            <tbody>
              {tieOutBreakdown.map((row) => {
                const hasVar = Math.abs(row.variance) >= 0.01;
                return (
                  <tr key={row.table} className={hasVar ? 'anomaly-row' : ''}>
                    <td className="font-medium" style={{ color: 'var(--brand)' }}>
                      {row.table}
                    </td>
                    <td className="text-right tabular-nums">{formatCurrency(row.rawTotal)}</td>
                    <td className="text-right tabular-nums">{formatCurrency(row.bucketedTotal)}</td>
                    <td className="text-right tabular-nums">
                      {formatCurrency(row.adjustmentsAndDeductions)}
                    </td>
                    <td
                      className={`text-right tabular-nums ${
                        row.unallocatedMissingDate > 0 ? 'anomaly-text' : ''
                      }`}
                    >
                      {formatCurrency(row.unallocatedMissingDate)}
                    </td>
                    <td
                      className={`text-right tabular-nums font-semibold ${
                        hasVar ? 'anomaly-text' : ''
                      }`}
                    >
                      {formatCurrency(row.variance)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
