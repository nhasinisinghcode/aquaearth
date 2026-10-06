import React, { useState } from 'react';
import {
  Waves,
  MapPin,
  ArrowRight,
  ShieldAlert,
  Droplets,
  Activity,
  AlertTriangle,
  Info
} from 'lucide-react';
import { POLLUTION_PATHWAY_NODES } from '../../data/landWasteData';

export const WaterMonitoringView: React.FC = () => {
  const [selectedNodeIndex, setSelectedNodeIndex] = useState<number>(0);
  const activeNode = POLLUTION_PATHWAY_NODES[selectedNodeIndex];

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="white-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-200">
        <div>
          <span className="text-[10px] font-mono font-bold text-teal-600 uppercase tracking-wider block">
            Hydrological Estuary & Runoff Interception
          </span>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Water Monitoring & Land-to-Water Pollution Pathway
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Bridging terrestrial municipal overflow with coastal waters to trace how mismanaged land litter migrates into ocean habitats.
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-mono font-bold">
          ● HYDROLOGIC SENSOR NETWORK
        </span>
      </div>

      {/* Main Grid: Interactive Step-by-Step Pathway + Live Sensor Readouts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: Visual 5-Stage Stepper */}
        <div className="white-panel p-4 flex flex-col gap-2">
          <span className="text-xs font-bold text-slate-800 uppercase font-mono border-b border-slate-100 pb-2">
            Sequential Pollution Pathway
          </span>

          <div className="flex flex-col gap-2">
            {POLLUTION_PATHWAY_NODES.map((node, i) => {
              const isSelected = i === selectedNodeIndex;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNodeIndex(i)}
                  className={`p-3 rounded-lg border text-left flex items-start gap-3 transition-all ${
                    isSelected
                      ? 'border-teal-500 bg-teal-50/70 shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      isSelected ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {i + 1}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{node.title}</span>
                      <span className="text-[9px] font-mono font-bold text-teal-700 uppercase">
                        {node.stage.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{node.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center & Right Columns: Active Node Inspector & Water Health Telemetry */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          {/* Active Node Detail Card */}
          <div className="white-panel p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-teal-600 uppercase">
                  Stage {selectedNodeIndex + 1} of 5 Active Transit Node
                </span>
                <h3 className="text-lg font-black text-slate-900">{activeNode.title}</h3>
              </div>

              <span className="px-2 py-0.5 rounded font-mono text-xs bg-slate-100 text-slate-700">
                Lat: {activeNode.lat.toFixed(4)}°N, Lon: {activeNode.lon.toFixed(4)}°E
              </span>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed font-sans">{activeNode.description}</p>

            <div className="bg-teal-50/60 border border-teal-200 rounded-lg p-3 text-xs text-teal-900 flex items-center justify-between font-mono">
              <span>Hydrologic Flux Rate:</span>
              <strong className="text-teal-800">{activeNode.flowRateOrRisk}</strong>
            </div>

            {/* Environmental Sensor Readouts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">TURBIDITY</span>
                <strong className="text-slate-900 text-sm">18.4 NTU</strong>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">DISSOLVED OXYGEN</span>
                <strong className="text-emerald-700 text-sm">6.8 mg/L</strong>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">CURRENT SPEED</span>
                <strong className="text-slate-900 text-sm">1.8 Knots</strong>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">WATER TEMP</span>
                <strong className="text-slate-900 text-sm">26.8°C</strong>
              </div>
            </div>

            {/* Downstream Directives */}
            <div className="bg-slate-50 rounded-lg p-3 border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
              <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block mb-0.5">Hydrologic Connection to AUV Survey:</strong>
                If debris in this stage bypasses the storm barrier, heavy polyamides submerge into Salsette coastal waters, transitioning into the AquaSentinel underwater side-scan sonar detection envelope.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
