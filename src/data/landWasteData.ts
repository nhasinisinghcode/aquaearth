import { LandZone, CollectionVehicle, WasteDisposalAlert, PollutionPathwayNode, UnifiedCleanupTask } from '../types/earth';

// Coordinated with Mumbai Coastal & Mithi River Estuary basin (matches SIH region)
export const LAND_ZONES: LandZone[] = [
  {
    id: 'ZONE-A12',
    name: 'Sector 12 - Urban Central Ward',
    code: 'Z-A12',
    district: 'Metropolitan Commercial Core',
    lat: 18.9625,
    lon: 72.8285,
    currentFillPercent: 88,
    predictedFillIn5h: 96,
    priority: 'CRITICAL',
    lastCollectionTime: '06:30 AM Today',
    recommendedCollectionTime: 'Within 2.5 Hours',
    wasteTypePrimary: 'PLASTIC',
    estimatedVolumeKg: 340,
    connectedDrainagePathway: 'Storm Drain Culvert SD-04 -> Mithi River Channel',
    status: 'OVERFLOW_ALERT'
  },
  {
    id: 'ZONE-B08',
    name: 'Sector 08 - Industrial Creek Flank',
    code: 'Z-B08',
    district: 'Industrial Port District',
    lat: 18.9482,
    lon: 72.8421,
    currentFillPercent: 74,
    predictedFillIn5h: 89,
    priority: 'HIGH',
    lastCollectionTime: '04:15 AM Today',
    recommendedCollectionTime: 'Within 4 Hours',
    wasteTypePrimary: 'METAL',
    estimatedVolumeKg: 280,
    connectedDrainagePathway: 'Creek Outfall CO-12 -> Harbor Bay',
    status: 'NORMAL'
  },
  {
    id: 'ZONE-C19',
    name: 'Sector 19 - Fishermen Landing Wharf',
    code: 'Z-C19',
    district: 'Harbor Maritime Basin',
    lat: 18.9248,
    lon: 72.8194,
    currentFillPercent: 62,
    predictedFillIn5h: 78,
    priority: 'HIGH',
    lastCollectionTime: 'Yesterday 18:00',
    recommendedCollectionTime: 'Within 5 Hours',
    wasteTypePrimary: 'GHOST_NET',
    estimatedVolumeKg: 195,
    connectedDrainagePathway: 'Tidal Slipway -> Direct Coastal Bay',
    status: 'SCHEDULED'
  },
  {
    id: 'ZONE-D04',
    name: 'Sector 04 - Residential Greenbelt',
    code: 'Z-D04',
    district: 'Suburban Residential North',
    lat: 18.9812,
    lon: 72.8362,
    currentFillPercent: 41,
    predictedFillIn5h: 53,
    priority: 'LOW',
    lastCollectionTime: '08:00 AM Today',
    recommendedCollectionTime: 'Tomorrow 06:00 AM',
    wasteTypePrimary: 'ORGANIC',
    estimatedVolumeKg: 140,
    connectedDrainagePathway: 'Subsurface Bio-swale',
    status: 'NORMAL'
  },
  {
    id: 'ZONE-E15',
    name: 'Sector 15 - Tech Park & Retail Esplanade',
    code: 'Z-E15',
    district: 'Commercial Mixed Boulevard',
    lat: 18.9554,
    lon: 72.8142,
    currentFillPercent: 79,
    predictedFillIn5h: 92,
    priority: 'HIGH',
    lastCollectionTime: '05:00 AM Today',
    recommendedCollectionTime: 'Within 3.5 Hours',
    wasteTypePrimary: 'E_WASTE',
    estimatedVolumeKg: 220,
    connectedDrainagePathway: 'Avenue Storm Collector -> Mahim Creek Basin',
    status: 'COLLECTING'
  }
];

