import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Recycle,
  CheckCircle,
  XCircle,
  ShieldCheck,
  Layers,
  ArrowRight
} from 'lucide-react';
import { INITIAL_RECOVERY_PROFILES, getOverallAggregates } from '../../data/recoveryProfiles';

export const AnalyticsDashboardView: React.FC = () => {
  const aggregates = getOverallAggregates(INITIAL_RECOVERY_PROFILES);

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="white-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-200">
        <div>
          <span className="text-[10px] font-mono font-bold text-sky-600 uppercase tracking-wider block">
            System Performance & Physical Conservation Telemetry
          </span>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Analytics & AI Detection Performance
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Multi-frame temporal acoustic verification metrics, false-positive dismissal rates, and resource recovery efficiencies.
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-bold">
          ● VERIFIED MULTI-FRAME INTEGRITY
        </span>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Acoustic Targets Detected</span>
          <div className="text-2xl font-black text-slate-900 mt-1">11 Targets</div>
          <span className="text-[10px] text-slate-500 mt-1">Raw side-scan sonar triggers</span>
        </div>

        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Confirmed Artificial Debris</span>
          <div className="text-2xl font-black text-rose-600 mt-1">7 Confirmed</div>
          <span className="text-[10px] text-emerald-600 font-bold mt-1">Multi-frame ping verified (94%)</span>
        </div>

        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Natural Objects Dismissed</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">4 Dismissed</div>
          <span className="text-[10px] text-slate-500 mt-1">Rocks, coral outcrops, sand ripples</span>
        </div>

        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Overall Material Yield</span>
          <div className="text-2xl font-black text-sky-600 mt-1">{aggregates.overallYieldPercent}%</div>
          <span className="text-[10px] text-sky-700 font-bold mt-1">Landfill Diversion: {aggregates.landfillDiversionPercent}%</span>
        </div>
      </div>

      {/* False Positive Rejection Section */}
      <div className="white-panel p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="text-xs font-bold text-slate-800 uppercase font-mono">
            Acoustic False-Positive Rejection Engine (Natural Feature Classifier)
          </span>
          <span className="text-[10px] font-mono text-emerald-700 font-bold">36.3% False-Alarm Mitigation</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-lg flex items-start gap-2.5">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-emerald-900 block font-bold mb-0.5">Target Confirmed: Monofilament Ghost Net</strong>
              <p className="text-emerald-800 text-[11px]">
                Acoustic shadow length (8.2m) matches irregular porous web matrix across 3 consecutive sweeps. Confidence: 94.2%. Dispatched to P1 recovery.
              </p>
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5">
            <XCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 block font-bold mb-0.5">Target Dismissed: Granitic Seabed Outcrop</strong>
              <p className="text-slate-600 text-[11px]">
                High uniform specular backscatter with hard triangular shadow geometry identified as natural rock outcrop. Prevented false diver deployment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
