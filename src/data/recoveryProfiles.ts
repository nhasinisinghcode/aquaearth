import { MaterialRecoveryProfile, WasteCategory } from '../types/earth';

// Strict mathematical consistency helper
export function computeRecoveryProfile(
  category: WasteCategory,
  label: string,
  collectedKg: number,
  contaminationKg: number,
  processingLossKg: number,
  potentialUtilization: string[],
  primaryRecommendedPathway: string,
  secondaryPathway: string,
  confidenceScore: number,
  explanation: string
): MaterialRecoveryProfile {
  // Enforce collected >= contamination + processingLoss
  const sortingRecoveredKg = Math.max(0, collectedKg - contaminationKg);
  const usableOutputKg = Math.max(0, sortingRecoveredKg - processingLossKg);
  const residualKg = contaminationKg + processingLossKg;

  const recoveryRatePercent = collectedKg > 0 ? Number(((sortingRecoveredKg / collectedKg) * 100).toFixed(1)) : 0;
  const processingEfficiencyPercent = sortingRecoveredKg > 0 ? Number(((usableOutputKg / sortingRecoveredKg) * 100).toFixed(1)) : 0;
  const materialYieldPercent = collectedKg > 0 ? Number(((usableOutputKg / collectedKg) * 100).toFixed(1)) : 0;

  return {
    category,
    label,
    collectedKg,
    contaminationKg,
    sortingRecoveredKg,
    processingLossKg,
    usableOutputKg,
    residualKg,
    recoveryRatePercent,
    processingEfficiencyPercent,
    materialYieldPercent,
    potentialUtilization,
    primaryRecommendedPathway,
    secondaryPathway,
    confidenceScore,
    explanation,
  };
}

