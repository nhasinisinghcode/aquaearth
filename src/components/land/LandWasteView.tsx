import React from 'react';
import {
  Trash2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  MapPin,
  CheckCircle,
  Truck
} from 'lucide-react';
import { LAND_ZONES, DISPOSAL_ALERTS } from '../../data/landWasteData';
import { INITIAL_RECOVERY_PROFILES, getOverallAggregates } from '../../data/recoveryProfiles';

export const LandWasteView: React.FC = () => {
  const aggregates = getOverallAggregates(INITIAL_RECOVERY_PROFILES);

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="white-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-200">
        <div>
          <span className="text-[10px] font-mono font-bold text-sky-600 uppercase tracking-wider block">
            Terrestrial Waste Inflow Intelligence
          </span>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Land Waste Management & Disposal Monitoring
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Monitoring daily municipal generation, illegal dumping incidents, overflow prevention, and material diversion.
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-mono font-bold">
          ● TERRESTRIAL OPERATIONAL GRID
        </span>
      </div>

      {/* Aggregate Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Daily Generation Rate</span>
          <div className="text-2xl font-black text-slate-900 mt-1">1,240 kg</div>
          <span className="text-[10px] text-slate-500 mt-1">Across 5 monitored wards</span>
        </div>

        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Collected & Routed</span>
          <div className="text-2xl font-black text-sky-600 mt-1">1,016 kg</div>
          <span className="text-[10px] text-emerald-600 font-bold mt-1">81.9% Collection Efficiency</span>
        </div>

        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Uncollected / At Risk</span>
          <div className="text-2xl font-black text-rose-600 mt-1">224 kg</div>
          <span className="text-[10px] text-rose-700 font-bold mt-1">Drainage wash-off hazard</span>
        </div>

        <div className="white-panel p-3.5">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Landfill Diversion</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">{aggregates.landfillDiversionPercent}%</div>
          <span className="text-[10px] text-emerald-700 font-bold mt-1">{aggregates.totalUsableOutputKg} kg Usable Secondary Feedstock</span>
        </div>
      </div>

      {/* Disposal & Overflow Alerts Table */}
      <div className="white-panel p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="text-xs font-bold text-slate-800 uppercase font-mono">
            Active Illegal Disposal & Bin Overflow Alerts
          </span>
          <span className="text-[10px] font-mono text-rose-700 font-bold">{DISPOSAL_ALERTS.length} Triggered</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {DISPOSAL_ALERTS.map((alert) => (
            <div key={alert.id} className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/40 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-rose-700">{alert.id}</span>
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-rose-200 text-rose-900">
                    {alert.severity}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 mb-0.5">{alert.title}</h4>
                <p className="text-[11px] text-slate-500 font-mono mb-2">{alert.location}</p>
                <div className="text-[11px] text-slate-700 bg-white p-2 rounded border border-rose-100">
                  {alert.recommendedAction}
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono pt-2 border-t border-rose-100 text-slate-500">
                <span>{alert.detectedTime}</span>
                <span className="font-bold text-rose-700">Drain Risk: {alert.associatedDrainageRisk ? 'YES' : 'NO'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
