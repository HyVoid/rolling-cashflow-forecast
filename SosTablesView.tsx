import React, { useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';
import {
  ComputedSosPoRow,
  ComputedSosSoRow,
  PoStatus,
  SoStatus,
  SosPoRow,
  SosSoRow,
} from '../types/cashflow';
import { CsvImportTarget, formatCurrency, formatPercent } from '../utils/io';
import { DataBarCell } from './DataBarCell';

const SO_STATUSES: SoStatus[] = ['Open', 'Partial', 'Closed', 'Cancelled', 'Void'];
const PO_STATUSES: PoStatus[] = ['Open', 'Partial', 'Received', 'Closed', 'Cancelled'];

interface SosSoViewProps {
  rows: ComputedSosSoRow[];
  onChangeRows: (next: SosSoRow[]) => void;
  onOpenCsvImport: (target: CsvImportTarget) => void;
}

export const SosSoView: React.FC<SosSoViewProps> = ({
  rows,
  onChangeRows,
  onOpenCsvImport,
}) => {
  const [query, setQuery] = useState('');

  const filtered = rows.filter((r) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      r.soNo.toLowerCase().includes(q) ||
      r.customer.toLowerCase().includes(q) ||
      r.channel.toLowerCase().includes(q) ||
      r.soStatus.toLowerCase().includes(q)
    );
  });

  const maxForecast = Math.max(
    ...rows.map((r) => Math.max(r.remainingDeposit, r.remainingUnbilledFinal)),
    1
  );
  const totalRemDep = rows.reduce((s, r) => s + r.remainingDeposit, 0);
  const totalRemFin = rows.reduce((s, r) => s + r.remainingUnbilledFinal, 0);

  const stripComputed = (r: ComputedSosSoRow): SosSoRow => ({
    id: r.id,
    soNo: r.soNo,
    customer: r.customer,
    channel: r.channel,
    soStatus: r.soStatus,
    orderDate: r.orderDate,
    expectedShipDate: r.expectedShipDate,
    orderValue: r.orderValue,
    amountPaidSos: r.amountPaidSos,
    amountInvoicedSos: r.amountInvoicedSos,
    overrideDepositPct: r.overrideDepositPct,
    overrideDepDate: r.overrideDepDate,
    overrideShipDate: r.overrideShipDate,
  });

  const updateRow = (id: string, patch: Partial<SosSoRow>) => {
    onChangeRows(
      rows.map((r) => (r.id === id ? { ...stripComputed(r), ...patch } : stripComputed(r)))
    );
  };

  const addRow = () => {
    const newRow: SosSoRow = {
      id: `so-${Date.now()}`,
      soNo: `SO-${2150 + rows.length}`,
      customer: 'New Wholesale Account',
      channel: 'Wholesale',
      soStatus: 'Open',
      orderDate: '2026-12-10',
      expectedShipDate: '2027-01-24',
      orderValue: 25000,
      amountPaidSos: 0,
      amountInvoicedSos: 0,
      overrideDepositPct: null,
      overrideDepDate: '',
      overrideShipDate: '',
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
          <h1 className="page-title">05 SOS Sales Orders (Deposit &amp; Final Split)</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
            Splits unbilled Sales Orders into Deposit and Pre-Shipment Final Payment events while deducting QBO A/R overlap via <code className="font-mono">MAX(Invoiced, Matched_AR)</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter SO, customer, channel..."
            aria-label="Filter SOS Sales Orders"
            className="cell-input w-52"
            style={{ backgroundColor: 'var(--surface)' }}
          />
          <button
            type="button"
            className="btn-action"
            onClick={() => onOpenCsvImport('sos_so')}
          >
            <Upload size={13} aria-hidden="true" /> Bulk CSV Import
          </button>
          <button type="button" className="btn-primary" onClick={addRow}>
            <Plus size={14} aria-hidden="true" /> Add Sales Order
          </button>
        </div>
      </div>

      <div className="insight-block flex flex-wrap items-center justify-between gap-3 text-xs">
        <div style={{ color: 'var(--brand)' }}>
          <strong>Unbilled Estimated Collections:</strong> Remaining Deposits{' '}
          <span className="tabular-nums font-semibold" style={{ color: 'var(--accent)' }}>
            {formatCurrency(totalRemDep)}
          </span>{' '}
          + Unbilled Final Payments{' '}
          <span className="tabular-nums font-semibold" style={{ color: 'var(--accent)' }}>
            {formatCurrency(totalRemFin)}
          </span>{' '}
          = <strong className="tabular-nums">{formatCurrency(totalRemDep + totalRemFin)}</strong>
        </div>
        <div style={{ color: 'var(--muted)' }}>
          QBO A/R Priority Rule active: billed balances shift to 03 QBO A/R (Confirmed).
        </div>
      </div>

      <div className="surface-table-card">
        <div className="overflow-x-auto">
          <table className="cf-table">
            <thead>
              <tr>
                <th className="th-raw text-left">SO_No</th>
                <th className="th-raw text-left">Customer</th>
                <th className="th-raw text-left">Channel</th>
                <th className="th-raw text-left">SO_Status</th>
                <th className="th-raw text-left">Order_Date</th>
                <th className="th-raw text-left">Expected_Ship</th>
                <th className="th-raw text-right">Order_Value</th>
                <th className="th-raw text-right">Paid_SOS</th>
                <th className="th-raw text-right">Invoiced_SOS</th>
                <th className="th-override text-right">Ov_Dep_%</th>
                <th className="th-override text-left">Ov_Ship_Date</th>
                <th className="th-calc text-right">Deposit_%</th>
                <th className="th-calc text-right">Matched_AR</th>
                <th className="th-calc text-right">Rem_Deposit</th>
                <th className="th-calc text-left">Dep_Week</th>
                <th className="th-calc text-right">Rem_Final</th>
                <th className="th-calc text-left">Final_Week</th>
                <th className="th-calc text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={18} className="text-center py-8" style={{ color: 'var(--muted)' }}>
                    No matching SOS Sales Orders.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => {
                  const isMissing =
                    row.depositWeek === 'Missing_Date' || row.finalPayWeek === 'Missing_Date';
                  const isInversion = row.matchedQboArOpen > row.orderValue + 0.01;
                  return (
                    <tr
                      key={row.id}
                      className={isMissing || isInversion ? 'anomaly-row' : ''}
                    >
                      <td>
                        <input
                          type="text"
                          value={row.soNo}
                          onChange={(e) => updateRow(row.id, { soNo: e.target.value })}
                          aria-label={`SO number ${row.soNo}`}
                          className="cell-input w-20 tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.customer}
                          onChange={(e) => updateRow(row.id, { customer: e.target.value })}
                          aria-label={`Customer for ${row.soNo}`}
                          className="cell-input w-40"
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={row.channel}
                          onChange={(e) => updateRow(row.id, { channel: e.target.value })}
                          aria-label={`Channel for ${row.soNo}`}
                          className="cell-input w-24"
                        />
                      </td>
                      <td>
                        <select
                          value={row.soStatus}
                          onChange={(e) =>
                            updateRow(row.id, { soStatus: e.target.value as SoStatus })
                          }
                          aria-label={`Status for ${row.soNo}`}
                          className="cell-input w-22"
                        >
                          {SO_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.orderDate}
                          onChange={(e) => updateRow(row.id, { orderDate: e.target.value })}
                          aria-label={`Order date for ${row.soNo}`}
                          className="cell-input w-30 tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.expectedShipDate}
                          onChange={(e) =>
                            updateRow(row.id, { expectedShipDate: e.target.value })
                          }
                          aria-label={`Expected ship date for ${row.soNo}`}
                          className="cell-input w-30 tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          value={row.orderValue}
                          onChange={(e) =>
                            updateRow(row.id, { orderValue: Number(e.target.value) || 0 })
                          }
                          aria-label={`Order value for ${row.soNo}`}
                          className="cell-input w-22 text-right tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          value={row.amountPaidSos}
                          onChange={(e) =>
                            updateRow(row.id, { amountPaidSos: Number(e.target.value) || 0 })
                          }
                          aria-label={`Amount paid in SOS for ${row.soNo}`}
                          className="cell-input w-20 text-right tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          value={row.amountInvoicedSos}
                          onChange={(e) =>
                            updateRow(row.id, {
                              amountInvoicedSos: Number(e.target.value) || 0,
                            })
                          }
                          aria-label={`Amount invoiced in SOS for ${row.soNo}`}
                          className="cell-input w-20 text-right tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          step="5"
                          min="0"
                          max="100"
                          placeholder="Auto"
                          value={
                            row.overrideDepositPct !== null
                              ? Math.round(row.overrideDepositPct * 100)
                              : ''
                          }
                          onChange={(e) => {
                            const v = e.target.value.trim();
                            updateRow(row.id, {
                              overrideDepositPct:
                                v === '' ? null : Math.min(1, Math.max(0, Number(v) / 100)),
                            });
                          }}
                          aria-label={`Override deposit percentage for ${row.soNo}`}
                          className="cell-input w-16 text-right tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.overrideShipDate}
                          onChange={(e) =>
                            updateRow(row.id, { overrideShipDate: e.target.value })
                          }
                          aria-label={`Override ship date for ${row.soNo}`}
                          className="cell-input w-30 tabular-nums"
                        />
                      </td>
                      <td className="text-right tabular-nums" style={{ color: 'var(--brand)' }}>
                        {formatPercent(row.depositPct)}
                      </td>
                      <td
                        className={`text-right tabular-nums ${isInversion ? 'anomaly-text' : ''}`}
                        style={{ color: isInversion ? 'var(--danger)' : 'var(--muted)' }}
                      >
                        {formatCurrency(row.matchedQboArOpen)}
                      </td>
                      <td>
                        <DataBarCell value={row.remainingDeposit} maxValue={maxForecast} />
                      </td>
                      <td>
                        {row.depositWeek ? (
                          <span
                            className={`status-badge ${
                              row.depositWeek === 'Missing_Date'
                                ? 'status-badge-danger'
                                : 'status-badge-neutral'
                            }`}
                          >
                            {row.depositWeek}
                          </span>
                        ) : (
                          <span style={{ color: 'var(--muted)' }}>—</span>
                        )}
                      </td>
                      <td>
                        <DataBarCell
                          value={row.remainingUnbilledFinal}
                          maxValue={maxForecast}
                        />
                      </td>
                      <td>
                        {row.finalPayWeek ? (
                          <span
                            className={`status-badge ${
                              row.finalPayWeek === 'Missing_Date'
                                ? 'status-badge-danger'
                                : 'status-badge-brand'
                            }`}
                          >
                            {row.finalPayWeek}
                          </span>
                        ) : (
                          <span style={{ color: 'var(--muted)' }}>—</span>
                        )}
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          onClick={() => deleteRow(row.id)}
                          aria-label={`Delete sales order ${row.soNo}`}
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

interface SosPoViewProps {
  rows: ComputedSosPoRow[];
  onChangeRows: (next: SosPoRow[]) => void;
  onOpenCsvImport: (target: CsvImportTarget) => void;
}

export const SosPoView: React.FC<SosPoViewProps> = ({
  rows,
  onChangeRows,
  onOpenCsvImport,
}) => {
  const [query, setQuery] = useState('');

  const filtered = rows.filter((r) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      r.poNo.toLowerCase().includes(q) ||
      r.supplier.toLowerCase().includes(q) ||
      r.poStatus.toLowerCase().includes(q)
    );
  });

  const maxOut = Math.max(
    ...rows.map((r) => Math.max(r.remainingPrepayment, r.remainingUnbilledBalance)),
    1
  );
  const totalPrepay = rows.reduce((s, r) => s + r.remainingPrepayment, 0);
  const totalBal = rows.reduce((s, r) => s + r.remainingUnbilledBalance, 0);

  const stripComputed = (r: ComputedSosPoRow): SosPoRow => ({
    id: r.id,
    poNo: r.poNo,
    supplier: r.supplier,
    poStatus: r.poStatus,
    poDate: r.poDate,
    expectedReceiptDate: r.expectedReceiptDate,
    poAmount: r.poAmount,
    receivedAmount: r.receivedAmount,
    prepaymentPaid: r.prepaymentPaid,
    paymentTermsSos: r.paymentTermsSos,
    overridePrepayPct: r.overridePrepayPct,
    overrideReceiptDate: r.overrideReceiptDate,
    overrideBalancePayDate: r.overrideBalancePayDate,
  });

  const updateRow = (id: string, patch: Partial<SosPoRow>) => {
    onChangeRows(
      rows.map((r) => (r.id === id ? { ...stripComputed(r), ...patch } : stripComputed(r)))
    );
  };

  const addRow = () => {
    const newRow: SosPoRow = {
      id: `po-${Date.now()}`,
      poNo: `PO-${1110 + rows.length}`,
      supplier: 'Midwest Organic Protein Mills',
      poStatus: 'Open',
      poDate: '2026-12-12',
      expectedReceiptDate: '2027-01-28',
      poAmount: 35000,
      receivedAmount: 0,
      prepaymentPaid: 0,
      paymentTermsSos: '20% Prepay / Net 15',
      overridePrepayPct: null,
      overrideReceiptDate: '',
      overrideBalancePayDate: '',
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
          <h1 className="page-title">06 SOS Purchase Orders (Commitments &amp; Dedup)</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
            Maps unreceived PO commitments into Prepayment and Net-Terms Balance events while preventing the Paid A/P Resurrection Trap via <code className="font-mono">MAX(Received_Amount, Matched_AP)</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter PO, supplier, status..."
            aria-label="Filter SOS Purchase Orders"
            className="cell-input w-52"
            style={{ backgroundColor: 'var(--surface)' }}
          />
          <button
            type="button"
            className="btn-action"
            onClick={() => onOpenCsvImport('sos_po')}
          >
            <Upload size={13} aria-hidden="true" /> Bulk CSV Import
          </button>
          <button type="button" className="btn-primary" onClick={addRow}>
            <Plus size={14} aria-hidden="true" /> Add Purchase Order
          </button>
        </div>
      </div>

      <div className="insight-block flex flex-wrap items-center justify-between gap-3 text-xs">
        <div style={{ color: 'var(--brand)' }}>
          <strong>Unreceived PO Outflow Commitments:</strong> Remaining Prepayments{' '}
          <span className="tabular-nums font-semibold" style={{ color: 'var(--accent)' }}>
            {formatCurrency(totalPrepay)}
          </span>{' '}
          + Unbilled Balance{' '}
          <span className="tabular-nums font-semibold" style={{ color: 'var(--accent)' }}>
            {formatCurrency(totalBal)}
          </span>{' '}
          = <strong className="tabular-nums">{formatCurrency(totalPrepay + totalBal)}</strong>
        </div>
        <div style={{ color: 'var(--muted)' }}>
          Received goods shift permanently to 04 QBO A/P; paying down A/P never resurrects PO outflows.
        </div>
      </div>

      <div className="surface-table-card">
        <div className="overflow-x-auto">
          <table className="cf-table">
            <thead>
              <tr>
                <th className="th-raw text-left">PO_No</th>
                <th className="th-raw text-left">Supplier</th>
                <th className="th-raw text-left">PO_Status</th>
                <th className="th-raw text-left">PO_Date</th>
                <th className="th-raw text-left">Expected_Receipt</th>
                <th className="th-raw text-right">PO_Amount</th>
                <th className="th-raw text-right">Received_Amt</th>
                <th className="th-raw text-right">Prepay_Paid</th>
                <th className="th-override text-right">Ov_Prepay_%</th>
                <th className="th-override text-left">Ov_Bal_Pay_Date</th>
                <th className="th-calc text-right">Terms</th>
                <th className="th-calc text-right">Matched_AP</th>
                <th className="th-calc text-right">Rem_Prepay</th>
                <th className="th-calc text-left">Prepay_Wk</th>
                <th className="th-calc text-right">Rem_Balance</th>
                <th className="th-calc text-left">Bal_Wk</th>
                <th className="th-calc text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={17} className="text-center py-8" style={{ color: 'var(--muted)' }}>
                    No matching SOS Purchase Orders.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => {
                  const isMissing =
                    row.prepayWeek === 'Missing_Date' || row.balanceWeek === 'Missing_Date';
                  const isUnmapped = row.statusActiveFlag === 1 && !row.vendorTermMatched;
                  const isInversion = row.matchedQboApOpen > row.poAmount + 0.01;
                  return (
                    <tr
                      key={row.id}
                      className={isMissing || isInversion ? 'anomaly-row' : ''}
                    >
                      <td>
                        <input
                          type="text"
                          value={row.poNo}
                          onChange={(e) => updateRow(row.id, { poNo: e.target.value })}
                          aria-label={`PO number ${row.poNo}`}
                          className="cell-input w-20 tabular-nums"
                        />
                      </td>
                      <td>
                        <div>
                          <input
                            type="text"
                            value={row.supplier}
                            onChange={(e) => updateRow(row.id, { supplier: e.target.value })}
                            aria-label={`Supplier for ${row.poNo}`}
                            className="cell-input w-44"
                          />
                          {isUnmapped && (
                            <div className="text-[10.5px] mt-0.5 anomaly-text">
                              Unmapped supplier (using Net 30 default)
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <select
                          value={row.poStatus}
                          onChange={(e) =>
                            updateRow(row.id, { poStatus: e.target.value as PoStatus })
                          }
                          aria-label={`Status for ${row.poNo}`}
                          className="cell-input w-24"
                        >
                          {PO_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.poDate}
                          onChange={(e) => updateRow(row.id, { poDate: e.target.value })}
                          aria-label={`PO date for ${row.poNo}`}
                          className="cell-input w-30 tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.expectedReceiptDate}
                          onChange={(e) =>
                            updateRow(row.id, { expectedReceiptDate: e.target.value })
                          }
                          aria-label={`Expected receipt date for ${row.poNo}`}
                          className="cell-input w-30 tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          value={row.poAmount}
                          onChange={(e) =>
                            updateRow(row.id, { poAmount: Number(e.target.value) || 0 })
                          }
                          aria-label={`PO amount for ${row.poNo}`}
                          className="cell-input w-22 text-right tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          value={row.receivedAmount}
                          onChange={(e) =>
                            updateRow(row.id, { receivedAmount: Number(e.target.value) || 0 })
                          }
                          aria-label={`Received amount for ${row.poNo}`}
                          className="cell-input w-20 text-right tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          value={row.prepaymentPaid}
                          onChange={(e) =>
                            updateRow(row.id, { prepaymentPaid: Number(e.target.value) || 0 })
                          }
                          aria-label={`Prepayment paid for ${row.poNo}`}
                          className="cell-input w-20 text-right tabular-nums"
                        />
                      </td>
                      <td className="text-right">
                        <input
                          type="number"
                          step="5"
                          min="0"
                          max="100"
                          placeholder="Auto"
                          value={
                            row.overridePrepayPct !== null
                              ? Math.round(row.overridePrepayPct * 100)
                              : ''
                          }
                          onChange={(e) => {
                            const v = e.target.value.trim();
                            updateRow(row.id, {
                              overridePrepayPct:
                                v === '' ? null : Math.min(1, Math.max(0, Number(v) / 100)),
                            });
                          }}
                          aria-label={`Override prepayment percentage for ${row.poNo}`}
                          className="cell-input w-16 text-right tabular-nums"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          value={row.overrideBalancePayDate}
                          onChange={(e) =>
                            updateRow(row.id, { overrideBalancePayDate: e.target.value })
                          }
                          aria-label={`Override balance pay date for ${row.poNo}`}
                          className="cell-input w-30 tabular-nums"
                        />
                      </td>
                      <td className="text-right tabular-nums" style={{ color: 'var(--brand)' }}>
                        <div>{formatPercent(row.prepayPct)}</div>
                        <div className="text-[10.5px]" style={{ color: 'var(--muted)' }}>
                          Net {row.netTermsDays}d
                        </div>
                      </td>
                      <td
                        className={`text-right tabular-nums ${isInversion ? 'anomaly-text' : ''}`}
                        style={{ color: isInversion ? 'var(--danger)' : 'var(--muted)' }}
                      >
                        {formatCurrency(row.matchedQboApOpen)}
                      </td>
                      <td>
                        <DataBarCell value={row.remainingPrepayment} maxValue={maxOut} />
                      </td>
                      <td>
                        {row.prepayWeek ? (
                          <span
                            className={`status-badge ${
                              row.prepayWeek === 'Missing_Date'
                                ? 'status-badge-danger'
                                : 'status-badge-neutral'
                            }`}
                          >
                            {row.prepayWeek}
                          </span>
                        ) : (
                          <span style={{ color: 'var(--muted)' }}>—</span>
                        )}
                      </td>
                      <td>
                        <DataBarCell value={row.remainingUnbilledBalance} maxValue={maxOut} />
                      </td>
                      <td>
                        {row.balanceWeek ? (
                          <span
                            className={`status-badge ${
                              row.balanceWeek === 'Missing_Date'
                                ? 'status-badge-danger'
                                : 'status-badge-brand'
                            }`}
                          >
                            {row.balanceWeek}
                          </span>
                        ) : (
                          <span style={{ color: 'var(--muted)' }}>—</span>
                        )}
                      </td>
                      <td className="text-right">
                        <button
                          type="button"
                          onClick={() => deleteRow(row.id)}
                          aria-label={`Delete purchase order ${row.poNo}`}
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
