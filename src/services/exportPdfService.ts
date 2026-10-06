import jsPDF from 'jspdf';
import { MonthlyRecord, WasteCategory } from '../types/earth';
import { INITIAL_RECOVERY_PROFILES } from '../data/recoveryProfiles';

export function generatePdfReport(
  currentRecord: MonthlyRecord,
  compareRecord?: MonthlyRecord
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Helper for branded header
  const drawPageHeader = (pageNum: number, title: string) => {
    // Top banner
    doc.setFillColor(240, 249, 255); // #f0f9ff sky-50
    doc.rect(0, 0, pageWidth, 24, 'F');
    doc.setDrawColor(186, 230, 253); // sky-200
    doc.line(0, 24, pageWidth, 24);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(2, 132, 199); // sky-600
    doc.text('AQUASENTINEL EARTH', 14, 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139); // slate-500
    doc.text('AI-Powered Waste Management & Environmental Intelligence | OneEarth 2026', 14, 18);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(title, pageWidth - 14, 15, { align: 'right' });

    // Footer
    doc.setDrawColor(226, 232, 240);
    doc.line(14, pageHeight - 12, pageWidth - 14, pageHeight - 12);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(`Official Environmental Intelligence Record | Generated: ${new Date().toISOString().split('T')[0]}`, 14, pageHeight - 7);
    doc.text(`Page ${pageNum} of 4`, pageWidth - 14, pageHeight - 7, { align: 'right' });
  };

  // ==========================================
  // PAGE 1: EXECUTIVE SUMMARY & KEY KPIS
  // ==========================================
  drawPageHeader(1, `Monthly Intelligence: ${currentRecord.month}`);

  let y = 34;

  // Title block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text('Environmental Intelligence & Waste Audit Report', 14, y);
  y += 7;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(`Reporting Period: ${currentRecord.month} | Audit Scope: Terrestrial & Aquatic Debris Streams`, 14, y);
  y += 12;

  // Executive Summary Card
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(14, y, pageWidth - 28, 38, 3, 3, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(14, y, pageWidth - 28, 38, 3, 3, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(2, 132, 199);
  doc.text('EXECUTIVE AUDIT SUMMARY', 20, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  const summaryText = `During ${currentRecord.month}, AquaSentinel Earth monitored ${currentRecord.totalMonitoredKg} kg of waste across urban land zones and marine corridors. The AI classification and recovery engine identified ${currentRecord.totalRecoveredKg} kg as recoverable material, delivering ${currentRecord.totalUsableOutputKg} kg of usable recycled output at a ${currentRecord.landfillDiversionPercent}% landfill diversion rate. Terrestrial intelligence prioritized ${currentRecord.landHotspotsCount} critical overflow zones, while the connected underwater AUV system confirmed ${currentRecord.marineDetectionsCount} benthic marine anomalies with a survey coverage of ${currentRecord.surveyCoveragePercent}%.`;
  const splitSummary = doc.splitTextToSize(summaryText, pageWidth - 42);
  doc.text(splitSummary, 20, y + 16);

  y += 48;

  // KPI Grid
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('Key Performance Indicators (Current vs Previous)', 14, y);
  y += 8;

  const kpis = [
    { label: 'Total Waste Monitored', val: `${currentRecord.totalMonitoredKg} kg`, prev: compareRecord ? `${compareRecord.totalMonitoredKg} kg` : 'N/A' },
    { label: 'Total Material Recovered', val: `${currentRecord.totalRecoveredKg} kg`, prev: compareRecord ? `${compareRecord.totalRecoveredKg} kg` : 'N/A' },
    { label: 'Usable Recycled Output', val: `${currentRecord.totalUsableOutputKg} kg`, prev: compareRecord ? `${compareRecord.totalUsableOutputKg} kg` : 'N/A' },
    { label: 'Landfill Diversion Rate', val: `${currentRecord.landfillDiversionPercent}%`, prev: compareRecord ? `${compareRecord.landfillDiversionPercent}%` : 'N/A' },
    { label: 'Recovery Efficiency', val: `${currentRecord.recoveryEfficiencyPercent}%`, prev: compareRecord ? `${compareRecord.recoveryEfficiencyPercent}%` : 'N/A' },
    { label: 'Survey Area Coverage', val: `${currentRecord.surveyCoveragePercent}%`, prev: compareRecord ? `${compareRecord.surveyCoveragePercent}%` : 'N/A' },
  ];

  const colWidth = (pageWidth - 28 - 10) / 2;
  kpis.forEach((kpi, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const boxX = 14 + col * (colWidth + 10);
    const boxY = y + row * 22;

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(boxX, boxY, colWidth, 18, 2, 2, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(kpi.label, boxX + 6, boxY + 6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(kpi.val, boxX + 6, boxY + 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text(`Prev: ${kpi.prev}`, boxX + colWidth - 6, boxY + 14, { align: 'right' });
  });

  y += 75;

  // Environmental Pathway Callout
  doc.setFillColor(240, 253, 250); // teal-50
  doc.roundedRect(14, y, pageWidth - 28, 30, 2, 2, 'F');
  doc.setDrawColor(153, 246, 228); // teal-200
  doc.roundedRect(14, y, pageWidth - 28, 30, 2, 2, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(13, 148, 136); // teal-600
  doc.text('POLLUTION PATHWAY DIRECTIVE', 20, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(15, 118, 110);
  const pathwayNote = 'Conventional systems manage waste solely at bin origins. AquaSentinel Earth continuously tracks uncollected runoff through stormwater conduits and coastal estuaries directly into benthic submarine zones, preventing escaped land litter from persisting as perpetual marine hazards.';
  doc.text(doc.splitTextToSize(pathwayNote, pageWidth - 42), 20, y + 15);

  // ==========================================
  // PAGE 2: MATERIAL RECOVERY & UTILIZATION
  // ==========================================
  doc.addPage();
  drawPageHeader(2, 'AI Material Recovery Engine');

  y = 34;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('Material Recovery & Resource Utilization Breakdown', 14, y);
  y += 8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('Calculated using strict physical conservation: Collected = Usable Output + Processing Loss + Residual Loss.', 14, y);
  y += 10;

  // Table header
  doc.setFillColor(241, 245, 249);
  doc.rect(14, y, pageWidth - 28, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text('MATERIAL STREAM', 16, y + 5.5);
  doc.text('COLLECTED', 62, y + 5.5);
  doc.text('RECOVERED', 90, y + 5.5);
  doc.text('LOSS', 118, y + 5.5);
  doc.text('USABLE OUTPUT', 142, y + 5.5);
  doc.text('YIELD %', 180, y + 5.5, { align: 'right' });
  y += 8;

  const profiles = Object.values(INITIAL_RECOVERY_PROFILES);
  profiles.forEach((p, idx) => {
    if (idx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(14, y, pageWidth - 28, 7.5, 'F');
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(30, 41, 59);

    doc.text(p.label, 16, y + 5);
    doc.text(`${p.collectedKg} kg`, 62, y + 5);
    doc.text(`${p.sortingRecoveredKg} kg`, 90, y + 5);
    doc.text(`${p.processingLossKg} kg`, 118, y + 5);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(2, 132, 199);
    doc.text(`${p.usableOutputKg} kg`, 142, y + 5);

    doc.setTextColor(15, 23, 42);
    doc.text(`${p.materialYieldPercent}%`, 180, y + 5, { align: 'right' });
    y += 7.5;
  });

  y += 8;
  // Resource Utilization Pathways Callout
  doc.setFillColor(254, 252, 232); // yellow-50
  doc.roundedRect(14, y, pageWidth - 28, 45, 2, 2, 'F');
  doc.setDrawColor(254, 240, 138); // yellow-200
  doc.roundedRect(14, y, pageWidth - 28, 45, 2, 2, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(161, 98, 7);
  doc.text('POTENTIAL UTILIZATION & INDUSTRIAL RECOVERY CHANNELS', 20, y + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(113, 63, 18);
  const utilBullet1 = '• Recycled Polymer (211 kg): Extruded into industrial logistics pallets and storm-drain conduit fittings.';
  const utilBullet2 = '• Recovered Metal (200 kg): 98% smelting purity directed into structural rebar billets and motor casing billets.';
  const utilBullet3 = '• Seabed Ghost Net (61 kg): Depolymerized Econyl nylon-6 thread spun into high-tensile technical marine cordage.';
  const utilBullet4 = '• Organics & Biomass (108 kg): Aerobic thermophilic compost yielding nitrogen-rich municipal parkland soil amendment.';
  doc.text(utilBullet1, 20, y + 17);
  doc.text(utilBullet2, 20, y + 24);
  doc.text(utilBullet3, 20, y + 31);
  doc.text(utilBullet4, 20, y + 38);

  // ==========================================
  // PAGE 3: LAND & WATER CONNECTIVITY
  // ==========================================
  doc.addPage();
  drawPageHeader(3, 'Land vs Water Environmental Audit');

  y = 34;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('Comparative Domain Analysis: Terrestrial vs Aquatic', 14, y);
  y += 12;

  // Land vs Water Box
  const halfBoxWidth = (pageWidth - 28 - 8) / 2;

  // Land Column
  doc.setFillColor(240, 249, 255);
  doc.roundedRect(14, y, halfBoxWidth, 75, 2, 2, 'F');
  doc.setDrawColor(186, 230, 253);
  doc.roundedRect(14, y, halfBoxWidth, 75, 2, 2, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(2, 132, 199);
  doc.text('TERRESTRIAL LAND STREAM', 20, y + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text('• Monitored Inflow: 1,158 kg', 20, y + 20);
  doc.text('• Municipal Collection Zones: 5 Sectors', 20, y + 28);
  doc.text('• Active IoT Fleets: 3 EV Haulers', 20, y + 36);
  doc.text('• Overflow Interception Speed: 24 mins', 20, y + 44);
  doc.text('• Landfill Diversion Rate: 71.3%', 20, y + 52);
  doc.text('• Critical Hotspots: Sector 12, Sector 15', 20, y + 60);

  // Water Column
  doc.setFillColor(240, 253, 250);
  doc.roundedRect(14 + halfBoxWidth + 8, y, halfBoxWidth, 75, 2, 2, 'F');
  doc.setDrawColor(153, 246, 228);
  doc.roundedRect(14 + halfBoxWidth + 8, y, halfBoxWidth, 75, 2, 2, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(13, 148, 136);
  doc.text('AQUATIC & SUBMARINE STREAM', 20 + halfBoxWidth + 8, y + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text('• Escaped Inflow Intercepted: 82 kg', 20 + halfBoxWidth + 8, y + 20);
  doc.text('• Confirmed Sonar Anomaly Targets: 7 Events', 20 + halfBoxWidth + 8, y + 28);
  doc.text('• High-Risk Ghost Nets: 1 Target (Sector B-17)', 20 + halfBoxWidth + 8, y + 36);
  doc.text('• Multi-Frame Acoustic Confidence: 94%', 20 + halfBoxWidth + 8, y + 44);
  doc.text('• Subsea Bathymetric Depth: 42.6 meters', 20 + halfBoxWidth + 8, y + 52);
  doc.text('• Natural Rock/Shadow False Positives Dismissed: 4', 20 + halfBoxWidth + 8, y + 60);

  y += 88;

  // Hotspots Ranking
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Unified Cleanup Priority Hierarchy (Land + Water)', 14, y);
  y += 8;

  const priorities = [
    { p: 'P1', loc: 'Sector 12 - Storm Culvert SD-04', domain: 'LAND', waste: 'Mixed Packaging Overflow', risk: '96 / 100', act: 'Immediate Hauler Dispatch' },
    { p: 'P1', loc: 'Hydrographic Sector B-17 (Deep Reef)', domain: 'UNDERWATER', waste: 'Ghost Net (12.4m x 3.2m)', risk: '94 / 100', act: 'AUV Winch Recovery Mission' },
    { p: 'P2', loc: 'Sector 15 - Retail Promenade', domain: 'LAND', waste: 'Commercial Polymers', risk: '82 / 100', act: 'EV Scout Interception' },
    { p: 'P2', loc: 'Mahim Creek Inflow Boom #3', domain: 'WATER', waste: 'Floating Plastic Cluster', risk: '78 / 100', act: 'Trash Skimmer Deployment' },
  ];

  priorities.forEach((item) => {
    doc.setFillColor(item.p === 'P1' ? 254 : 248, item.p === 'P1' ? 242 : 250, item.p === 'P1' ? 242 : 252);
    doc.roundedRect(14, y, pageWidth - 28, 9, 1.5, 1.5, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(14, y, pageWidth - 28, 9, 1.5, 1.5, 'D');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(item.p === 'P1' ? 225 : 2, item.p === 'P1' ? 29 : 132, item.p === 'P1' ? 72 : 199);
    doc.text(`[${item.p}]`, 18, y + 6);

    doc.setTextColor(15, 23, 42);
    doc.text(`${item.loc} (${item.domain})`, 28, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 116, 139);
    doc.text(item.waste, 105, y + 6);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(item.p === 'P1' ? 225 : 15, item.p === 'P1' ? 29 : 23, item.p === 'P1' ? 72 : 42);
    doc.text(`Risk: ${item.risk}`, 155, y + 6);
    y += 11;
  });

  // ==========================================
  // PAGE 4: ONEEARTH IMPACT & VERIFICATION
  // ==========================================
  doc.addPage();
  drawPageHeader(4, 'OneEarth Impact & Verification');

  y = 34;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('OneEarth Environmental Impact & Technical Integrity', 14, y);
  y += 12;

  const impactBlocks = [
    {
      title: 'Landfill Diversion & Physical Conservation',
      text: 'By enforcing continuous optical and acoustic material accounting, 884 kg of prime secondary raw materials were redirected away from open municipal landfills and ocean trenches directly into certified closed-loop manufacturing channels.'
    },
    {
      title: 'False Positive Rejection & Sonar AI Integrity',
      text: 'Using multi-ping acoustic shadowing and temporal multi-frame validation across consecutive scans, natural seabed features such as coral outcrops and acoustic shadows are rejected with 94%+ precision, avoiding unnecessary dive deployments.'
    },
    {
      title: 'Predictive Scheduling & Dynamic Interception',
      text: 'Predictive time-series forecasting projects weekend waste surges (+18%), automatically rescheduling autonomous collection vehicles 4 hours ahead of expected bin saturation, halting stormwater leakage at its source.'
    }
  ];

  impactBlocks.forEach((b) => {
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(14, y, pageWidth - 28, 28, 2, 2, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(14, y, pageWidth - 28, 28, 2, 2, 'D');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(2, 132, 199);
    doc.text(b.title, 20, y + 8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(doc.splitTextToSize(b.text, pageWidth - 42), 20, y + 15);

    y += 34;
  });

  // Concluding Hackathon Statement
  y += 10;
  doc.setFillColor(240, 249, 255);
  doc.roundedRect(14, y, pageWidth - 28, 30, 2, 2, 'F');
  doc.setDrawColor(186, 230, 253);
  doc.roundedRect(14, y, pageWidth - 28, 30, 2, 2, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(2, 132, 199);
  doc.text('"FROM LAND TO WATER. FROM WASTE TO RESOURCE."', pageWidth / 2, y + 12, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text('We don’t just find waste. We trace it. We recover it. And we estimate what it can become.', pageWidth / 2, y + 20, { align: 'center' });

  // Save PDF
  const filename = compareRecord 
    ? `AquaSentinel_Earth_${compareRecord.shortMonth}_vs_${currentRecord.shortMonth}_${currentRecord.year}.pdf`
    : `AquaSentinel_Earth_Report_${currentRecord.shortMonth}_${currentRecord.year}.pdf`;
  
  doc.save(filename);
}