export const COLLECTION_VEHICLES: CollectionVehicle[] = [
  {
    id: 'VEH-04',
    callsign: 'Atlas Eco-Hauler 04',
    driver: 'Rajesh V. (Certified Operator)',
    lat: 18.9589,
    lon: 72.8214,
    capacityKg: 1200,
    currentLoadKg: 780,
    status: 'EN_ROUTE',
    assignedRoute: ['Central Depot', 'Sector 12', 'Sector 15', 'Materials Recovery Facility #2'],
    batteryOrFuelPercent: 82,
    efficiencyRating: 94.2
  },
  {
    id: 'VEH-09',
    callsign: 'Titan EV-Compactor 09',
    driver: 'Anita S. (Route Specialist)',
    lat: 18.9385,
    lon: 72.8310,
    capacityKg: 2000,
    currentLoadKg: 1350,
    status: 'COLLECTING',
    assignedRoute: ['Industrial Core', 'Sector 08', 'Sector 19 Wharf', 'Harbor Recycling Terminal'],
    batteryOrFuelPercent: 67,
    efficiencyRating: 91.8
  },
  {
    id: 'VEH-01',
    callsign: 'Scout Rapid-Interception EV',
    driver: 'Kunal M. (Rapid Responder)',
    lat: 18.9710,
    lon: 72.8290,
    capacityKg: 600,
    currentLoadKg: 210,
    status: 'IDLE',
    assignedRoute: ['Standby at Northern Hub'],
    batteryOrFuelPercent: 95,
    efficiencyRating: 97.0
  }
];

export const DISPOSAL_ALERTS: WasteDisposalAlert[] = [
  {
    id: 'ALT-109',
    title: 'Unauthorized Construction & Plastic Dump',
    location: 'Sector 12 - Storm Culvert Junction SD-04',
    lat: 18.9631,
    lon: 72.8302,
    severity: 'CRITICAL',
    wasteType: 'MIXED_WASTE',
    detectedTime: '12 Mins Ago via IoT Optical Sentinel',
    recommendedAction: 'Immediate containment boom deployment & heavy hauler dispatch',
    status: 'ACTIVE',
    associatedDrainageRisk: true
  },
  {
    id: 'ALT-084',
    title: 'Commercial Bin Overflow & Spillage',
    location: 'Sector 15 - Esplanade Food Promenade',
    lat: 18.9562,
    lon: 72.8149,
    severity: 'HIGH',
    wasteType: 'PLASTIC',
    detectedTime: '34 Mins Ago via Ultrasonic Fill Sensor',
    recommendedAction: 'Reroute Vehicle VEH-04 for early hopper collection',
    status: 'DISPATCHED',
    associatedDrainageRisk: true
  },
  {
    id: 'ALT-061',
    title: 'Discarded Monofilament Net Clustered on Slipway',
    location: 'Sector 19 - Fishermen Landing Quay',
    lat: 18.9239,
    lon: 72.8188,
    severity: 'CRITICAL',
    wasteType: 'GHOST_NET',
    detectedTime: '1 Hour Ago via Shore CCTV',
    recommendedAction: 'Dispatch shore salvage team before evening rising tide wash-off',
    status: 'ACTIVE',
    associatedDrainageRisk: true
  }
];

// Visual connected pollution pathway linking land directly to marine seabed
export const POLLUTION_PATHWAY_NODES: PollutionPathwayNode[] = [
  {
    id: 'NODE-1',
    title: 'Zone A-12 Commercial Hotspot',
    stage: 'LAND_HOTSPOT',
    lat: 18.9625,
    lon: 72.8285,
    description: 'High packaging and bottle accumulation in dense commercial alleyways.',
    flowRateOrRisk: 'Accumulation: 340 kg/day',
    associatedZoneId: 'ZONE-A12'
  },
  {
    id: 'NODE-2',
    title: 'Culvert SD-04 High-Velocity Storm Drain',
    stage: 'URBAN_DRAINAGE',
    lat: 18.9572,
    lon: 72.8240,
    description: 'Rain runoff and unintercepted litter enters underground storm collector conduit.',
    flowRateOrRisk: 'Velocity: 2.4 m/s in heavy precipitation'
  },
  {
    id: 'NODE-3',
    title: 'Mithi River Mid-Channel Trunk',
    stage: 'RIVER_CHANNEL',
    lat: 18.9480,
    lon: 72.8180,
    description: 'Waste transitions from municipal stormwater into open river tributary flow.',
    flowRateOrRisk: 'Suspended Debris Flux: 180 kg/hr'
  },
  {
    id: 'NODE-4',
    title: 'Mahim Bay Coastal Estuary & Outfall',
    stage: 'COASTAL_ESTUARY',
    lat: 18.9320,
    lon: 72.8110,
    description: 'River discharge meets tidal currents; heavy debris begins sinking toward seabed.',
    flowRateOrRisk: 'Tidal Ebb Drag: 1.8 knots'
  },
  {
    id: 'NODE-5',
    title: 'Seabed Anomaly Zone (AUV Mission Sector B-17)',
    stage: 'UNDERWATER_SEABED',
    lat: 18.9248,
    lon: 72.8020,
    description: 'Waterlogged plastics and discarded fishing gear settle onto benthic substrate.',
    flowRateOrRisk: 'Detected Depth: 42.6m | Ghost Net Entanglement Risk'
  }
];

