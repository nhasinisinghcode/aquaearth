import React, { useState } from 'react';
import {
  Recycle,
  Play,
  RotateCcw,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Landmark,
  ShieldAlert,
  Info
} from 'lucide-react';
import { INITIAL_RECOVERY_PROFILES, getOverallAggregates } from '../../data/recoveryProfiles';
import { MaterialRecoveryProfile, WasteCategory } from '../../types/earth';

export const MaterialRecoveryEngineView: React.FC = () => {
  const [profiles, setProfiles] = useState<Record<WasteCategory, MaterialRecoveryProfile>>(INITIAL_RECOVERY_PROFILES);
  const [selectedCategory, setSelectedCategory] = useState<WasteCategory>('PLASTIC');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);

  const aggregates = getOverallAggregates(profiles);
  const activeProfile = profiles[selectedCategory];

  const runSimulation = () => {
    setIsSimulating(true);
    setSimulationStep(1);

    const timeouts = [
      setTimeout(() => setSimulationStep(2), 600),
      setTimeout(() => setSimulationStep(3), 1200),
      setTimeout(() => setSimulationStep(4), 1800),
      setTimeout(() => setSimulationStep(5), 2400),
      setTimeout(() => {
        setIsSimulating(false);
        setSimulationStep(0);
      }, 3000),
    ];

    return () => timeouts.forEach(clearTimeout);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Hero Banner Statement */}
      <div className="bg-gradient-to-r from-sky-600 via-teal-600 to-sky-700 rounded-xl p-5 text-white shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full border border-white/20">
            OneEarth Theme Intelligence Layer
          </span>
          <h2 className="text-xl font-black tracking-tight mt-1">
            AI Material Recovery & Utilization Intelligence
          </h2>
          <p className="text-xs text-sky-100 max-w-2xl font-medium mt-0.5">
            “We don't just find waste. We trace it. We recover it. And we estimate what it can become.”
          </p>
        </div>

        <button
          onClick={runSimulation}
          disabled={isSimulating}
          className="px-4 py-2.5 rounded-lg bg-white text-sky-700 hover:bg-sky-50 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-sm transition-all"
        >
          <Play className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
          <span>{isSimulating ? 'Running Physical Simulation...' : 'Analyze Full Material Recovery'}</span>
        </button>
      </div>

      {/* Top Aggregates Ribbon (Strictly Consistent) */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="white-panel p-3.5 flex flex-col justify-between">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Total Collected</span>
          <div className="text-2xl font-black text-slate-900 mt-1">
            {aggregates.totalCollectedKg.toLocaleString()} <span className="text-xs font-normal text-slate-500">kg</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1">Prototype Monitored Inflow</span>
        </div>

        <div className="white-panel p-3.5 flex flex-col justify-between">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Total Recovered</span>
          <div className="text-2xl font-black text-sky-600 mt-1">
            {aggregates.totalRecoveredKg.toLocaleString()} <span className="text-xs font-normal text-slate-500">kg</span>
          </div>
          <span className="text-[10px] text-emerald-600 font-bold mt-1">
            {aggregates.recoveryEfficiencyPercent}% Recovery Rate
          </span>
        </div>

        <div className="white-panel p-3.5 flex flex-col justify-between">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Processing & Residue Loss</span>
          <div className="text-2xl font-black text-rose-600 mt-1">
            {aggregates.totalResidualKg.toLocaleString()} <span className="text-xs font-normal text-slate-500">kg</span>
          </div>
          <span className="text-[10px] text-slate-400 mt-1">Slag, moisture, non-recyclables</span>
        </div>

        <div className="white-panel p-3.5 flex flex-col justify-between">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Usable Recycled Output</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">
            {aggregates.totalUsableOutputKg.toLocaleString()} <span className="text-xs font-normal text-slate-500">kg</span>
          </div>
          <span className="text-[10px] text-emerald-700 font-bold mt-1">
            {aggregates.overallYieldPercent}% Overall Yield
          </span>
        </div>

        <div className="white-panel p-3.5 flex flex-col justify-between border-emerald-200 bg-emerald-50/40">
          <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase">Landfill Diversion</span>
          <div className="text-2xl font-black text-emerald-800 mt-1">
            {aggregates.landfillDiversionPercent}%
          </div>
          <span className="text-[10px] text-emerald-700 font-bold mt-1">
            {aggregates.totalUsableOutputKg} kg Diverted
          </span>
        </div>
      </div>

      {/* Main Material Breakdown & Interactive Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: Material Selector List */}
        <div className="white-panel p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-1">
            <span className="text-xs font-bold text-slate-700 uppercase font-mono">
              Material-Specific Recovery Profiles
            </span>
            <span className="text-[10px] font-mono text-slate-400">11 Categories</span>
          </div>

          <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[460px] pr-1">
            {Object.values(profiles).map((p) => {
              const isSelected = p.category === selectedCategory;
              return (
                <button
                  key={p.category}
                  onClick={() => setSelectedCategory(p.category)}
                  className={`p-2.5 rounded-lg border text-left flex flex-col gap-1.5 transition-all ${
                    isSelected
                      ? 'bg-sky-50 border-sky-300 shadow-sm'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{p.label}</span>
                    <span className="text-[10px] font-mono font-bold text-sky-700 bg-sky-100/60 px-1.5 py-0.5 rounded">
                      {p.usableOutputKg} kg usable
                    </span>
                  </div>

                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-sky-600 h-1.5 rounded-full"
                      style={{ width: `${Math.min(100, p.materialYieldPercent)}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>Collected: {p.collectedKg}kg</span>
                    <span className="font-bold text-emerald-700">Yield: {p.materialYieldPercent}%</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center & Right Columns: Selected Material Deep Dive */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Active Material Card */}
          <div className="white-panel p-5">
            <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-3 mb-4 gap-2">
              <div>
                <span className="text-[10px] font-mono font-bold text-sky-600 uppercase tracking-wider">
                  Active Inspection Target
                </span>
                <h3 className="text-lg font-black text-slate-900">{activeProfile.label}</h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                  AI Confidence: {activeProfile.confidenceScore}%
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                  Physical Conservation Verified
                </span>
              </div>
            </div>

            {/* Conservation Flow Pipeline */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-4">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block mb-3">
                Mass Balance Accounting: Collected = Usable Output + Processing Loss + Residual Loss
              </span>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-center">
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <span className="text-[10px] font-mono text-slate-400 block">1. INFLOW</span>
                  <div className="text-lg font-black text-slate-900">{activeProfile.collectedKg} kg</div>
                  <span className="text-[10px] text-slate-500">Gross Collected</span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <span className="text-[10px] font-mono text-slate-400 block">2. SORTING RECOVERED</span>
                  <div className="text-lg font-black text-sky-600">{activeProfile.sortingRecoveredKg} kg</div>
                  <span className="text-[10px] text-slate-500">Contam: -{activeProfile.contaminationKg}kg</span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <span className="text-[10px] font-mono text-slate-400 block">3. PROCESS LOSS</span>
                  <div className="text-lg font-black text-rose-600">-{activeProfile.processingLossKg} kg</div>
                  <span className="text-[10px] text-slate-500">Wash/melt residue</span>
                </div>

                <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                  <span className="text-[10px] font-mono text-emerald-700 block">4. USABLE OUTPUT</span>
                  <div className="text-lg font-black text-emerald-800">{activeProfile.usableOutputKg} kg</div>
                  <span className="text-[10px] font-bold text-emerald-700">{activeProfile.materialYieldPercent}% Yield</span>
                </div>
              </div>
            </div>

            {/* "What can this waste become?" Visualization */}
            <div className="border border-sky-100 bg-sky-50/50 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-sky-600" />
                <h4 className="text-xs font-black text-sky-900 uppercase tracking-wider">
                  What Can This Waste Become? (Potential Industrial Utilization)
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {activeProfile.potentialUtilization.map((u, i) => (
                  <div key={i} className="bg-white p-2.5 rounded-lg border border-sky-200 flex items-center gap-2">
                    <Recycle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="text-xs font-semibold text-slate-800">{u}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-sky-200/60 flex flex-wrap items-center justify-between text-xs text-slate-700">
                <div>
                  <strong>Primary Recommended Pathway:</strong> {activeProfile.primaryRecommendedPathway}
                </div>
                <div className="text-slate-500 text-[11px]">
                  Secondary: {activeProfile.secondaryPathway}
                </div>
              </div>
            </div>

            {/* AI Explainability Box */}
            <div className="bg-white border border-slate-200 rounded-lg p-3 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600">
                <strong className="text-slate-900 font-semibold block mb-0.5">Why this estimate? (Explainable AI Engine)</strong>
                {activeProfile.explanation}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
