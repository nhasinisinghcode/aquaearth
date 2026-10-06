import React, { useState } from 'react';
import {
  Layers,
  MapPin,
  Crosshair,
  Truck,
  AlertTriangle,
  Waves,
  Eye,
  EyeOff,
  Navigation,
  Compass
} from 'lucide-react';
import { LAND_ZONES, COLLECTION_VEHICLES, DISPOSAL_ALERTS, POLLUTION_PATHWAY_NODES } from '../../data/landWasteData';
import { requestUserLocation, UserLocationState } from '../../services/locationService';

interface EnvironmentalGisMapProps {
  onSelectZone?: (zoneId: string) => void;
  onSelectAlert?: (alertId: string) => void;
  highlightPathway?: boolean;
}

export const EnvironmentalGisMap: React.FC<EnvironmentalGisMapProps> = ({
  onSelectZone,
  onSelectAlert,
  highlightPathway = true
}) => {
  // Layer Toggles
  const [showLandWaste, setShowLandWaste] = useState(true);
  const [showCollection, setShowCollection] = useState(true);
  const [showRecycling, setShowRecycling] = useState(true);
  const [showWaterPathway, setShowWaterPathway] = useState(true);
  const [showMarineWaste, setShowMarineWaste] = useState(true);
  const [showAuvSurvey, setShowAuvSurvey] = useState(true);
  const [showPredictedHotspots, setShowPredictedHotspots] = useState(true);

  // Selected item modal/popover
  const [selectedEntity, setSelectedEntity] = useState<any>(null);

  // User Geolocation State
  const [locState, setLocState] = useState<UserLocationState>({
    enabled: false,
    latitude: null,
    longitude: null,
    accuracy: null,
    error: null,
    isRequesting: false
  });

  const handleToggleLocation = () => {
    if (locState.enabled) {
      setLocState({
        enabled: false,
        latitude: null,
        longitude: null,
        accuracy: null,
        error: null,
        isRequesting: false
      });
      return;
    }

    setLocState(prev => ({ ...prev, isRequesting: true, error: null }));
    requestUserLocation(
      (pos) => {
        setLocState({
          enabled: true,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: Math.round(pos.coords.accuracy),
          error: null,
          isRequesting: false
        });
      },
      (err) => {
        setLocState({
          enabled: false,
          latitude: null,
          longitude: null,
          accuracy: null,
          error: 'Location permission denied or unavailable. Fallback to survey grid.',
          isRequesting: false
        });
      }
    );
  };

  // Geographic Projection boundaries (Mumbai Coastal & Estuary Basin: 18.910 - 18.990 N, 72.795 - 72.855 E)
  const minLat = 18.910;
  const maxLat = 18.990;
  const minLon = 72.795;
  const maxLon = 72.855;

  const toSvgX = (lon: number) => 50 + ((lon - minLon) / (maxLon - minLon)) * 820;
  const toSvgY = (lat: number) => 520 - ((lat - minLat) / (maxLat - minLat)) * 470;

  // Pollution pathway SVG path
  const pathwaySvgD = POLLUTION_PATHWAY_NODES.map((node, i) =>
    `${i === 0 ? 'M' : 'L'} ${toSvgX(node.lon)} ${toSvgY(node.lat)}`
  ).join(' ');

  return (
    <div className="white-panel relative w-full h-[620px] overflow-hidden flex flex-col shadow-sm border border-slate-200">
      {/* Top GIS Toolbar */}
      <div className="white-panel-header flex flex-wrap items-center justify-between gap-2 bg-slate-50 border-b border-slate-200 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-sky-600" />
          <span className="font-bold text-slate-800 text-xs tracking-wider uppercase">
            Unified Environmental GIS Cartography
          </span>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            ● GIS ENGINE ACTIVE
          </span>
        </div>

        {/* Browser Geolocation Button */}
        <div className="flex items-center gap-2">
          {locState.error && (
            <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              {locState.error}
            </span>
          )}

          <button
            onClick={handleToggleLocation}
            disabled={locState.isRequesting}
            className={`px-3 py-1 text-xs font-semibold rounded-lg border flex items-center gap-1.5 transition-all ${
              locState.enabled
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
            }`}
          >
            <Navigation className={`w-3.5 h-3.5 ${locState.enabled ? 'text-white' : 'text-sky-600'}`} />
            <span>{locState.isRequesting ? 'Requesting...' : locState.enabled ? 'Location Active' : 'Use My Location'}</span>
            {locState.enabled && locState.accuracy && (
              <span className="text-[10px] opacity-80">(±{locState.accuracy}m)</span>
            )}
          </button>
        </div>
      </div>

      {/* Layer Controls Bar */}
      <div className="bg-white/95 backdrop-blur-sm border-b border-slate-200 px-3 py-2 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-700 z-10">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">Layers:</span>

        <button
          onClick={() => setShowLandWaste(!showLandWaste)}
          className={`px-2.5 py-1 rounded-md text-[11px] border flex items-center gap-1 transition-colors ${
            showLandWaste ? 'bg-sky-50 text-sky-800 border-sky-300 font-bold' : 'bg-slate-50 text-slate-400 border-slate-200'
          }`}
        >
          {showLandWaste ? <Eye className="w-3 h-3 text-sky-600" /> : <EyeOff className="w-3 h-3" />}
          <span>Land Waste</span>
        </button>

        <button
          onClick={() => setShowCollection(!showCollection)}
          className={`px-2.5 py-1 rounded-md text-[11px] border flex items-center gap-1 transition-colors ${
            showCollection ? 'bg-amber-50 text-amber-900 border-amber-300 font-bold' : 'bg-slate-50 text-slate-400 border-slate-200'
          }`}
        >
          {showCollection ? <Eye className="w-3 h-3 text-amber-600" /> : <EyeOff className="w-3 h-3" />}
          <span>Collection Fleets</span>
        </button>

        <button
          onClick={() => setShowWaterPathway(!showWaterPathway)}
          className={`px-2.5 py-1 rounded-md text-[11px] border flex items-center gap-1 transition-colors ${
            showWaterPathway ? 'bg-teal-50 text-teal-900 border-teal-300 font-bold' : 'bg-slate-50 text-slate-400 border-slate-200'
          }`}
        >
          {showWaterPathway ? <Eye className="w-3 h-3 text-teal-600" /> : <EyeOff className="w-3 h-3" />}
          <span>Water Pathway</span>
        </button>

        <button
          onClick={() => setShowMarineWaste(!showMarineWaste)}
          className={`px-2.5 py-1 rounded-md text-[11px] border flex items-center gap-1 transition-colors ${
            showMarineWaste ? 'bg-rose-50 text-rose-900 border-rose-300 font-bold' : 'bg-slate-50 text-slate-400 border-slate-200'
          }`}
        >
          {showMarineWaste ? <Eye className="w-3 h-3 text-rose-600" /> : <EyeOff className="w-3 h-3" />}
          <span>Marine Debris</span>
        </button>

        <button
          onClick={() => setShowAuvSurvey(!showAuvSurvey)}
          className={`px-2.5 py-1 rounded-md text-[11px] border flex items-center gap-1 transition-colors ${
            showAuvSurvey ? 'bg-cyan-50 text-cyan-900 border-cyan-300 font-bold' : 'bg-slate-50 text-slate-400 border-slate-200'
          }`}
        >
          {showAuvSurvey ? <Eye className="w-3 h-3 text-cyan-600" /> : <EyeOff className="w-3 h-3" />}
          <span>AUV Survey Swath</span>
        </button>

        <button
          onClick={() => setShowPredictedHotspots(!showPredictedHotspots)}
          className={`px-2.5 py-1 rounded-md text-[11px] border flex items-center gap-1 transition-colors ${
            showPredictedHotspots ? 'bg-purple-50 text-purple-900 border-purple-300 font-bold' : 'bg-slate-50 text-slate-400 border-slate-200'
          }`}
        >
          {showPredictedHotspots ? <Eye className="w-3 h-3 text-purple-600" /> : <EyeOff className="w-3 h-3" />}
          <span>Predicted Hotspots</span>
        </button>
      </div>

      {/* SVG GIS Canvas */}
      <div className="flex-1 relative bg-gradient-to-br from-sky-50 via-slate-50 to-blue-50 overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 920 560">
          <defs>
            <linearGradient id="coastalGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#bae6fd" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.4" />
            </linearGradient>

            <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
            </pattern>
          </defs>

          {/* Background Cartographic Grid */}
          <rect width="920" height="560" fill="url(#gridPattern)" />

          {/* Coastline / Land Division */}
          {/* Western Bay (Water) & Eastern Urban Area (Land) */}
          <path
            d="M 0,0 L 460,0 Q 420,160 380,260 T 360,420 Q 320,500 280,560 L 0,560 Z"
            fill="url(#coastalGrad)"
            stroke="#0284c7"
            strokeWidth="2"
            strokeDasharray="4 2"
          />

          {/* River / Drainage Estuary Channel */}
          <path
            d="M 680,180 Q 560,220 480,280 T 370,360"
            fill="none"
            stroke="#0d9488"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M 680,180 Q 560,220 480,280 T 370,360"
            fill="none"
            stroke="#14b8a6"
            strokeWidth="4"
            strokeDasharray="6 4"
          />

          {/* Predicted Hotspot Density Heatmap Blobs */}
          {showPredictedHotspots && (
            <g opacity="0.45">
              <circle cx="620" cy="210" r="65" fill="#f43f5e" filter="blur(20px)" />
              <circle cx="510" cy="270" r="50" fill="#fb923c" filter="blur(16px)" />
              <circle cx="210" cy="410" r="75" fill="#e11d48" filter="blur(22px)" />
            </g>
          )}

          {/* Survey Swath Corridor (Underwater AUV Region) */}
          {showAuvSurvey && (
            <g>
              <polygon
                points="120,340 320,320 280,520 80,500"
                fill="#38bdf8"
                opacity="0.25"
                stroke="#0284c7"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text x="140" y="370" fill="#0369a1" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
                AUV HYDROGRAPHIC SURVEY REGION (71% COVERED)
              </text>
            </g>
          )}

          {/* Connected Land-to-Water Pollution Pathway */}
          {showWaterPathway && (
            <g>
              <path
                d={pathwaySvgD}
                fill="none"
                stroke="#f97316"
                strokeWidth="4"
                strokeDasharray="8 6"
                opacity="0.85"
              />

              {POLLUTION_PATHWAY_NODES.map((node, i) => {
                const cx = toSvgX(node.lon);
                const cy = toSvgY(node.lat);
                return (
                  <g
                    key={node.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedEntity({ type: 'PATHWAY', data: node })}
                  >
                    <circle cx={cx} cy={cy} r="8" fill="#f97316" stroke="#ffffff" strokeWidth="2.5" />
                    <text
                      x={cx + 12}
                      y={cy + 4}
                      fill="#0f172a"
                      fontSize="9"
                      fontFamily="JetBrains Mono"
                      fontWeight="bold"
                    >
                      Step {i + 1}: {node.title}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Land Waste Zones */}
          {showLandWaste &&
            LAND_ZONES.map((zone) => {
              const cx = toSvgX(zone.lon);
              const cy = toSvgY(zone.lat);
              const isCrit = zone.priority === 'CRITICAL';
              return (
                <g
                  key={zone.id}
                  className="cursor-pointer"
                  onClick={() => {
                    setSelectedEntity({ type: 'ZONE', data: zone });
                    onSelectZone?.(zone.id);
                  }}
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isCrit ? 14 : 11}
                    fill={isCrit ? '#ef4444' : '#0284c7'}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                  />
                  {isCrit && (
                    <circle cx={cx} cy={cy} r="22" fill="none" stroke="#ef4444" strokeWidth="1.5" opacity="0.6">
                      <animate attributeName="r" values="14;28" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.8;0" dur="2s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <text
                    x={cx}
                    y={cy + 3.5}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                    fontWeight="bold"
                  >
                    {zone.code}
                  </text>
                </g>
              );
            })}

          {/* Collection Fleets */}
          {showCollection &&
            COLLECTION_VEHICLES.map((v) => {
              const cx = toSvgX(v.lon);
              const cy = toSvgY(v.lat);
              return (
                <g
                  key={v.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedEntity({ type: 'VEHICLE', data: v })}
                >
                  <rect
                    x={cx - 10}
                    y={cy - 10}
                    width="20"
                    height="20"
                    rx="4"
                    fill="#f59e0b"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={cx + 14}
                    y={cy + 4}
                    fill="#92400e"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                    fontWeight="bold"
                  >
                    {v.id}
                  </text>
                </g>
              );
            })}

          {/* Disposal & Overflow Alerts */}
          {DISPOSAL_ALERTS.map((alert) => {
            const cx = toSvgX(alert.lon);
            const cy = toSvgY(alert.lat);
            return (
              <g
                key={alert.id}
                className="cursor-pointer"
                onClick={() => {
                  setSelectedEntity({ type: 'ALERT', data: alert });
                  onSelectAlert?.(alert.id);
                }}
              >
                <polygon
                  points={`${cx},${cy - 12} ${cx + 10},${cy + 6} ${cx - 10},${cy + 6}`}
                  fill="#dc2626"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </g>
            );
          })}

          {/* Marine Confirmed Debris (Underwater AUV Sector) */}
          {showMarineWaste && (
            <g
              className="cursor-pointer"
              onClick={() =>
                setSelectedEntity({
                  type: 'MARINE',
                  data: {
                    id: 'TARGET-GHOST-NET-01',
                    label: 'Submerged Monofilament Ghost Net',
                    depth: '42.6m',
                    size: '12.4m x 3.2m',
                    risk: 'CRITICAL (94/100)',
                    confidence: '94.2% Multi-Frame Verified'
                  }
                })
              }
            >
              <circle cx={toSvgX(72.8020)} cy={toSvgY(18.9248)} r="12" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
              <text
                x={toSvgX(72.8020) + 16}
                y={toSvgY(18.9248) + 4}
                fill="#9f1239"
                fontSize="10"
                fontFamily="JetBrains Mono"
                fontWeight="bold"
              >
                Marine Ghost Net (B-17)
              </text>
            </g>
          )}

          {/* User Geolocation Marker (if activated) */}
          {locState.enabled && locState.latitude && locState.longitude && (
            <g
              transform={`translate(${toSvgX(locState.longitude)}, ${toSvgY(locState.latitude)})`}
            >
              <circle cx="0" cy="0" r="14" fill="#0284c7" opacity="0.3">
                <animate attributeName="r" values="6;22" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.7;0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="0" cy="0" r="6" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
              <text x="12" y="4" fill="#0369a1" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
                My Location
              </text>
            </g>
          )}
        </svg>

        {/* Selected Entity Inspector Popover */}
        {selectedEntity && (
          <div className="absolute bottom-4 right-4 z-20 bg-white/95 backdrop-blur-md border border-slate-200 p-4 rounded-xl max-w-sm shadow-xl text-slate-800 font-sans">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2 font-mono text-[10px]">
              <span className="font-bold text-sky-700 uppercase">{selectedEntity.type} INSPECTION</span>
              <button
                onClick={() => setSelectedEntity(null)}
                className="text-slate-400 hover:text-slate-900 font-bold px-1"
              >
                ✕
              </button>
            </div>

            {selectedEntity.type === 'ZONE' && (
              <div>
                <h4 className="text-sm font-bold text-slate-900">{selectedEntity.data.name}</h4>
                <p className="text-xs text-slate-500 mb-2">{selectedEntity.data.district}</p>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-2">
                  <div className="bg-slate-50 p-1.5 rounded">
                    <span className="text-slate-400 block text-[10px]">CURRENT FILL</span>
                    <strong className="text-slate-900">{selectedEntity.data.currentFillPercent}%</strong>
                  </div>
                  <div className="bg-slate-50 p-1.5 rounded">
                    <span className="text-slate-400 block text-[10px]">5H FORECAST</span>
                    <strong className="text-rose-600">{selectedEntity.data.predictedFillIn5h}%</strong>
                  </div>
                </div>
                <p className="text-[11px] text-slate-600 mb-2">
                  <strong>Pathway:</strong> {selectedEntity.data.connectedDrainagePathway}
                </p>
              </div>
            )}

            {selectedEntity.type === 'PATHWAY' && (
              <div>
                <h4 className="text-sm font-bold text-slate-900">{selectedEntity.data.title}</h4>
                <p className="text-xs text-slate-600 mb-2">{selectedEntity.data.description}</p>
                <div className="bg-amber-50 border border-amber-200 p-2 rounded text-xs font-mono text-amber-800">
                  {selectedEntity.data.flowRateOrRisk}
                </div>
              </div>
            )}

            {selectedEntity.type === 'VEHICLE' && (
              <div>
                <h4 className="text-sm font-bold text-slate-900">{selectedEntity.data.callsign}</h4>
                <p className="text-xs text-slate-500 mb-2">{selectedEntity.data.driver}</p>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="bg-slate-50 p-1.5 rounded">
                    <span className="text-slate-400 block text-[10px]">LOAD</span>
                    <strong>{selectedEntity.data.currentLoadKg} / {selectedEntity.data.capacityKg} kg</strong>
                  </div>
                  <div className="bg-slate-50 p-1.5 rounded">
                    <span className="text-slate-400 block text-[10px]">EFFICIENCY</span>
                    <strong className="text-emerald-700">{selectedEntity.data.efficiencyRating}%</strong>
                  </div>
                </div>
              </div>
            )}

            {selectedEntity.type === 'MARINE' && (
              <div>
                <h4 className="text-sm font-bold text-slate-900">{selectedEntity.data.label}</h4>
                <div className="space-y-1 text-xs font-mono mt-2">
                  <div>Depth: <strong>{selectedEntity.data.depth}</strong></div>
                  <div>Dimensions: <strong>{selectedEntity.data.size}</strong></div>
                  <div>Risk: <strong className="text-rose-600">{selectedEntity.data.risk}</strong></div>
                  <div>Confidence: <strong className="text-emerald-700">{selectedEntity.data.confidence}</strong></div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Cartographic Legend Footer */}
      <div className="bg-white border-t border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-600">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-sky-600" />
            <span>Land Zones</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-amber-500" />
            <span>Collection Fleets</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-5 bg-teal-500 rounded" />
            <span>River Trunk</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-5 bg-orange-500 border border-dashed border-white" />
            <span>Land-to-Water Pathway</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-600" />
            <span>Marine Seabed Debris</span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-slate-400">
          <Compass className="w-3.5 h-3.5" />
          <span>Coordinate Datum: WGS-84 / UTM 43N</span>
        </div>
      </div>
    </div>
  );
};
