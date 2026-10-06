import React, { useState, useEffect } from 'react';
import { 
  MissionScenario, 
  AnomalyItem, 
  AUVTelemetry,
  MissionEvent 
} from './types/survey';
import { EarthModule } from './types/earth';
import { simulationEngine } from './simulation/surveySimulationEngine';

// Header & Unified Navigation
import { HeaderHUD } from './components/layout/HeaderHUD';
import { EarthNav } from './components/layout/EarthNav';
import { QuickControls } from './components/layout/QuickControls';
import { AnomalyAlertBanner } from './components/detection/AnomalyAlertBanner';

// Modules
import { OverviewDashboard } from './components/overview/OverviewDashboard';
import { LandWasteView } from './components/land/LandWasteView';
import { CollectionManagementView } from './components/land/CollectionManagementView';
import { WasteClassificationView } from './components/land/WasteClassificationView';
import { WastePredictionView } from './components/land/WastePredictionView';
import { EnvironmentalGisMap } from './components/gis/EnvironmentalGisMap';
import { WaterMonitoringView } from './components/water/WaterMonitoringView';
import { CleanupPlannerView } from './components/planner/CleanupPlannerView';
import { MaterialRecoveryEngineView } from './components/recovery/MaterialRecoveryEngineView';
import { AnalyticsDashboardView } from './components/analytics/AnalyticsDashboardView';
import { ReportsCenterView } from './components/reports/ReportsCenterView';

// Existing Underwater & Sonar Components (SIH Core Integration)
import { Underwater3DScene } from './components/underwater/Underwater3DScene';
import { SonarWaterfall } from './components/sonar/SonarWaterfall';
import { SonarAcousticHUD } from './components/sonar/SonarAcousticHUD';
import { Globe3DView } from './components/globe/Globe3DView';
import { SurveyMapView } from './components/map/SurveyMapView';
import { UnifiedSafetyPanel } from './components/safety/UnifiedSafetyPanel';
import { MissionTimeline } from './components/timeline/MissionTimeline';

// Modals
import { OperatorDecisionModal } from './components/detection/OperatorDecisionModal';
import { MultiFrameReviewModal } from './components/detection/MultiFrameReviewModal';
import { InfoModal } from './components/layout/InfoModal';

