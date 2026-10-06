import React from 'react';
import {
  LayoutDashboard,
  Trash2,
  Truck,
  ScanSearch,
  LineChart,
  MapPin,
  Waves,
  Crosshair,
  ListOrdered,
  Recycle,
  BarChart3,
  FileSpreadsheet
} from 'lucide-react';
import { EarthModule } from '../../types/earth';

interface EarthNavProps {
  activeModule: EarthModule;
  onSelectModule: (module: EarthModule) => void;
  unresolvedAlertCount?: number;
  marineDetectionsCount?: number;
}

export const EarthNav: React.FC<EarthNavProps> = ({
  activeModule,
  onSelectModule,
  unresolvedAlertCount = 3,
  marineDetectionsCount = 7
}) => {
  const navItems: { id: EarthModule; label: string; icon: any; badge?: number | string; alert?: boolean }[] = [
    { id: 'OVERVIEW', label: '1. Overview', icon: LayoutDashboard },
    { id: 'LAND_WASTE', label: '2. Land Waste', icon: Trash2 },
    { id: 'COLLECTION', label: '3. Collection Intelligence', icon: Truck },
    { id: 'CLASSIFICATION', label: '4. AI Classification', icon: ScanSearch },
    { id: 'PREDICTION', label: '5. Prediction', icon: LineChart },
    { id: 'GIS_MAP', label: '6. Environmental Map', icon: MapPin },
    { id: 'WATER_MONITORING', label: '7. Water Monitoring', icon: Waves },
    { id: 'UNDERWATER_MISSION', label: '8. Underwater Mission', icon: Crosshair, badge: marineDetectionsCount },
    { id: 'CLEANUP_PLANNER', label: '9. Cleanup Planner', icon: ListOrdered, alert: unresolvedAlertCount > 0 },
    { id: 'RECOVERY_RECYCLING', label: '10. Recovery & Recycling', icon: Recycle },
    { id: 'ANALYTICS', label: '11. Analytics', icon: BarChart3 },
    { id: 'REPORTS', label: '12. Reports & Intelligence', icon: FileSpreadsheet }
  ];

  return (
    <nav className="white-panel p-1.5 flex items-center justify-start gap-1 overflow-x-auto shadow-sm border border-slate-200">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeModule === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectModule(item.id)}
            className={`white-nav-tab text-xs font-semibold px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
              isActive
                ? 'bg-sky-600 text-white shadow-sm font-bold border-sky-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-sky-600'}`} />
            <span>{item.label}</span>

            {item.badge !== undefined && (
              <span
                className={`px-1.5 py-0.2 text-[10px] font-mono font-bold rounded-full ${
                  isActive ? 'bg-sky-700 text-white' : 'bg-sky-100 text-sky-800'
                }`}
              >
                {item.badge}
              </span>
            )}

            {item.alert && (
              <span className="flex h-2 w-2 relative ml-0.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
};