export const UNIFIED_CLEANUP_TASKS: UnifiedCleanupTask[] = [
  {
    id: 'TASK-P1-01',
    priorityRank: 'P1',
    domain: 'LAND',
    locationName: 'Sector 12 - Storm Culvert SD-04',
    lat: 18.9631,
    lon: 72.8302,
    wasteType: 'Overflowing Mixed Polymers & Packaging',
    estimatedMassKg: 340,
    riskScore: 96,
    assignedAsset: 'Vehicle VEH-04 (Atlas Eco-Hauler)',
    status: 'IN_PROGRESS',
    recommendedAction: 'Immediate containment boom deployment before rainfall wash-off.'
  },
  {
    id: 'TASK-P1-02',
    priorityRank: 'P1',
    domain: 'UNDERWATER',
    locationName: 'Hydrographic Sector B-17 (Deep Reef Edge)',
    lat: 18.9248,
    lon: 72.8020,
    wasteType: 'Submerged Ghost Net (12.4m x 3.2m)',
    estimatedMassKg: 82,
    riskScore: 94,
    assignedAsset: 'AUV AquaSentinel-042 + Recovery Winch Craft',
    status: 'IN_PROGRESS',
    recommendedAction: 'Multi-frame verified ghost net extraction to prevent turtle entanglement.'
  },
  {
    id: 'TASK-P2-01',
    priorityRank: 'P2',
    domain: 'LAND',
    locationName: 'Sector 15 - Retail Promenade Overflow',
    lat: 18.9554,
    lon: 72.8142,
    wasteType: 'Commercial Plastic & Rigid Packaging',
    estimatedMassKg: 220,
    riskScore: 82,
    assignedAsset: 'Vehicle VEH-01 (Scout EV)',
    status: 'PENDING',
    recommendedAction: 'Scheduled collection window within 3.5 hours.'
  },
  {
    id: 'TASK-P2-02',
    priorityRank: 'P2',
    domain: 'WATER',
    locationName: 'Mahim Creek Inflow Boom #3',
    lat: 18.9350,
    lon: 72.8130,
    wasteType: 'Floating Plastic Debris & Polystyrene Cluster',
    estimatedMassKg: 145,
    riskScore: 78,
    assignedAsset: 'River Trash Skimmer Vessel TS-02',
    status: 'PENDING',
    recommendedAction: 'Surface boom clearing before high-tide reversal.'
  },
  {
    id: 'TASK-P3-01',
    priorityRank: 'P3',
    domain: 'LAND',
    locationName: 'Sector 08 - Industrial Scrap Storage',
    lat: 18.9482,
    lon: 72.8421,
    wasteType: 'Ferrous Cuttings & Drums',
    estimatedMassKg: 280,
    riskScore: 68,
    assignedAsset: 'Vehicle VEH-09 (Titan Compactor)',
    status: 'PENDING',
    recommendedAction: 'Regular bulk scrap pickup window.'
  },
  {
    id: 'TASK-P4-01',
    priorityRank: 'P4',
    domain: 'LAND',
    locationName: 'Sector 04 - Greenbelt Composting Bin',
    lat: 18.9812,
    lon: 72.8362,
    wasteType: 'Municipal Horticultural Biomass',
    estimatedMassKg: 140,
    riskScore: 42,
    assignedAsset: 'Municipal Bio-Van 07',
    status: 'PENDING',
    recommendedAction: 'Next morning routine compost transfer.'
  }
];
