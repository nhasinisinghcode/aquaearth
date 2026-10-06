import React, { useState } from 'react';
import {
  Truck,
  MapPin,
  Clock,
  Compass,
  AlertTriangle,
  RotateCw,
  CheckCircle,
  Navigation,
  ArrowRight
} from 'lucide-react';
import { LAND_ZONES, COLLECTION_VEHICLES } from '../../data/landWasteData';
import { LandZone, CollectionVehicle } from '../../types/earth';

export const CollectionManagementView: React.FC = () => {
  const [zones, setZones] = useState<LandZone[]>(LAND_ZONES);
  const [vehicles, setVehicles] = useState<CollectionVehicle[]>(COLLECTION_VEHICLES);
  const [selectedZone, setSelectedZone] = useState<LandZone>(LAND_ZONES[0]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [routeGenerated, setRouteGenerated] = useState(false);

  const handleRunOptimizer = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      setIsOptimizing(false);
      setRouteGenerated(true);
    }, 800);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="white-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-200">
        <div>
          <span className="text-[10px] font-mono font-bold text-sky-600 uppercase tracking-wider block">
            Smart Municipal Logistics & Fleet Intelligence
          </span>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Collection Intelligence & Route Optimization
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Ultrasonic IoT bin telemetry, fill prediction, and vehicle route scheduling minimizing fuel use and overflow.
          </p>
        </div>

        <button
          onClick={handleRunOptimizer}
          disabled={isOptimizing}
          className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase flex items-center gap-2 shadow-sm transition-all"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isOptimizing ? 'animate-spin' : ''}`} />
          <span>{isOptimizing ? 'Computing Shortest Fuel Path...' : 'Optimize Collection Routes'}</span>
        </button>
      </div>

      {/* Main Grid: Zones List + Zone Detail + Vehicle Fleet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: Waste Collection Zones */}
        <div className="white-panel p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-slate-800 uppercase font-mono">
              Municipal Waste Zones
            </span>
            <span className="text-[10px] font-mono text-slate-400">{zones.length} Active Wards</span>
          </div>

          <div className="flex flex-col gap-2">
            {zones.map((zone) => {
              const isSelected = selectedZone.id === zone.id;
              const isCrit = zone.priority === 'CRITICAL';
              return (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  className={`p-3 rounded-lg border text-left flex flex-col gap-1.5 transition-all ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50/70 shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{zone.name}</span>
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        isCrit ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {zone.priority}
                    </span>
                  </div>

                  {/* Fill progress */}
                  <div className="flex items-center justify-between text-[11px] font-mono mt-1">
                    <span className="text-slate-500">Current: {zone.currentFillPercent}%</span>
                    <span className="font-bold text-rose-600">5h Pred: {zone.predictedFillIn5h}%</span>
                  </div>

                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full ${
                        zone.currentFillPercent > 80 ? 'bg-rose-500' : 'bg-sky-500'
                      }`}
                      style={{ width: `${zone.currentFillPercent}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center: Selected Zone Deep Dive */}
        <div className="white-panel p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
              <span className="text-[10px] font-mono font-bold text-sky-600 uppercase">
                Zone Telemetry Inspector
              </span>
              <span className="text-[10px] font-mono bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded font-bold">
                {selectedZone.code}
              </span>
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-1">{selectedZone.name}</h3>
            <p className="text-xs text-slate-500 mb-3">{selectedZone.district}</p>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-4">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">ESTIMATED VOLUME</span>
                <strong className="text-slate-900 text-sm">{selectedZone.estimatedVolumeKg} kg</strong>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">PRIMARY STREAM</span>
                <strong className="text-sky-700 text-sm">{selectedZone.wasteTypePrimary}</strong>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">LAST COLLECTION</span>
                <strong className="text-slate-800">{selectedZone.lastCollectionTime}</strong>
              </div>

              <div className="bg-rose-50 p-2.5 rounded-lg border border-rose-200">
                <span className="text-rose-700 block text-[10px] font-bold">RECOMMENDED WINDOW</span>
                <strong className="text-rose-900">{selectedZone.recommendedCollectionTime}</strong>
              </div>
            </div>

            {selectedZone.connectedDrainagePathway && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-900 mb-3">
                <div className="flex items-center gap-1.5 font-bold mb-0.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Drainage Pathway Overflow Risk:</span>
                </div>
                <p className="text-[11px] text-amber-800">{selectedZone.connectedDrainagePathway}</p>
              </div>
            )}
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
            <span>Status: <strong className="text-slate-900">{selectedZone.status}</strong></span>
            <button className="px-3 py-1 bg-sky-600 text-white rounded font-bold text-[11px] hover:bg-sky-700">
              Dispatch Rapid Hauler
            </button>
          </div>
        </div>

        {/* Right Column: Fleet Dispatch & Optimized Route */}
        <div className="white-panel p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-slate-800 uppercase font-mono">
              Vehicle Fleet & Dynamic Routing
            </span>
            <span className="text-[10px] font-mono text-emerald-700 font-bold">● 3 Fleets Active</span>
          </div>

          <div className="flex flex-col gap-2">
            {vehicles.map((v) => (
              <div key={v.id} className="p-3 rounded-lg border border-slate-200 bg-white flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-sky-600" />
                    <span className="text-xs font-bold text-slate-900">{v.callsign}</span>
                  </div>
                  <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-bold">
                    {v.status}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>Load: {v.currentLoadKg} / {v.capacityKg} kg</span>
                  <span>Battery: {v.batteryOrFuelPercent}%</span>
                </div>

                <div className="text-[10px] text-slate-500 font-mono truncate">
                  Route: {v.assignedRoute.join(' → ')}
                </div>
              </div>
            ))}
          </div>

          {routeGenerated && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex flex-col gap-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>AI Route Plan Ready: Atlas 04</span>
              </div>
              <p className="text-[11px] text-emerald-700">
                Depot → Sector 12 (Critical) → Sector 15 → Materials Recovery Facility #2. Estimated fuel savings: 18.4%.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
