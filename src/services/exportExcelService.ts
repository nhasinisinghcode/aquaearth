import * as XLSX from 'xlsx';
import { MonthlyRecord } from '../types/earth';
import { INITIAL_RECOVERY_PROFILES } from '../data/recoveryProfiles';
import { LAND_ZONES, COLLECTION_VEHICLES, DISPOSAL_ALERTS } from '../data/landWasteData';

export function generateExcelReport(
  currentRecord: MonthlyRecord,
  compareRecord?: MonthlyRecord,
  allMonthlyRecords?: MonthlyRecord[]
): void {
  const wb = XLSX.utils.book_new();

  // SHEET 1: Executive Summary
  const summaryData = [
    ['AQUASENTINEL EARTH - ENVIRONMENTAL AUDIT REPORT', '', '', '', ''],
    ['Reporting Period', currentRecord.month, '', '', ''],
    ['Generated On', new Date().toISOString(), '', '', ''],
    ['', '', '', '', ''],
    ['Metric', 'Current Period', 'Previous Period', 'Absolute Change', 'Change %'],
    ['Total Waste Monitored (kg)', currentRecord.totalMonitoredKg, compareRecord?.totalMonitoredKg ?? 'N/A', compareRecord ? currentRecord.totalMonitoredKg - compareRecord.totalMonitoredKg : 'N/A', compareRecord ? `${(((currentRecord.totalMonitoredKg - compareRecord.totalMonitoredKg) / compareRecord.totalMonitoredKg) * 100).toFixed(1)}%` : 'N/A'],
    ['Total Material Recovered (kg)', currentRecord.totalRecoveredKg, compareRecord?.totalRecoveredKg ?? 'N/A', compareRecord ? currentRecord.totalRecoveredKg - compareRecord.totalRecoveredKg : 'N/A', compareRecord ? `${(((currentRecord.totalRecoveredKg - compareRecord.totalRecoveredKg) / compareRecord.totalRecoveredKg) * 100).toFixed(1)}%` : 'N/A'],
    ['Usable Recycled Output (kg)', currentRecord.totalUsableOutputKg, compareRecord?.totalUsableOutputKg ?? 'N/A', compareRecord ? currentRecord.totalUsableOutputKg - compareRecord.totalUsableOutputKg : 'N/A', compareRecord ? `${(((currentRecord.totalUsableOutputKg - compareRecord.totalUsableOutputKg) / compareRecord.totalUsableOutputKg) * 100).toFixed(1)}%` : 'N/A'],
    ['Recovery Efficiency (%)', `${currentRecord.recoveryEfficiencyPercent}%`, compareRecord ? `${compareRecord.recoveryEfficiencyPercent}%` : 'N/A', compareRecord ? (currentRecord.recoveryEfficiencyPercent - compareRecord.recoveryEfficiencyPercent).toFixed(1) : 'N/A', ''],
    ['Landfill Diversion Rate (%)', `${currentRecord.landfillDiversionPercent}%`, compareRecord ? `${compareRecord.landfillDiversionPercent}%` : 'N/A', compareRecord ? (currentRecord.landfillDiversionPercent - compareRecord.landfillDiversionPercent).toFixed(1) : 'N/A', ''],
    ['Terrestrial Hotspots Monitored', currentRecord.landHotspotsCount, compareRecord?.landHotspotsCount ?? 'N/A', compareRecord ? currentRecord.landHotspotsCount - compareRecord.landHotspotsCount : 'N/A', ''],
    ['Marine Debris Detections', currentRecord.marineDetectionsCount, compareRecord?.marineDetectionsCount ?? 'N/A', compareRecord ? currentRecord.marineDetectionsCount - compareRecord.marineDetectionsCount : 'N/A', ''],
    ['Hydrographic Survey Coverage (%)', `${currentRecord.surveyCoveragePercent}%`, compareRecord ? `${compareRecord.surveyCoveragePercent}%` : 'N/A', compareRecord ? (currentRecord.surveyCoveragePercent - compareRecord.surveyCoveragePercent).toFixed(1) : 'N/A', ''],
  ];
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Executive Summary');

  // SHEET 2: Waste Data & Category Composition
  const wasteData = [
    ['Waste Stream Classification', 'Quantity (kg)', 'Share (%)', 'Recommended Processing Mode'],
    ...Object.entries(currentRecord.categoryBreakdown).map(([cat, kg]) => [
      cat,
      kg,
      `${((kg / currentRecord.totalMonitoredKg) * 100).toFixed(1)}%`,
      INITIAL_RECOVERY_PROFILES[cat as keyof typeof INITIAL_RECOVERY_PROFILES]?.primaryRecommendedPathway || 'Standard Mechanical Processing'
    ])
  ];
  const wsWaste = XLSX.utils.aoa_to_sheet(wasteData);
  XLSX.utils.book_append_sheet(wb, wsWaste, 'Waste Data');

  // SHEET 3: Collection Zones & Fleet Logistics
  const collectionData = [
    ['Zone Code', 'Zone Name', 'District', 'Fill Level (%)', 'Priority', 'Estimated Kg', 'Drainage Pathway', 'Status'],
    ...LAND_ZONES.map(z => [
      z.code,
      z.name,
      z.district,
      `${z.currentFillPercent}%`,
      z.priority,
      z.estimatedVolumeKg,
      z.connectedDrainagePathway || 'None',
      z.status
    ]),
    ['', '', '', '', '', '', '', ''],
    ['Vehicle ID', 'Callsign', 'Driver', 'Capacity (kg)', 'Current Load (kg)', 'Status', 'Battery/Fuel (%)', 'Efficiency Rating'],
    ...COLLECTION_VEHICLES.map(v => [
      v.id,
      v.callsign,
      v.driver,
      v.capacityKg,
      v.currentLoadKg,
      v.status,
      `${v.batteryOrFuelPercent}%`,
      `${v.efficiencyRating}%`
    ])
  ];
  const wsCollection = XLSX.utils.aoa_to_sheet(collectionData);
  XLSX.utils.book_append_sheet(wb, wsCollection, 'Collection');

  // SHEET 4: Material Recovery & Utilization
  const recoveryData = [
    ['Material Category', 'Collected (kg)', 'Contamination (kg)', 'Recovered (kg)', 'Loss (kg)', 'Usable Output (kg)', 'Recovery Rate (%)', 'Processing Eff (%)', 'Yield (%)', 'Primary Utilization Pathway'],
    ...Object.values(INITIAL_RECOVERY_PROFILES).map(p => [
      p.label,
      p.collectedKg,
      p.contaminationKg,
      p.sortingRecoveredKg,
      p.processingLossKg,
      p.usableOutputKg,
      `${p.recoveryRatePercent}%`,
      `${p.processingEfficiencyPercent}%`,
      `${p.materialYieldPercent}%`,
      p.potentialUtilization[0] || p.primaryRecommendedPathway
    ])
  ];
  const wsRecovery = XLSX.utils.aoa_to_sheet(recoveryData);
  XLSX.utils.book_append_sheet(wb, wsRecovery, 'Material Recovery');

  // SHEET 5: Marine Detections
  const marineData = [
    ['Detection ID', 'Classification', 'Coordinates', 'Depth (m)', 'Confidence (%)', 'Status', 'Risk Level', 'Mitigation Action'],
    ['ANOM-2026-001', 'Ghost Net (Monofilament)', '18.9248 N, 72.8020 E', 42.6, 94.2, 'CONFIRMED', 'CRITICAL', 'AUV recovery winch deployment'],
    ['ANOM-2026-002', 'Discarded Industrial Pipe', '18.9261 N, 72.8045 E', 38.1, 91.5, 'CONFIRMED', 'MEDIUM', 'Non-entangling ballast tag'],
    ['ANOM-2026-003', 'Submerged Fishing Gear Bundle', '18.9235 N, 72.8012 E', 44.0, 88.0, 'CONFIRMED', 'HIGH', 'Manual diver extraction scheduled'],
    ['ANOM-2026-004', 'Rock Outcrop (False Positive Dismissed)', '18.9270 N, 72.8060 E', 35.2, 95.0, 'DISMISSED', 'LOW', 'Natural geological formation'],
    ['ANOM-2026-005', 'High-Density Polyethylene Drum', '18.9220 N, 72.8030 E', 40.5, 92.4, 'CONFIRMED', 'HIGH', 'Rigid salvage basket recovery'],
  ];
  const wsMarine = XLSX.utils.aoa_to_sheet(marineData);
  XLSX.utils.book_append_sheet(wb, wsMarine, 'Marine Detections');

  // SHEET 6: Survey Coverage
  const surveyData = [
    ['Region Name', 'Total Region Area (km²)', 'Acoustic Area Surveyed (km²)', 'Coverage (%)', 'Remaining (km²)', 'Active Acoustic Freq (kHz)'],
    ['South Salsette Coastal Bathymetric Basin', 18.5, 13.1, `${currentRecord.surveyCoveragePercent}%`, 5.4, 455]
  ];
  const wsSurvey = XLSX.utils.aoa_to_sheet(surveyData);
  XLSX.utils.book_append_sheet(wb, wsSurvey, 'Survey Coverage');

  // SHEET 7: Monthly Comparison
  const monthlyList = allMonthlyRecords || [currentRecord];
  const monthlyComparisonData = [
    ['Month', 'Total Monitored (kg)', 'Total Collected (kg)', 'Recovered (kg)', 'Usable Output (kg)', 'Recovery Eff (%)', 'Landfill Diversion (%)', 'Marine Detections', 'Survey Coverage (%)'],
    ...monthlyList.map(m => [
      m.month,
      m.totalMonitoredKg,
      m.totalCollectedKg,
      m.totalRecoveredKg,
      m.totalUsableOutputKg,
      `${m.recoveryEfficiencyPercent}%`,
      `${m.landfillDiversionPercent}%`,
      m.marineDetectionsCount,
      `${m.surveyCoveragePercent}%`
    ])
  ];
  const wsMonthly = XLSX.utils.aoa_to_sheet(monthlyComparisonData);
  XLSX.utils.book_append_sheet(wb, wsMonthly, 'Monthly Comparison');

  // SHEET 8: AI Insights & Alerts
  const insightsData = [
    ['ID', 'Insight Type', 'Severity', 'Description', 'Automated Intelligence Recommendation'],
    ['INS-01', 'Material Dominance', 'INFO', 'Polymers represent the largest single monitored fraction at 25% of total inflow.', 'Prioritize mechanical shredding line MRF-2 capacity.'],
    ['INS-02', 'Hydrographic Pathway', 'WARNING', 'Storm drain SD-04 outflow correlates directly with marine anomaly Sector B-17.', 'Maintain active containment booms at Mithi River trunk.'],
    ['INS-03', 'Efficiency Improvement', 'SUCCESS', `Recovery yield reached ${currentRecord.landfillDiversionPercent}%, marking consistent progress.`, 'Continue optical sorting sensor calibration.'],
    ...DISPOSAL_ALERTS.map(a => [
      a.id,
      'Disposal Violation',
      a.severity,
      `${a.title} at ${a.location}`,
      a.recommendedAction
    ])
  ];
  const wsInsights = XLSX.utils.aoa_to_sheet(insightsData);
  XLSX.utils.book_append_sheet(wb, wsInsights, 'AI Insights');

  // Save workbook
  const filename = `AquaSentinel_Earth_Data_${currentRecord.shortMonth}_${currentRecord.year}.xlsx`;
  XLSX.writeFile(wb, filename);
}