export const INITIAL_RECOVERY_PROFILES: Record<WasteCategory, MaterialRecoveryProfile> = {
  PLASTIC: computeRecoveryProfile(
    'PLASTIC',
    'Post-Consumer Polymer',
    310,
    34,
    65,
    ['Recycled polymer pellets', 'Molded municipal containers', 'Structural composite boards'],
    'Mechanical polymer shredding & re-extrusion',
    'Low-grade polymer composite compression',
    96,
    'High recoverable polymer fraction with standardized HDPE/PET identification. Moderate surface silt and biological fouling removed in hot-wash stage.'
  ),
  METAL: computeRecoveryProfile(
    'METAL',
    'Ferrous & Non-Ferrous Scrap',
    220,
    11,
    9,
    ['High-grade foundry feedstock', 'Structural rebars', 'Automotive casting billets'],
    'Magnetic & Eddy-Current induction smelting',
    'Direct foundry remelting',
    98,
    'Near-zero organic degradation with superior magnetic separability. Minor slag oxidation accounted for in processing loss.'
  ),
  GHOST_NET: computeRecoveryProfile(
    'GHOST_NET',
    'Marine Monofilament & Polyamide Gear',
    82,
    14,
    7,
    ['Depolymerized nylon thread (Econyl grade)', 'Reinforced industrial geotextiles', 'Molded dock fenders'],
    'Depolymerization & chemical nylon recycling',
    'High-tensile technical textile spinning',
    93,
    'Dense nylon-6 monofilament recovered from seabed. Marine incrustation, bio-fouling, and lead lines separated prior to fiber shearing.'
  ),
  PAPER: computeRecoveryProfile(
    'PAPER',
    'Corrugated Fiberboard & Pulp',
    190,
    34,
    26,
    ['Recycled packaging pulp', 'Molded egg cartons', 'Insulation fiber batts'],
    'Hydro-pulper fiber reconstitution',
    'Low-grade egg carton pulp pressing',
    91,
    'Fiber shortening and moisture absorption evaluated via near-infrared scanning. Non-fibrous adhesives rejected as sludge.'
  ),
  GLASS: computeRecoveryProfile(
    'GLASS',
    'Container Cullet & Silicates',
    150,
    18,
    6,
    ['Bottle-to-bottle cullet', 'Road construction aggregate', 'Eco-abrasive blasting media'],
    'Optical color sort & furnace remelt',
    'Fine aggregate construction replacement',
    97,
    'Indefinitely recyclable mineral matrix. Contamination consists primarily of metallic caps, labels, and moisture residue.'
  ),
  ORGANIC: computeRecoveryProfile(
    'ORGANIC',
    'Municipal Biodegradable Biomass',
    160,
    22,
    30,
    ['Class-A soil conditioning compost', 'Bio-methane digestion feedstock', 'Pelletized organic fertilizer'],
    'Thermophilic aerobic windrow composting',
    'Anaerobic digestion for biogas generation',
    89,
    'Rapid biological degradation profile. Microplastic cross-contamination removed via pre-trommel screening.'
  ),
  E_WASTE: computeRecoveryProfile(
    'E_WASTE',
    'Printed Circuit Boards & Enclosures',
    55,
    6,
    11,
    ['Recovered copper/precious metal bullion', 'ABS polymer regrind', 'Ferrous transformer cores'],
    'Mechanical hydrometallurgical circuit separation',
    'Thermal precious metal refining',
    94,
    'Critical raw materials recovery profile. Batteries and hazardous capacitors isolated in pre-treatment staging.'
  ),
  TEXTILE: computeRecoveryProfile(
    'TEXTILE',
    'Synthetic & Natural Blended Fiber',
    45,
    9,
    8,
    ['Industrial wiping cloths', 'Acoustic vehicle insulation', 'Fiber-reinforced composites'],
    'Mechanical fiber garnetting & shredding',
    'Thermal needle-punch padding',
    85,
    'Polyester-cotton blended fibers require chemical unweaving or shredding for secondary automotive sound deadening.'
  ),
  MIXED_WASTE: computeRecoveryProfile(
    'MIXED_WASTE',
    'Commingled Municipal Stream',
    18,
    6,
    5,
    ['Refuse-derived fuel (RDF)', 'Stabilized sub-base binder', 'Low-grade molded pallets'],
    'Secondary optical multi-pass sorting',
    'Refuse-derived solid fuel pelletizing',
    79,
    'High cross-contamination fraction requires multi-stage optical sortation and near-infrared separation.'
  ),
  HAZARDOUS: computeRecoveryProfile(
    'HAZARDOUS',
    'Regulated Chemical & Battery Residues',
    8,
    2,
    2,
    ['Stabilized vitrified slag', 'Neutralized lead/cadmium recovery', 'Industrial acid regeneration'],
    'Controlled neutralization & vitrification',
    'Pyrometallurgical heavy-metal extraction',
    95,
    'Strict regulatory containment protocol. Zero landfill allowance; 100% neutralized or converted into inert matrix.'
  ),
  UNKNOWN: computeRecoveryProfile(
    'UNKNOWN',
    'Uncharacterized Material Inflow',
    2,
    1,
    1,
    ['Secondary sensor re-scan required', 'Safe quarantine evaluation'],
    'Spectral Raman analysis quarantine',
    'Controlled thermal oxidation',
    64,
    'Uncertainty score elevated. Requires automated spectroscopic re-inspection before routing into material stream.'
  )
};

export function getOverallAggregates(profiles: Record<WasteCategory, MaterialRecoveryProfile>) {
  const items = Object.values(profiles);
  const totalCollectedKg = items.reduce((sum, p) => sum + p.collectedKg, 0);
  const totalRecoveredKg = items.reduce((sum, p) => sum + p.sortingRecoveredKg, 0);
  const totalUsableOutputKg = items.reduce((sum, p) => sum + p.usableOutputKg, 0);
  const totalLossKg = items.reduce((sum, p) => sum + p.processingLossKg, 0);
  const totalResidualKg = items.reduce((sum, p) => sum + p.residualKg, 0);

  const recoveryEfficiencyPercent = totalCollectedKg > 0 ? Number(((totalRecoveredKg / totalCollectedKg) * 100).toFixed(1)) : 0;
  const overallYieldPercent = totalCollectedKg > 0 ? Number(((totalUsableOutputKg / totalCollectedKg) * 100).toFixed(1)) : 0;
  const landfillDiversionPercent = overallYieldPercent; // Material diverted as usable resource

  return {
    totalCollectedKg,
    totalRecoveredKg,
    totalUsableOutputKg,
    totalLossKg,
    totalResidualKg,
    recoveryEfficiencyPercent,
    overallYieldPercent,
    landfillDiversionPercent,
  };
}
