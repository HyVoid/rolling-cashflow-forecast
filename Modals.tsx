import React, { useState } from 'react';
import { Download, Upload, X } from 'lucide-react';
import {
  CSV_TARGET_SPECS,
  CsvImportTarget,
  parseCsvForTarget,
} from '../utils/io';

interface BulkCsvModalProps {
  initialTarget: CsvImportTarget;
  onClose: () => void;
  onApplyImport: (
    target: CsvImportTarget,
    mode: 'replace' | 'append',
    rows: unknown[]
  ) => void;
}

export const BulkCsvModal: React.FC<BulkCsvModalProps> = ({
  initialTarget,
  onClose,
  onApplyImport,
}) => {
  const [target, setTarget] = useState<CsvImportTarget>(initialTarget);
  const [mode, setMode] = useState<'append' | 'replace'>('append');
  const [csvText, setCsvText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const spec = CSV_TARGET_SPECS.find((s) => s.target === target)!;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCsvText(String(reader.result ?? ''));
      setErrorMsg(null);
    };
    reader.onerror = () => {
      setErrorMsg('Failed to read the selected CSV file.');
    };
    reader.readAsText(file);
  };

  const handleDownloadSample = () => {
    const blob = new Blob([spec.sampleCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${target}-template.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!csvText.trim()) {
      setErrorMsg('Please paste CSV content or upload a .csv file before importing.');
      return;
    }
    const result = parseCsvForTarget(target, csvText);
    if (!result.ok) {
      setErrorMsg(result.error);
      return;
    }
    onApplyImport(target, mode, result.rows);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="csv-modal-title"
    >
      <div className="modal-panel space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="csv-modal-title" className="section-title">
              Bulk CSV Import
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
              Import QBO or SOS Inventory CSV exports directly into the selected workbook table.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Bulk CSV Import dialog"
            className="p-1.5 rounded cursor-pointer"
            style={{ color: 'var(--muted)' }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="csv-target-select"
                className="block text-[11px] font-semibold uppercase mb-1"
                style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
              >
                Target Table
              </label>
              <select
                id="csv-target-select"
                value={target}
                onChange={(e) => {
                  setTarget(e.target.value as CsvImportTarget);
                  setErrorMsg(null);
                }}
                className="cell-input w-full"
              >
                {CSV_TARGET_SPECS.map((s) => (
                  <option key={s.target} value={s.target}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="csv-mode-select"
                className="block text-[11px] font-semibold uppercase mb-1"
                style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
              >
                Import Mode
              </label>
              <select
                id="csv-mode-select"
                value={mode}
                onChange={(e) => setMode(e.target.value as 'append' | 'replace')}
                className="cell-input w-full"
              >
                <option value="append">Append to existing rows</option>
                <option value="replace">Replace entire table (Weekly SOP)</option>
              </select>
            </div>
          </div>

          <div className="insight-block text-xs space-y-1.5">
            <div className="font-semibold" style={{ color: 'var(--brand)' }}>
              Required CSV Columns:
            </div>
            <div className="font-mono text-[11.5px]" style={{ color: 'var(--body-text)' }}>
              {spec.requiredHeaders.join(', ')}
            </div>
            {spec.optionalHeaders.length > 0 && (
              <div style={{ color: 'var(--muted)' }}>
                Optional: {spec.optionalHeaders.join(', ')}
              </div>
            )}
            <div className="pt-1 flex flex-wrap gap-2">
              <button
                type="button"
                className="btn-action"
                onClick={handleDownloadSample}
              >
                <Download size={12} aria-hidden="true" /> Download Sample CSV
              </button>
              <button
                type="button"
                className="btn-action"
                onClick={() => {
                  setCsvText(spec.sampleCsv);
                  setErrorMsg(null);
                }}
              >
                Load Sample into Editor
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="csv-raw-input"
                className="text-[11px] font-semibold uppercase"
                style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-label)' }}
              >
                Paste CSV Data or Upload .csv File
              </label>
              <label
                htmlFor="csv-file-upload"
                className="btn-action cursor-pointer"
              >
                <Upload size={12} aria-hidden="true" /> Choose CSV File
                <input
                  id="csv-file-upload"
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>
            <textarea
              id="csv-raw-input"
              rows={7}
              value={csvText}
              onChange={(e) => {
                setCsvText(e.target.value);
                setErrorMsg(null);
              }}
              placeholder={spec.sampleCsv}
              className="cell-input w-full font-mono text-xs"
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-md text-xs anomaly-text"
              style={{ backgroundColor: 'var(--anomaly-bg)' }}
            >
              {errorMsg}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button type="button" className="btn-action" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Import CSV Rows
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface ResetConfirmModalProps {
  onCancel: () => void;
  onConfirm: () => void;
}

export const ResetConfirmModal: React.FC<ResetConfirmModalProps> = ({
  onCancel,
  onConfirm,
}) => {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div className="modal-panel max-w-md space-y-4">
        <h2 id="reset-modal-title" className="section-title">
          Reset Workbook to Initial Data?
        </h2>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--body-text)' }}>
          This action will overwrite all local changes across QBO A/R, QBO A/P, SOS Sales Orders, SOS Purchase Orders, and Mapping Rules with the default sample dataset. Consider exporting a JSON backup first.
        </p>
        <div className="flex items-center justify-end gap-2 pt-2">
          <button type="button" className="btn-action" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn-danger" onClick={onConfirm}>
            Confirm Reset Data
          </button>
        </div>
      </div>
    </div>
  );
};
