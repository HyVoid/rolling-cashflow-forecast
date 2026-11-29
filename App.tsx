import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  FileSpreadsheet,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { SEED_WORKBOOK_DATA } from './data/seedData';
import { runCashFlowModel } from './engine/calculations';
import {
  CustomerTermRow,
  ForecastWeekKey,
  OtherOpExRow,
  QboApRow,
  QboArRow,
  SosPoRow,
  SosSoRow,
  TabId,
  VendorTermRow,
  WeekBucket,
  WorkbookData,
} from './types/cashflow';
import {
  CsvImportTarget,
  formatTimestamp,
  getBackupFilename,
  validateBackupPayload,
} from './utils/io';
import { DashboardView } from './components/DashboardView';
import { WeeklyEngineView } from './components/WeeklyEngineView';
import { QboApView, QboArView } from './components/QboTablesView';
import { SosPoView, SosSoView } from './components/SosTablesView';
import { MappingRulesView } from './components/MappingRulesView';
import { ReconciliationView } from './components/ReconciliationView';
import { BulkCsvModal, ResetConfirmModal } from './components/Modals';

const STORAGE_KEY = 'theseus_16w_cashflow_workbook_v1';
const SAVED_AT_KEY = 'theseus_16w_cashflow_saved_at_v1';

interface TabConfig {
  id: TabId;
  shortLabel: string;
  fullLabel: string;
}

const TABS: TabConfig[] = [
  { id: 'dashboard', shortLabel: '01 Dashboard', fullLabel: '01_Dashboard' },
  { id: 'engine', shortLabel: '02 CF Engine', fullLabel: '02_Weekly_CF_Engine' },
  { id: 'qbo_ar', shortLabel: '03 QBO A/R', fullLabel: '03_QBO_AR' },
  { id: 'qbo_ap', shortLabel: '04 QBO A/P', fullLabel: '04_QBO_AP' },
  { id: 'sos_so', shortLabel: '05 SOS SO', fullLabel: '05_SOS_Sales_Orders' },
  { id: 'sos_po', shortLabel: '06 SOS PO', fullLabel: '06_SOS_Purchase_Orders' },
  { id: 'rules', shortLabel: '07 Rules', fullLabel: '07_Mapping_Rules' },
  { id: 'checks', shortLabel: '08 Checks', fullLabel: '08_Reconciliation_Checks' },
];

function cloneSeed(): WorkbookData {
  return JSON.parse(JSON.stringify(SEED_WORKBOOK_DATA)) as WorkbookData;
}

function loadInitialWorkbook(): { data: WorkbookData; savedAt: string } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const savedAt = window.localStorage.getItem(SAVED_AT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      const validated = validateBackupPayload(parsed);
      if (validated.ok) {
        return {
          data: validated.data,
          savedAt: savedAt || new Date().toISOString(),
        };
      }
    }
  } catch {
    // Fallback to seed data if localStorage is unavailable or malformed
  }
  const now = new Date().toISOString();
  return { data: cloneSeed(), savedAt: now };
}

