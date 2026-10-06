import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  Calendar,
  TrendingUp,
  BarChart2,
  PieChart,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { HISTORICAL_MONTHLY_RECORDS, getMonthRecord } from '../../data/reportHistoricalData';
import { generatePdfReport } from '../../services/exportPdfService';
import { generateExcelReport } from '../../services/exportExcelService';
import { MonthlyRecord, WasteCategory } from '../../types/earth';
import { INITIAL_RECOVERY_PROFILES } from '../../data/recoveryProfiles';

export const ReportsCenterView: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState<string>('October 2026');
  const [compareMonth, setCompareMonth] = useState<string>('September 2026');
  const [selectedCategory, setSelectedCategory] = useState<WasteCategory>('PLASTIC');

  const currentRecord = getMonthRecord(selectedMonth);
  const previousRecord = getMonthRecord(compareMonth);

  const handleDownloadPdf = () => {
    generatePdfReport(currentRecord, previousRecord);
  };

  const handleDownloadExcel = () => {
    generateExcelReport(currentRecord, previousRecord, HISTORICAL_MONTHLY_RECORDS);
  };

  const runReportDemo = () => {
    setSelectedMonth('October 2026');
    setCompareMonth('September 2026');
    setSelectedCategory('PLASTIC');
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Top Header & Controls */}
      <div className="white-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-200">
        <div>
          <span className="text-[10px] font-mono font-bold text-sky-600 uppercase tracking-wider block">
            Environmental Intelligence Audit & Verification Center
          </span>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Reports & Environmental Intelligence
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Dynamic monthly comparisons, multi-sheet Excel workbooks, and certified PDF downloads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={runReportDemo}
            className="px-3 py-1.5 rounded-lg border border-sky-300 bg-sky-50 text-sky-700 hover:bg-sky-100 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>Run Report Demo</span>
          </button>

          <button
            onClick={handleDownloadPdf}
            className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Generate PDF Report</span>
          </button>

          <button
            onClick={handleDownloadExcel}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Export Excel (.xlsx)</span>
          </button>
        </div>
      </div>

      {/* Month Filter Selector Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 font-medium text-slate-700">
            <Calendar className="w-3.5 h-3.5 text-sky-600" />
            <span>Reporting Month:</span>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1 font-bold text-slate-900 focus:outline-none"
            >
              {HISTORICAL_MONTHLY_RECORDS.map((r) => (
                <option key={r.month} value={r.month}>{r.month}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 font-medium text-slate-700">
            <span>Compare With:</span>
            <select
              value={compareMonth}
              onChange={(e) => setCompareMonth(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded px-2.5 py-1 font-bold text-slate-900 focus:outline-none"
            >
              {HISTORICAL_MONTHLY_RECORDS.map((r) => (
                <option key={r.month} value={r.month}>{r.month}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="text-[11px] font-mono text-slate-400">
          Showing verified prototype conservation datasets
        </div>
      </div>

      {/* Executive KPI Comparison Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Total Waste Monitored</span>
          <div className="text-xl font-black text-slate-900 mt-1">
            {currentRecord.totalMonitoredKg} kg
          </div>
          <div className="text-[11px] font-mono text-slate-500 mt-1 flex items-center justify-between">
            <span>{previousRecord.shortMonth}: {previousRecord.totalMonitoredKg}kg</span>
            <span className="font-bold text-sky-600">
              +{(((currentRecord.totalMonitoredKg - previousRecord.totalMonitoredKg) / previousRecord.totalMonitoredKg) * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Material Recovered</span>
          <div className="text-xl font-black text-sky-600 mt-1">
            {currentRecord.totalRecoveredKg} kg
          </div>
          <div className="text-[11px] font-mono text-slate-500 mt-1 flex items-center justify-between">
            <span>{previousRecord.shortMonth}: {previousRecord.totalRecoveredKg}kg</span>
            <span className="font-bold text-emerald-600">
              +{(((currentRecord.totalRecoveredKg - previousRecord.totalRecoveredKg) / previousRecord.totalRecoveredKg) * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Usable Recycled Output</span>
          <div className="text-xl font-black text-emerald-600 mt-1">
            {currentRecord.totalUsableOutputKg} kg
          </div>
          <div className="text-[11px] font-mono text-slate-500 mt-1 flex items-center justify-between">
            <span>{previousRecord.shortMonth}: {previousRecord.totalUsableOutputKg}kg</span>
            <span className="font-bold text-emerald-600">
              +{(((currentRecord.totalUsableOutputKg - previousRecord.totalUsableOutputKg) / previousRecord.totalUsableOutputKg) * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Landfill Diversion Rate</span>
          <div className="text-xl font-black text-emerald-700 mt-1">
            {currentRecord.landfillDiversionPercent}%
          </div>
          <div className="text-[11px] font-mono text-slate-500 mt-1 flex items-center justify-between">
            <span>{previousRecord.shortMonth}: {previousRecord.landfillDiversionPercent}%</span>
            <span className="font-bold text-emerald-600">Stable</span>
          </div>
        </div>
      </div>

      {/* Monthly Trend Visualizer & Category Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Trend Bar Chart */}
        <div className="white-panel p-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
            <span className="text-xs font-bold text-slate-800 uppercase font-mono">
              10-Month Historical Trend (Jan - Oct 2026)
            </span>
            <span className="text-[10px] font-mono text-slate-400">Total Monitored vs Recovered</span>
          </div>

          <div className="h-48 flex items-end justify-between gap-1.5 pt-4 px-2">
            {HISTORICAL_MONTHLY_RECORDS.map((rec) => {
              const maxVal = 1300;
              const heightTotal = (rec.totalMonitoredKg / maxVal) * 100;
              const heightRecovered = (rec.totalRecoveredKg / maxVal) * 100;
              const isSelected = rec.month === selectedMonth;

              return (
                <div key={rec.month} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex items-end justify-center gap-0.5 h-36">
                    <div
                      style={{ height: `${heightTotal}%` }}
                      className={`w-2.5 rounded-t transition-all ${isSelected ? 'bg-sky-600' : 'bg-slate-300'}`}
                      title={`${rec.shortMonth}: ${rec.totalMonitoredKg} kg`}
                    />
                    <div
                      style={{ height: `${heightRecovered}%` }}
                      className={`w-2.5 rounded-t transition-all ${isSelected ? 'bg-emerald-500' : 'bg-emerald-300'}`}
                      title={`${rec.shortMonth} Recovered: ${rec.totalRecoveredKg} kg`}
                    />
                  </div>
                  <span className={`text-[10px] font-mono ${isSelected ? 'font-bold text-sky-700' : 'text-slate-400'}`}>
                    {rec.shortMonth}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-4 text-[11px] font-mono text-slate-600 pt-2 border-t border-slate-100">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-sky-600" />
              <span>Total Monitored</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500" />
              <span>Recovered Usable Output</span>
            </span>
          </div>
        </div>

        {/* Category Breakdown for Selected Month */}
        <div className="white-panel p-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
            <span className="text-xs font-bold text-slate-800 uppercase font-mono">
              Material Stream Composition ({currentRecord.shortMonth})
            </span>
            <span className="text-[10px] font-mono text-slate-400">{currentRecord.totalMonitoredKg} kg Total</span>
          </div>

          <div className="flex flex-col gap-2 overflow-y-auto max-h-48 pr-1">
            {Object.entries(currentRecord.categoryBreakdown).map(([cat, kg]) => {
              const pct = ((kg / currentRecord.totalMonitoredKg) * 100).toFixed(1);
              return (
                <div key={cat} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">{cat}</span>
                    <span className="font-mono text-slate-600">{kg} kg ({pct}%)</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-sky-600 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Automated AI Report Insights */}
      <div className="white-panel p-4 bg-gradient-to-r from-sky-50 to-teal-50 border-sky-200">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-sky-600" />
          <h3 className="text-xs font-bold text-sky-900 uppercase font-mono tracking-wider">
            Automated Intelligence Audit Observations
          </h3>
        </div>

        <ul className="text-xs text-slate-700 space-y-1.5 font-medium list-disc list-inside">
          <li>
            <strong>Polymer Dominance:</strong> Plastics represent {currentRecord.categoryBreakdown.PLASTIC} kg ({((currentRecord.categoryBreakdown.PLASTIC / currentRecord.totalMonitoredKg) * 100).toFixed(1)}%) of monitored inflow during {currentRecord.shortMonth}.
          </li>
          <li>
            <strong>Marine Debris Correlation:</strong> Side-scan sonar surveys recorded {currentRecord.marineDetectionsCount} benthic anomalies with {currentRecord.surveyCoveragePercent}% cumulative hydrographic coverage.
          </li>
          <li>
            <strong>Landfill Diversion:</strong> Direct resource recovery redirected {currentRecord.totalUsableOutputKg} kg away from municipal dumps, maintaining a {currentRecord.landfillDiversionPercent}% diversion efficiency.
          </li>
        </ul>
      </div>
    </div>
  );
};
