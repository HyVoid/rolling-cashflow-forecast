import React, { useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import {
  ComputedQboApRow,
  ComputedQboArRow,
  QboApRow,
  QboArRow,
} from '../types/cashflow';
import { CsvImportTarget, formatCurrency } from '../utils/io';
import { DataBarCell } from './DataBarCell';

interface QboArViewProps {
  rows: ComputedQboArRow[];
  onChangeRows: (next: QboArRow[]) => void;
  onOpenCsvImport: (target: CsvImportTarget) => void;
}

export const QboArView: React.FC<QboArViewProps> = ({
  rows,
  onChangeRows,
  onOpenCsvImport,
}) => {
  const [query, setQuery] = useState('');

  const filtered = rows.filter((r) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      r.invoiceNo.toLowerCase().includes(q) ||
      r.customer.toLowerCase().includes(q) ||
      r.soRefNo.toLowerCase().includes(q) ||
      r.forecastWeek.toLowerCase().includes(q)
    );
  });

  const maxBalance = Math.max(...rows.map((r) => r.openBalance), 1);
  const totalOpen = rows.reduce((s, r) => s + r.openBalance, 0);

  const stripComputed = (r: ComputedQboArRow): QboArRow => ({
    id: r.id,
    invoiceNo: r.invoiceNo,
    customer: r.customer,
    soRefNo: r.soRefNo,
    invoiceDate: r.invoiceDate,
    dueDate: r.dueDate,
    totalAmount: r.totalAmount,
    openBalance: r.openBalance,
    overridePayDate: r.overridePayDate,
  });

  const updateRow = (id: string, patch: Partial<QboArRow>) => {
    onChangeRows(
      rows.map((r) => (r.id === id ? { ...stripComputed(r), ...patch } : stripComputed(r)))
    );
  };

  const addRow = () => {
    const newRow: QboArRow = {
      id: `ar-${Date.now()}`,
      invoiceNo: `INV-${4150 + rows.length}`,
      customer: 'New Customer',
      soRefNo: '',
      invoiceDate: '2026-12-08',
      dueDate: '2027-01-07',
      totalAmount: 0,
      openBalance: 0,
      overridePayDate: '',
    };
    onChangeRows([...rows.map(stripComputed), newRow]);
  };

  const deleteRow = (id: string) => {
    onChangeRows(rows.filter((r) => r.id !== id).map(stripComputed));
  };

  return (
    <div className="view-enter space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="page-title">03 QBO A/R (Open Invoices)</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
            Raw QuickBooks Online Open Invoices (left), manual payment date overrides (yellow), and live week-bucket &amp; deduplication keys (right).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter invoice, customer, SO..."
            aria-label="Filter QBO A/R invoices"
            className="cell-input w-52"
            style={{ backgroundColor: 'var(--surface)' }}
          />
          <button
            type="button"
            className="btn-action"
            onClick={() => onOpenCsvImport('qbo_ar')}
          >
            <Upload size={13} aria-hidden="true" /> Bulk CSV Import
          </button>
          <button type="button" className="btn-primary" onClick={addRow}>
            <Plus size={14} aria-hidden="true" /> Add Invoice
          </button>
        </div>
      </div>

      <div className="insight-block flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs" style={{ color: 'var(--brand)' }}>
          <strong>Confirmed Receivables Total:</strong>{' '}
          <span className="tabular-nums font-semibold" style={{ color: 'var(--accent)' }}>
            {formatCurrency(totalOpen)}
          </span>{' '}
          across {rows.length} invoice(s). Linked <code className="font-mono">Clean_SO_Key</code> values automatically deduct from 05 SOS Sales Orders to prevent double counting.
        </div>
      </div>

      <div className="surface-table-card">
        <div className="overflow-x-auto">
          <table className="cf-table">
            <thead>
              <tr>
                <th className="th-raw text-left">Invoice_No</th>
                <th className="th-raw text-left">Customer</th>
                <th className="th-raw text-left">SO_Ref_No</th>
                <th className="th-raw text-left">Invoice_Date</th>
                <th className="th-raw text-left">Due_Date</th>
                <th className="th-raw text-right">Total_Amount</th>
                <th className="th-raw text-right">Open_Balance</th>
                <th className="th-override text-left">Override_Pay_Date</th>
                <th className="th-calc text-left">Effective_Pay_Date</th>
                <th className="th-calc text-left">Forecast_Week</th>
                <th className="th-calc text-left">Confidence</th>
                <th className="th-calc text-left">Clean_SO_Key</th>
                <th className="th-calc text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={13} className="text-center py-8" style={{ color: 'var(--muted)' }}>
                    No matching QBO A/R invoices. Add a row or import a CSV export.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => {
                  const isMissing = row.forecastWeek === 'Missing_Date';
                  const isOverdue = row.forecastWeek === 'W0_Overdue';
                  return (
                    <tr key={row.id} className={isMissing ? 'anomaly-row' : ''}>
                      <td>
                        <input
                          type="text"
                          value={row.invoiceNo}
                          onChange={(e) => updateRow(row.id, { invoiceNo: e.target.value })}
                          aria-label={`Invoice number for ${row.invoiceNo}`}
                          className="cell-input w-24 tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.customer}
                          onChange={(e) => updateRow(row.id, { customer: e.target.value })}
                          aria-label={`Customer for ${row.invoiceNo}`}
                          className="cell-input w-44"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.soRefNo}
                          onChange={(e) => updateRow(row.id, { soRefNo: e.target.value })}
                          placeholder="SO-..."
                          aria-label={`SO Reference for ${row.invoiceNo}`}
                          className="cell-input w-24 tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.invoiceDate}
                          onChange={(e) => updateRow(row.id, { invoiceDate: e.target.value })}
                          aria-label={`Invoice date for ${row.invoiceNo}`}
                          className="cell-input w-32 tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.dueDate}
                          onChange={(e) => updateRow(row.id, { dueDate: e.target.value })}
                          aria-label={`Due date for ${row.invoiceNo}`}
                          className="cell-input w-32 tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          value={row.totalAmount}
                          onChange={(e) =>
                            updateRow(row.id, { totalAmount: Number(e.target.value) || 0 })
                          }
                          aria-label={`Total amount for ${row.invoiceNo}`}
                          className="cell-input w-24 text-right tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <div className="space-y-1">
                          <input
                            type="number"
                            value={row.openBalance}
                            onChange={(e) =>
                              updateRow(row.id, { openBalance: Number(e.target.value) || 0 })
                            }
                            aria-label={`Open balance for ${row.invoiceNo}`}
                            className="cell-input w-24 text-right tabular-nums font-semibold"
                          />
                          <DataBarCell
                            value={row.openBalance}
                            maxValue={maxBalance}
                            formatted=""
                          />
                        </div>
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.overridePayDate}
                          onChange={(e) =>
                            updateRow(row.id, { overridePayDate: e.target.value })
                          }
                          aria-label={`Override pay date for ${row.invoiceNo}`}
                          className="cell-input w-32 tabular-nums"
                        />
                      </td>
                      <td className="tabular-nums font-medium" style={{ color: 'var(--brand)' }}>
                        {row.effectivePayDate || '—'}
                      </td>
                      <td>
                        <span
                          className={`status-badge ${
                            isMissing || isOverdue
                              ? 'status-badge-danger'
                              : 'status-badge-brand'
                          }`}
                        >
                          {row.forecastWeek}
                        </span>
                      </td>
                      <td>
                        <span className="status-badge status-badge-neutral">
                          {row.confidenceTier}
                        </span>
                      </td>
                      <td className="tabular-nums" style={{ color: 'var(--muted)' }}>
                        {row.cleanSoKey || '—'}
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          onClick={() => deleteRow(row.id)}
                          aria-label={`Delete invoice ${row.invoiceNo}`}
                          className="p-1.5 rounded cursor-pointer hover:opacity-80"
                          style={{ color: 'var(--muted)' }}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

interface QboApViewProps {
  rows: ComputedQboApRow[];
  onChangeRows: (next: QboApRow[]) => void;
  onOpenCsvImport: (target: CsvImportTarget) => void;
}

export const QboApView: React.FC<QboApViewProps> = ({
  rows,
  onChangeRows,
  onOpenCsvImport,
}) => {
  const [query, setQuery] = useState('');

  const filtered = rows.filter((r) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      r.billNo.toLowerCase().includes(q) ||
      r.vendor.toLowerCase().includes(q) ||
      r.poRefNo.toLowerCase().includes(q) ||
      r.forecastWeek.toLowerCase().includes(q)
    );
  });

  const maxBalance = Math.max(...rows.map((r) => r.openBalance), 1);
  const totalOpen = rows.reduce((s, r) => s + r.openBalance, 0);

  const stripComputed = (r: ComputedQboApRow): QboApRow => ({
    id: r.id,
    billNo: r.billNo,
    vendor: r.vendor,
    poRefNo: r.poRefNo,
    billDate: r.billDate,
    dueDate: r.dueDate,
    billTotal: r.billTotal,
    openBalance: r.openBalance,
    overridePayDate: r.overridePayDate,
  });

  const updateRow = (id: string, patch: Partial<QboApRow>) => {
    onChangeRows(
      rows.map((r) => (r.id === id ? { ...stripComputed(r), ...patch } : stripComputed(r)))
    );
  };

  const addRow = () => {
    const newRow: QboApRow = {
      id: `ap-${Date.now()}`,
      billNo: `BILL-${8850 + rows.length}`,
      vendor: 'New Vendor',
      poRefNo: '',
      billDate: '2026-12-08',
      dueDate: '2027-01-07',
      billTotal: 0,
      openBalance: 0,
      overridePayDate: '',
    };
    onChangeRows([...rows.map(stripComputed), newRow]);
  };

  const deleteRow = (id: string) => {
    onChangeRows(rows.filter((r) => r.id !== id).map(stripComputed));
  };

  return (
    <div className="view-enter space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="page-title">04 QBO A/P (Unpaid Bills)</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
            Raw QuickBooks Online Unpaid Bills (left), management payment date overrides (yellow), and calculated week mapping &amp; PO matching keys (right).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter bill, vendor, PO..."
            aria-label="Filter QBO A/P bills"
            className="cell-input w-52"
            style={{ backgroundColor: 'var(--surface)' }}
          />
          <button
            type="button"
            className="btn-action"
            onClick={() => onOpenCsvImport('qbo_ap')}
          >
            <Upload size={13} aria-hidden="true" /> Bulk CSV Import
          </button>
          <button type="button" className="btn-primary" onClick={addRow}>
            <Plus size={14} aria-hidden="true" /> Add Bill
          </button>
        </div>
      </div>

      <div className="insight-block">
        <div className="text-xs" style={{ color: 'var(--brand)' }}>
          <strong>Confirmed Payables Total:</strong>{' '}
          <span className="tabular-nums font-semibold" style={{ color: 'var(--accent)' }}>
            {formatCurrency(totalOpen)}
          </span>{' '}
          across {rows.length} unpaid bill(s). Overdue bills in <code className="font-mono">W0_Overdue</code> stay excluded from W1–W16 until finance assigns a planned <code className="font-mono">Override_Pay_Date</code>.
        </div>
      </div>

      <div className="surface-table-card">
        <div className="overflow-x-auto">
          <table className="cf-table">
            <thead>
              <tr>
                <th className="th-raw text-left">Bill_No</th>
                <th className="th-raw text-left">Vendor</th>
                <th className="th-raw text-left">PO_Ref_No</th>
                <th className="th-raw text-left">Bill_Date</th>
                <th className="th-raw text-left">Due_Date</th>
                <th className="th-raw text-right">Bill_Total</th>
                <th className="th-raw text-right">Open_Balance</th>
                <th className="th-override text-left">Override_Pay_Date</th>
                <th className="th-calc text-left">Effective_Pay_Date</th>
                <th className="th-calc text-left">Forecast_Week</th>
                <th className="th-calc text-left">Confidence</th>
                <th className="th-calc text-left">Clean_PO_Key</th>
                <th className="th-calc text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={13} className="text-center py-8" style={{ color: 'var(--muted)' }}>
                    No matching QBO A/P bills. Add a row or import a CSV export.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => {
                  const isMissing = row.forecastWeek === 'Missing_Date';
                  const isOverdue = row.forecastWeek === 'W0_Overdue';
                  return (
                    <tr key={row.id} className={isMissing || isOverdue ? 'anomaly-row' : ''}>
                      <td>
                        <input
                          type="text"
                          value={row.billNo}
                          onChange={(e) => updateRow(row.id, { billNo: e.target.value })}
                          aria-label={`Bill number for ${row.billNo}`}
                          className="cell-input w-24 tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.vendor}
                          onChange={(e) => updateRow(row.id, { vendor: e.target.value })}
                          aria-label={`Vendor for ${row.billNo}`}
                          className="cell-input w-44"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.poRefNo}
                          onChange={(e) => updateRow(row.id, { poRefNo: e.target.value })}
                          placeholder="PO-..."
                          aria-label={`PO Reference for ${row.billNo}`}
                          className="cell-input w-24 tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.billDate}
                          onChange={(e) => updateRow(row.id, { billDate: e.target.value })}
                          aria-label={`Bill date for ${row.billNo}`}
                          className="cell-input w-32 tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.dueDate}
                          onChange={(e) => updateRow(row.id, { dueDate: e.target.value })}
                          aria-label={`Due date for ${row.billNo}`}
                          className="cell-input w-32 tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          value={row.billTotal}
                          onChange={(e) =>
                            updateRow(row.id, { billTotal: Number(e.target.value) || 0 })
                          }
                          aria-label={`Bill total for ${row.billNo}`}
                          className="cell-input w-24 text-right tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <div className="space-y-1">
                          <input
                            type="number"
                            value={row.openBalance}
                            onChange={(e) =>
                              updateRow(row.id, { openBalance: Number(e.target.value) || 0 })
                            }
                            aria-label={`Open balance for ${row.billNo}`}
                            className="cell-input w-24 text-right tabular-nums font-semibold"
                          />
                          <DataBarCell
                            value={row.openBalance}
                            maxValue={maxBalance}
                            formatted=""
                          />
                        </div>
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.overridePayDate}
                          onChange={(e) =>
                            updateRow(row.id, { overridePayDate: e.target.value })
                          }
                          aria-label={`Override pay date for ${row.billNo}`}
                          className="cell-input w-32 tabular-nums"
                        />
                      </td>
                      <td className="tabular-nums font-medium" style={{ color: 'var(--brand)' }}>
                        {row.effectivePayDate || '—'}
                      </td>
                      <td>
                        <span
                          className={`status-badge ${
                            isMissing || isOverdue
                              ? 'status-badge-danger'
                              : 'status-badge-brand'
                          }`}
                        >
                          {row.forecastWeek}
                        </span>
                      </td>
                      <td>
                        <span className="status-badge status-badge-neutral">
                          {row.confidenceTier}
                        </span>
                      </td>
                      <td className="tabular-nums" style={{ color: 'var(--muted)' }}>
                        {row.cleanPoKey || '—'}
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          onClick={() => deleteRow(row.id)}
                          aria-label={`Delete bill ${row.billNo}`}
                          className="p-1.5 rounded cursor-pointer hover:opacity-80"
                          style={{ color: 'var(--muted)' }}
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