function getTabFromHash(): TabId {
  const hash = window.location.hash.replace(/^#/, '') as TabId;
  if (TABS.some((t) => t.id === hash)) return hash;
  return 'dashboard';
}

export default function App() {
  const initial = useMemo(() => loadInitialWorkbook(), []);
  const [workbook, setWorkbook] = useState<WorkbookData>(initial.data);
  const [lastSavedIso, setLastSavedIso] = useState<string>(initial.savedAt);
  const [activeTab, setActiveTab] = useState<TabId>(() => getTabFromHash());
  const [selectedDrillWeek, setSelectedDrillWeek] = useState<WeekBucket>('W6');
  const [csvModalTarget, setCsvModalTarget] = useState<CsvImportTarget | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [notice, setNotice] = useState<{
    type: 'ok' | 'error';
    text: string;
  } | null>(null);

  const backupInputRef = useRef<HTMLInputElement | null>(null);
  const isFirstRender = useRef(true);

  // Persist to localStorage automatically on every workbook change
  useEffect(() => {
    try {
      const now = new Date().toISOString();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workbook));
      if (isFirstRender.current) {
        isFirstRender.current = false;
        if (!window.localStorage.getItem(SAVED_AT_KEY)) {
          window.localStorage.setItem(SAVED_AT_KEY, now);
          setLastSavedIso(now);
        }
      } else {
        window.localStorage.setItem(SAVED_AT_KEY, now);
        setLastSavedIso(now);
      }
    } catch {
      // Ignore quota errors in restricted storage environments
    }
  }, [workbook]);

  // Hash synchronization (no BrowserRouter for subpath compatibility)
  useEffect(() => {
    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTab = (tab: TabId) => {
    setActiveTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.history.replaceState(null, '', `#${tab}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const model = useMemo(() => runCashFlowModel(workbook), [workbook]);

  const handleDrillDownWeek = (week: ForecastWeekKey) => {
    setSelectedDrillWeek(week);
    navigateTab('engine');
  };

  const handleExportBackup = () => {
    const payload = {
      app: '16-Week Rolling Cash Flow Forecast',
      brand: 'Theseus Workshop',
      exportedAt: new Date().toISOString(),
      data: workbook,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = getBackupFilename();
    a.click();
    URL.revokeObjectURL(url);
    setNotice({
      type: 'ok',
      text: `Backup exported as ${getBackupFilename()}.`,
    });
  };

  const handleImportBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? '')) as unknown;
        const result = validateBackupPayload(parsed);
        if (!result.ok) {
          setNotice({ type: 'error', text: `Backup import rejected: ${result.error}` });
          return;
        }
        setWorkbook(result.data);
        setNotice({
          type: 'ok',
          text: `Backup "${file.name}" restored successfully. All calculations updated.`,
        });
      } catch {
        setNotice({
          type: 'error',
          text: 'Backup import failed: file is not valid JSON.',
        });
      }
    };
    reader.onerror = () => {
      setNotice({
        type: 'error',
        text: 'Backup import failed: unable to read the selected file.',
      });
    };
    reader.readAsText(file);
  };

  const handleApplyCsvImport = (
    target: CsvImportTarget,
    mode: 'replace' | 'append',
    rows: unknown[]
  ) => {
    setWorkbook((prev) => {
      const merge = <T,>(existing: T[], incoming: T[]) =>
        mode === 'replace' ? incoming : [...existing, ...incoming];

      if (target === 'qbo_ar') {
        return { ...prev, qboAr: merge(prev.qboAr, rows as QboArRow[]) };
      }
      if (target === 'qbo_ap') {
        return { ...prev, qboAp: merge(prev.qboAp, rows as QboApRow[]) };
      }
      if (target === 'sos_so') {
        return { ...prev, sosSo: merge(prev.sosSo, rows as SosSoRow[]) };
      }
      if (target === 'sos_po') {
        return { ...prev, sosPo: merge(prev.sosPo, rows as SosPoRow[]) };
      }
      if (target === 'vendor_terms') {
        return {
          ...prev,
          vendorTerms: merge(prev.vendorTerms, rows as VendorTermRow[]),
        };
      }
      if (target === 'customer_terms') {
        return {
          ...prev,
          customerTerms: merge(prev.customerTerms, rows as CustomerTermRow[]),
        };
      }
      return {
        ...prev,
        otherOpEx: merge(prev.otherOpEx, rows as OtherOpExRow[]),
      };
    });

    setNotice({
      type: 'ok',
      text: `Imported ${rows.length} CSV row(s) (${mode === 'replace' ? 'replaced table' : 'appended'}) into ${target.replace('_', ' ').toUpperCase()}.`,
    });
  };

  const handleConfirmReset = () => {
    setWorkbook(cloneSeed());
    setShowResetModal(false);
    setNotice({
      type: 'ok',
      text: 'Workbook reset to initial sample dataset.',
    });
  };

  const defaultCsvTargetForTab: CsvImportTarget =
    activeTab === 'qbo_ap'
      ? 'qbo_ap'
      : activeTab === 'sos_so'
        ? 'sos_so'
        : activeTab === 'sos_po'
          ? 'sos_po'
          : activeTab === 'rules'
            ? 'vendor_terms'
            : 'qbo_ar';

  const checkIssueTotal = model.checks.reduce((s, c) => s + c.issueCount, 0);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Top Horizontal Navigation Bar (56px, white surface, 1px bottom border) */}
      <header className="top-nav">
        <div
          className="max-w-[1400px] mx-auto px-4 lg:px-10 flex items-center justify-between gap-4"
        >
          {/* Left: Brand Theseus Workshop + Product Description */}
          <div className="flex items-baseline gap-3 shrink-0 py-3">
            <span
              className="font-heading text-[20px] font-semibold tracking-tight whitespace-nowrap"
              style={{ color: 'var(--brand)', letterSpacing: 'var(--tracking-heading)' }}
            >
              Theseus Workshop
            </span>
            <span
              className="hidden xl:inline text-xs whitespace-nowrap"
              style={{ color: 'var(--muted)' }}
            >
              16-Week Rolling Cash Flow Forecast
            </span>
          </div>

          {/* Right: 8 Workbook Sheet Tabs */}
          <nav
            className="flex items-center overflow-x-auto no-scrollbar"
            aria-label="Workbook sheets"
            role="tablist"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const showCheckAlert =
                tab.id === 'checks' && model.healthStatus !== 'PASS';
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  title={tab.fullLabel}
                  onClick={() => navigateTab(tab.id)}
                  className={`nav-tab ${isActive ? 'active' : ''}`}
                >
                  <span>{tab.shortLabel}</span>
                  {showCheckAlert && (
                    <span
                      className="text-[10px] font-semibold tabular-nums px-1.5 py-0.2 rounded-full"
                      style={{
                        backgroundColor: 'var(--anomaly-bg)',
                        color: 'var(--danger)',
                      }}
                    >
                      {checkIssueTotal}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area (max-width 1400px, 40px horizontal padding) */}
      <main className="content-shell flex-1 w-full">
        {/* Data Persistence & Management Utility Bar */}
        <div
          className="mb-6 pb-4 flex flex-wrap items-center justify-between gap-3 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: 'var(--muted)' }}>
            <span>
              Last saved:{' '}
              <strong
                className="tabular-nums font-medium"
                style={{ color: 'var(--brand)' }}
                data-testid="last-saved-time"
              >
                {formatTimestamp(lastSavedIso)}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              W1 Start:{' '}
              <strong className="tabular-nums font-medium" style={{ color: 'var(--brand)' }}>
                {workbook.rules.forecastStartDate}
              </strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn-action"
              onClick={handleExportBackup}
            >
              <Download size={13} aria-hidden="true" /> Export Backup
            </button>

            <button
              type="button"
              className="btn-action"
              onClick={() => backupInputRef.current?.click()}
            >
              <Upload size={13} aria-hidden="true" /> Import Backup
            </button>
            <input
              ref={backupInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportBackupFile}
              aria-label="Import JSON backup file"
              className="sr-only"
            />

            <button
              type="button"
              className="btn-action"
              onClick={() => setCsvModalTarget(defaultCsvTargetForTab)}
            >
              <FileSpreadsheet size={13} aria-hidden="true" /> Bulk CSV Import
            </button>

            <button
              type="button"
              className="btn-action"
              onClick={() => setShowResetModal(true)}
            >
              <RotateCcw size={13} aria-hidden="true" /> Reset Data
            </button>
          </div>
        </div>

        {/* Inline Feedback Banner for Backup / CSV / Reset actions */}
        {notice && (
          <div
            role="status"
            className="mb-6 px-4 py-3 rounded-lg flex items-center justify-between gap-3 text-xs"
            style={{
              backgroundColor:
                notice.type === 'error' ? 'var(--anomaly-bg)' : 'var(--ok-bg)',
              color: notice.type === 'error' ? 'var(--danger)' : 'var(--brand)',
            }}
          >
            <span className="font-medium">{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="underline cursor-pointer text-xs"
              style={{ color: 'var(--brand)' }}
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Active Sheet View */}
        <div key={activeTab}>
          {activeTab === 'dashboard' && (
            <DashboardView
              model={model}
              beginningBankCash={workbook.rules.beginningBankCash}
              minCashThreshold={workbook.rules.minCashThreshold}
              scenarioArDelayWeeks={workbook.rules.scenarioArDelayWeeks}
              onChangeScenario={(wk) =>
                setWorkbook((prev) => ({
                  ...prev,
                  rules: { ...prev.rules, scenarioArDelayWeeks: wk },
                }))
              }
              onNavigateTab={navigateTab}
              onDrillDownWeek={handleDrillDownWeek}
            />
          )}

          {activeTab === 'engine' && (
            <WeeklyEngineView
              model={model}
              minCashThreshold={workbook.rules.minCashThreshold}
              selectedWeek={selectedDrillWeek}
              onSelectWeek={setSelectedDrillWeek}
              scenarioArDelayWeeks={workbook.rules.scenarioArDelayWeeks}
              onChangeScenario={(wk) =>
                setWorkbook((prev) => ({
                  ...prev,
                  rules: { ...prev.rules, scenarioArDelayWeeks: wk },
                }))
              }
              onNavigateTab={navigateTab}
            />
          )}

          {activeTab === 'qbo_ar' && (
            <QboArView
              rows={model.qboAr}
              onChangeRows={(qboAr) => setWorkbook((prev) => ({ ...prev, qboAr }))}
              onOpenCsvImport={(t) => setCsvModalTarget(t)}
            />
          )}

          {activeTab === 'qbo_ap' && (
            <QboApView
              rows={model.qboAp}
              onChangeRows={(qboAp) => setWorkbook((prev) => ({ ...prev, qboAp }))}
              onOpenCsvImport={(t) => setCsvModalTarget(t)}
            />
          )}

          {activeTab === 'sos_so' && (
            <SosSoView
              rows={model.sosSo}
              onChangeRows={(sosSo) => setWorkbook((prev) => ({ ...prev, sosSo }))}
              onOpenCsvImport={(t) => setCsvModalTarget(t)}
            />
          )}

          {activeTab === 'sos_po' && (
            <SosPoView
              rows={model.sosPo}
              onChangeRows={(sosPo) => setWorkbook((prev) => ({ ...prev, sosPo }))}
              onOpenCsvImport={(t) => setCsvModalTarget(t)}
            />
          )}

          {activeTab === 'rules' && (
            <MappingRulesView
              rules={workbook.rules}
              vendorTerms={workbook.vendorTerms}
              customerTerms={workbook.customerTerms}
              otherOpEx={workbook.otherOpEx}
              onChangeRules={(rules) => setWorkbook((prev) => ({ ...prev, rules }))}
              onChangeVendorTerms={(vendorTerms) =>
                setWorkbook((prev) => ({ ...prev, vendorTerms }))
              }
              onChangeCustomerTerms={(customerTerms) =>
                setWorkbook((prev) => ({ ...prev, customerTerms }))
              }
              onChangeOtherOpEx={(otherOpEx) =>
                setWorkbook((prev) => ({ ...prev, otherOpEx }))
              }
              onOpenCsvImport={(t) => setCsvModalTarget(t)}
            />
          )}

          {activeTab === 'checks' && (
            <ReconciliationView model={model} onNavigateTab={navigateTab} />
          )}
        </div>
      </main>

      {/* Footer Notice */}
      <footer
        className="mt-auto pt-5 pb-16 px-6 text-center text-xs border-t"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
      >
        All data in this tool is stored in your browser&apos;s localStorage. The page itself does not retain any user data.
      </footer>

      {/* Persistent Bottom Banner */}
      <aside className="bottom-banner" aria-label="Offline Excel template download">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-10 py-2.5 flex items-center justify-center text-center">
          <a
            href="https://www.theseusworkshop.com/l/16wcashflow?utm_source=github&utm_medium=GitHub%20README&utm_campaign=readme%20new%20launch&utm_content=rolling-16-week-cashflow"
            target="_blank"
            rel="noopener noreferrer"
            className="bottom-banner-link text-xs sm:text-[13px] font-medium"
          >
            📥 Download the Free Offline Excel 16-Week Rolling Cash Flow Forecast (.xlsx — Pay What You Want, $0+)
          </a>
        </div>
      </aside>

      {/* Modals */}
      {csvModalTarget && (
        <BulkCsvModal
          initialTarget={csvModalTarget}
          onClose={() => setCsvModalTarget(null)}
          onApplyImport={handleApplyCsvImport}
        />
      )}

      {showResetModal && (
        <ResetConfirmModal
          onCancel={() => setShowResetModal(false)}
          onConfirm={handleConfirmReset}
        />
      )}
    </div>
  );
}
