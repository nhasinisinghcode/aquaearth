// Centralized types for AquaSentinel Earth (Land, Water, Recovery, Reporting)
import { AnomalyItem, AUVTelemetry, MissionScenario } from './survey';

export type EarthModule =
  | 'OVERVIEW'
  | 'LAND_WASTE'
  | 'COLLECTION'
  | 'CLASSIFICATION'
  | 'PREDICTION'
  | 'GIS_MAP'
  | 'WATER_MONITORING'
  | 'UNDERWATER_MISSION'
  | 'CLEANUP_PLANNER'
  | 'RECOVERY_RECYCLING'
  | 'ANALYTICS'
  | 'REPORTS';

export type WasteCategory =
  | 'PLASTIC'
  | 'PAPER'
  | 'GLASS'
  | 'METAL'
  | 'ORGANIC'
  | 'E_WASTE'
  | 'TEXTILE'
  | 'GHOST_NET'
  | 'MIXED_WASTE'
  | 'HAZARDOUS'
  | 'UNKNOWN';

export interface LandZone {
  id: string;
  name: string;
  code: string;
  district: string;
  lat: number;
  lon: number;
  currentFillPercent: number;
  predictedFillIn5h: number;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  lastCollectionTime: string;
  recommendedCollectionTime: string;
  wasteTypePrimary: WasteCategory;
  estimatedVolumeKg: number;
  connectedDrainagePathway?: string;
  status: 'NORMAL' | 'OVERFLOW_ALERT' | 'COLLECTING' | 'SCHEDULED';
}

export interface CollectionVehicle {
  id: string;
  callsign: string;
  driver: string;
  lat: number;
  lon: number;
  capacityKg: number;
  currentLoadKg: number;
  status: 'EN_ROUTE' | 'COLLECTING' | 'IDLE' | 'UNLOADING';
  assignedRoute: string[];
  batteryOrFuelPercent: number;
  efficiencyRating: number;
}

export interface WasteDisposalAlert {
  id: string;
  title: string;
  location: string;
  lat: number;
  lon: number;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  wasteType: WasteCategory;
  detectedTime: string;
  recommendedAction: string;
  status: 'ACTIVE' | 'DISPATCHED' | 'RESOLVED';
  associatedDrainageRisk: boolean;
}

export interface PollutionPathwayNode {
  id: string;
  title: string;
  stage: 'LAND_HOTSPOT' | 'URBAN_DRAINAGE' | 'RIVER_CHANNEL' | 'COASTAL_ESTUARY' | 'UNDERWATER_SEABED';
  lat: number;
  lon: number;
  description: string;
  flowRateOrRisk: string;
  associatedZoneId?: string;
}

export interface MaterialRecoveryProfile {
  category: WasteCategory;
  label: string;
  collectedKg: number;
  contaminationKg: number;
  sortingRecoveredKg: number; // collected - contamination
  processingLossKg: number;
  usableOutputKg: number; // sortingRecovered - processingLoss
  residualKg: number; // contamination + processingLoss
  recoveryRatePercent: number; // (sortingRecovered / collected) * 100
  processingEfficiencyPercent: number; // (usableOutput / sortingRecovered) * 100
  materialYieldPercent: number; // (usableOutput / collected) * 100
  potentialUtilization: string[];
  primaryRecommendedPathway: string;
  secondaryPathway: string;
  confidenceScore: number;
  explanation: string;
}

export interface UnifiedCleanupTask {
  id: string;
  priorityRank: 'P1' | 'P2' | 'P3' | 'P4';
  domain: 'LAND' | 'WATER' | 'UNDERWATER';
  locationName: string;
  lat: number;
  lon: number;
  wasteType: string;
  estimatedMassKg: number;
  riskScore: number; // 0-100
  assignedAsset: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  recommendedAction: string;
}

export interface MonthlyRecord {
  month: string; // e.g., "October 2026"
  shortMonth: string; // "Oct"
  year: number;
  totalMonitoredKg: number;
  totalCollectedKg: number;
  totalRecoveredKg: number;
  totalUsableOutputKg: number;
  landfillDiversionPercent: number;
  recoveryEfficiencyPercent: number;
  landHotspotsCount: number;
  marineDetectionsCount: number;
  surveyCoveragePercent: number;
  cleanupsCompleted: number;
  categoryBreakdown: Record<WasteCategory, number>;
}
