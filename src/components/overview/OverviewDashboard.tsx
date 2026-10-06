import React from 'react';
import {
  Trash2,
  Truck,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  MapPin,
  ShieldAlert,
  Waves,
  Sparkles
} from 'lucide-react';
import { LAND_ZONES, DISPOSAL_ALERTS, POLLUTION_PATHWAY_NODES } from '../../data/landWasteData';
import { INITIAL_RECOVERY_PROFILES, getOverallAggregates } from '../../data/recoveryProfiles';
import { EnvironmentalGisMap } from '../gis/EnvironmentalGisMap';
import { EarthModule } from '../../types/earth';

interface OverviewDashboardProps {
  onNavigateModule: (mod: EarthModule) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ onNavigateModule }) => {
  const aggregates = getOverallAggregates(INITIAL_RECOVERY_PROFILES);

  return (
    <div className="flex flex-col gap-4">
      {/* 1. Hero Statement Banner */}
      <div className="bg-gradient-to-r from-sky-600 via-blue-600 to-teal-600 rounded-xl p-5 text-white shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono font-bold bg-white/20 px-2.5 py-0.5 rounded-full border border-white/20 uppercase tracking-wider">
              OneEarth International Hackathon 2026
            </span>
            <span className="text-[10px] font-mono bg-emerald-400/20 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-400/30">
              ● PROTOTYPE OPERATIONAL
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-black tracking-tight">
            From Land to Water — Intelligent Waste Management Across the Entire Pollution Pathway
          </h2>
          <p className="text-xs text-sky-100 max-w-3xl font-medium mt-1">
            Detect. Classify. Predict. Recover. Restore. Connecting terrestrial municipal intelligence with aquatic marine monitoring to prevent discarded land waste from becoming perpetual ocean hazards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateModule('LAND_WASTE')}
            className="px-3.5 py-2 rounded-lg bg-white text-sky-700 hover:bg-sky-50 font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
          >
            Explore Land Waste
          </button>
          <button
            onClick={() => onNavigateModule('UNDERWATER_MISSION')}
            className="px-3.5 py-2 rounded-lg bg-sky-700/80 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all"
          >
            AUV Sonar Mission
          </button>
        </div>
      </div>

      {/* 2. Top Metric Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="white-panel p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-mono font-bold uppercase">Total Waste Monitored</span>
            <Trash2 className="w-3.5 h-3.5 text-sky-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-1">
            {aggregates.totalCollectedKg.toLocaleString()} <span className="text-xs font-normal text-slate-500">kg</span>
          </div>
          <span className="text-[10px] text-emerald-600 font-bold mt-1">● Active Land Inflow</span>
        </div>

        <div className="white-panel p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-mono font-bold uppercase">Landfill Diversion Rate</span>
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600 mt-1">
            {aggregates.landfillDiversionPercent}%
          </div>
          <span className="text-[10px] text-slate-500 mt-1">{aggregates.totalUsableOutputKg} kg Usable Output</span>
        </div>

        <div className="white-panel p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-mono font-bold uppercase">Terrestrial Hotspots</span>
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600 mt-1">
            {LAND_ZONES.filter(z => z.priority === 'CRITICAL' || z.priority === 'HIGH').length} Zones
          </div>
          <span className="text-[10px] text-slate-500 mt-1">High/Critical Inflow Overflow</span>
        </div>

        <div className="white-panel p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[10px] font-mono font-bold uppercase">Marine Debris Confirmed</span>
            <Waves className="w-3.5 h-3.5 text-cyan-600" />
          </div>
          <div className="text-2xl font-black text-sky-600 mt-1">
            7 Targets
          </div>
          <span className="text-[10px] text-slate-500 mt-1">Side-Scan Sonar Multi-Frame Verified</span>
        </div>
      </div>

      {/* 3. Hero Layout: Centerpiece GIS Map + AI Insights & Pathway Column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left & Center: GIS Map Centerpiece */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <EnvironmentalGisMap
            onSelectZone={(zid) => onNavigateModule('COLLECTION')}
            onSelectAlert={(aid) => onNavigateModule('LAND_WASTE')}
          />
        </div>

        {/* Right Column: AI Insights, Alerts & Pollution Pathway */}
        <div className="flex flex-col gap-3">
          {/* AI Insights & Real-Time Alerts */}
          <div className="white-panel p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-800 uppercase font-mono flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>AI Insights & Alerts</span>
              </span>
              <span className="text-[10px] font-mono bg-rose-50 text-rose-700 px-2 py-0.5 rounded-full border border-rose-200 font-bold">
                {DISPOSAL_ALERTS.length} Active
              </span>
            </div>

            <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
              {DISPOSAL_ALERTS.map((alert) => (
                <div key={alert.id} className="p-2.5 rounded-lg border border-rose-100 bg-rose-50/40 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-rose-700">{alert.id} • {alert.severity}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{alert.detectedTime}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900">{alert.title}</h4>
                  <p className="text-[11px] text-slate-600 font-sans">{alert.recommendedAction}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigateModule('CLEANUP_PLANNER')}
              className="w-full py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors"
            >
              Open Unified Cleanup Planner
            </button>
          </div>

          {/* Connected Pollution Pathway Card */}
          <div className="white-panel p-4 flex flex-col gap-2.5 bg-gradient-to-br from-white to-sky-50/50">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-800 uppercase font-mono flex items-center gap-1.5">
                <Waves className="w-3.5 h-3.5 text-teal-600" />
                <span>Land-to-Water Pathway</span>
              </span>
              <span className="text-[10px] font-mono text-teal-700 font-bold">5 Stages</span>
            </div>

            <p className="text-[11px] text-slate-600">
              Traces how uncollected urban plastic in Sector 12 moves into storm conduits, through the river trunk, and settles onto the benthic reef.
            </p>

            <div className="flex flex-col gap-1.5 font-mono text-[11px]">
              {POLLUTION_PATHWAY_NODES.map((node, i) => (
                <div key={node.id} className="flex items-center gap-2 p-1.5 bg-white border border-slate-200 rounded-md">
                  <span className="w-4 h-4 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center text-[10px] font-bold">
                    {i + 1}
                  </span>
                  <span className="text-slate-800 font-semibold truncate flex-1">{node.title}</span>
                  <span className="text-[9px] text-slate-400 uppercase">{node.stage.split('_')[0]}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigateModule('WATER_MONITORING')}
              className="w-full py-1.5 rounded-lg border border-teal-300 bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold text-xs uppercase flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Inspect Water Monitoring</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