export const App: React.FC = () => {
  const [telemetry, setTelemetry] = useState<AUVTelemetry>(simulationEngine.getTelemetry());
  const [scenario, setScenario] = useState<MissionScenario>(simulationEngine.getScenario());
  const [events, setEvents] = useState<MissionEvent[]>(simulationEngine.getEvents());
  const [detectedAnomalies, setDetectedAnomalies] = useState<AnomalyItem[]>(simulationEngine.getDetectedAnomalies());
  const [activeAnomaly, setActiveAnomaly] = useState<AnomalyItem | null>(simulationEngine.getActiveAnomaly());
  const [isRunning, setIsRunning] = useState<boolean>(simulationEngine.getIsRunning());
  const [speed, setSpeed] = useState<number>(simulationEngine.getSpeed());
  const [progress, setProgress] = useState<number>(simulationEngine.getProgress());

  // Unified Earth Navigation (12 Modules)
  const [activeModule, setActiveModule] = useState<EarthModule>('OVERVIEW');

  // Modals
  const [isDecisionOpen, setIsDecisionOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [selectedAnomalyForModal, setSelectedAnomalyForModal] = useState<AnomalyItem | null>(null);

  useEffect(() => {
    const unsubscribe = simulationEngine.subscribe(() => {
      setTelemetry({ ...simulationEngine.getTelemetry() });
      setScenario(simulationEngine.getScenario());
      setEvents([...simulationEngine.getEvents()]);
      setDetectedAnomalies([...simulationEngine.getDetectedAnomalies()]);
      setActiveAnomaly(simulationEngine.getActiveAnomaly());
      setIsRunning(simulationEngine.getIsRunning());
      setSpeed(simulationEngine.getSpeed());
      setProgress(simulationEngine.getProgress());
    });
    return unsubscribe;
  }, []);

  const handleSelectScenario = (sc: MissionScenario) => {
    simulationEngine.initScenario(sc);
  };

  const handleOpenDecisionFor = (anomaly: AnomalyItem) => {
    setSelectedAnomalyForModal(anomaly);
    setIsDecisionOpen(true);
  };

  const handleOpenReviewFor = (anomaly: AnomalyItem) => {
    setSelectedAnomalyForModal(anomaly);
    setIsReviewOpen(true);
  };

  const currentModalAnomaly = selectedAnomalyForModal || activeAnomaly || detectedAnomalies[0];

  return (
    <div className="min-h-screen flex flex-col p-3 md:p-5 gap-3 max-w-[1680px] mx-auto bg-[#f8fcfe]">
      {/* 1. Header HUD with AquaSentinel Earth Branding & Sensor Readouts */}
      <HeaderHUD
        telemetry={telemetry}
        currentScenario={scenario}
        onSelectScenario={handleSelectScenario}
        onOpenInfo={() => setIsInfoOpen(true)}
      />

      {/* 2. Unified 12-Module Ribbon Navigation */}
      <EarthNav
        activeModule={activeModule}
        onSelectModule={(mod) => setActiveModule(mod)}
        marineDetectionsCount={detectedAnomalies.length}
        unresolvedAlertCount={activeAnomaly && activeAnomaly.operatorDecision === 'PENDING' ? 1 : 0}
      />

      {/* 3. Transport Simulation Controls (Active for live simulation / missions) */}
      <QuickControls
        isRunning={isRunning}
        speed={speed}
        progress={progress}
        onTogglePlay={() => (isRunning ? simulationEngine.pause() : simulationEngine.play())}
        onReset={() => simulationEngine.reset()}
        onSpeedChange={(s) => simulationEngine.setSpeed(s)}
        onProgressSeek={(p) => simulationEngine.setProgress(p)}
      />

      {/* 4. Contextual Anomaly Alert Banner */}
      {activeAnomaly && (
        <AnomalyAlertBanner
          anomaly={activeAnomaly}
          telemetry={telemetry}
          onOpenDecision={() => handleOpenDecisionFor(activeAnomaly)}
          onOpenReview={() => handleOpenReviewFor(activeAnomaly)}
        />
      )}

      {/* 5. Main Hero Viewport Switching across 12 Modules */}
      <main className="flex-1 flex flex-col gap-3">
        {/* MODULE 1: OVERVIEW DASHBOARD */}
        {activeModule === 'OVERVIEW' && (
          <OverviewDashboard onNavigateModule={(m) => setActiveModule(m)} />
        )}

        {/* MODULE 2: LAND WASTE INTELLIGENCE */}
        {activeModule === 'LAND_WASTE' && (
          <LandWasteView />
        )}

        {/* MODULE 3: COLLECTION INTELLIGENCE & ROUTE OPTIMIZATION */}
        {activeModule === 'COLLECTION' && (
          <CollectionManagementView />
        )}

        {/* MODULE 4: AI WASTE CLASSIFICATION */}
        {activeModule === 'CLASSIFICATION' && (
          <WasteClassificationView />
        )}

        {/* MODULE 5: PREDICTIVE WASTE GENERATION */}
        {activeModule === 'PREDICTION' && (
          <WastePredictionView />
        )}

        {/* MODULE 6: ENVIRONMENTAL GIS MAP */}
        {activeModule === 'GIS_MAP' && (
          <div className="flex flex-col gap-3">
            <EnvironmentalGisMap
              onSelectZone={() => setActiveModule('COLLECTION')}
              onSelectAlert={() => setActiveModule('LAND_WASTE')}
            />
          </div>
        )}

        {/* MODULE 7: WATER MONITORING & RUNOFF PATHWAY */}
        {activeModule === 'WATER_MONITORING' && (
          <WaterMonitoringView />
        )}

        {/* MODULE 8: UNDERWATER MISSION (AUV 3D Scene + Sonar Waterfall + Acoustic HUD) */}
        {activeModule === 'UNDERWATER_MISSION' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <div className="lg:col-span-2 flex flex-col gap-3">
              <Underwater3DScene
                telemetry={telemetry}
                scenario={scenario}
                activeAnomaly={activeAnomaly}
                onOpenDecisionModal={() => activeAnomaly && handleOpenDecisionFor(activeAnomaly)}
              />
              <SonarWaterfall
                telemetry={telemetry}
                activeAnomaly={activeAnomaly}
                onOpenDecision={() => activeAnomaly && handleOpenDecisionFor(activeAnomaly)}
                onOpenReview={() => activeAnomaly && handleOpenReviewFor(activeAnomaly)}
              />
              <SonarAcousticHUD telemetry={telemetry} activeAnomaly={activeAnomaly} />
            </div>
            <div className="flex flex-col gap-3">
              <UnifiedSafetyPanel
                telemetry={telemetry}
                activeAnomaly={activeAnomaly}
                detectedAnomalies={detectedAnomalies}
                onOpenDecisionModal={() => activeAnomaly && handleOpenDecisionFor(activeAnomaly)}
              />
              <SurveyMapView
                telemetry={telemetry}
                scenario={scenario}
                detectedAnomalies={detectedAnomalies}
                onSelectAnomaly={(a) => handleOpenDecisionFor(a)}
              />
              <MissionTimeline events={events} />
            </div>
          </div>
        )}

        {/* MODULE 9: CLEANUP PLANNER */}
        {activeModule === 'CLEANUP_PLANNER' && (
          <CleanupPlannerView />
        )}

        {/* MODULE 10: RECOVERY & RECYCLING (AI Material Recovery Engine) */}
        {activeModule === 'RECOVERY_RECYCLING' && (
          <MaterialRecoveryEngineView />
        )}

        {/* MODULE 11: ANALYTICS & FALSE POSITIVE METRICS */}
        {activeModule === 'ANALYTICS' && (
          <AnalyticsDashboardView />
        )}

        {/* MODULE 12: REPORTS & INTELLIGENCE CENTER (PDF & Excel Exports) */}
        {activeModule === 'REPORTS' && (
          <ReportsCenterView />
        )}
      </main>

      {/* Decision & Verification Modals */}
      {currentModalAnomaly && (
        <OperatorDecisionModal
          anomaly={currentModalAnomaly}
          isOpen={isDecisionOpen}
          onClose={() => setIsDecisionOpen(false)}
        />
      )}

      {currentModalAnomaly && (
        <MultiFrameReviewModal
          anomaly={currentModalAnomaly}
          isOpen={isReviewOpen}
          onClose={() => setIsReviewOpen(false)}
        />
      )}

      <InfoModal
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
      />
    </div>
  );
};
