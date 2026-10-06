import React, { useState } from 'react';
import {
  Upload,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Recycle,
  ShieldAlert,
  Image,
  RefreshCw
} from 'lucide-react';
import { WasteCategory } from '../../types/earth';
import { INITIAL_RECOVERY_PROFILES } from '../../data/recoveryProfiles';

interface SampleItem {
  id: string;
  name: string;
  category: WasteCategory;
  confidence: number;
  quantityEst: string;
  processing: string;
  risk: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  icon: string;
  previewColor: string;
}

const SAMPLE_ITEMS: SampleItem[] = [
  {
    id: 'SMPL-01',
    name: 'PET Beverage Bottles & Caps',
    category: 'PLASTIC',
    confidence: 96.4,
    quantityEst: '45.2 kg',
    processing: 'Mechanical Shredding & Pelletizing',
    risk: 'MEDIUM',
    icon: '🥤',
    previewColor: 'from-sky-100 to-blue-200'
  },
  {
    id: 'SMPL-02',
    name: 'Monofilament Fishing Net & Rope',
    category: 'GHOST_NET',
    confidence: 94.2,
    quantityEst: '82.0 kg',
    processing: 'Nylon-6 Chemical Depolymerization',
    risk: 'CRITICAL',
    icon: '🕸️',
    previewColor: 'from-rose-100 to-amber-200'
  },
  {
    id: 'SMPL-03',
    name: 'Aluminum Cans & Sheet Offcuts',
    category: 'METAL',
    confidence: 98.1,
    quantityEst: '28.5 kg',
    processing: 'Induction Furnace Smelting',
    risk: 'LOW',
    icon: '🥫',
    previewColor: 'from-slate-200 to-zinc-300'
  },
  {
    id: 'SMPL-04',
    name: 'Corrugated Shipping Cartons',
    category: 'PAPER',
    confidence: 92.5,
    quantityEst: '62.0 kg',
    processing: 'Hydro-pulper Pulp Reconstitution',
    risk: 'LOW',
    icon: '📦',
    previewColor: 'from-amber-100 to-yellow-200'
  },
  {
    id: 'SMPL-05',
    name: 'Beverage Glass Bottles (Mixed Cullet)',
    category: 'GLASS',
    confidence: 97.0,
    quantityEst: '34.0 kg',
    processing: 'Optical Sort & Furnace Remelting',
    risk: 'LOW',
    icon: '🍾',
    previewColor: 'from-emerald-100 to-teal-200'
  },
  {
    id: 'SMPL-06',
    name: 'Discarded Circuit Boards & Power Bricks',
    category: 'E_WASTE',
    confidence: 95.3,
    quantityEst: '14.8 kg',
    processing: 'Hydrometallurgical Precious Metal Recovery',
    risk: 'HIGH',
    icon: '💻',
    previewColor: 'from-indigo-100 to-purple-200'
  }
];

export const WasteClassificationView: React.FC = () => {
  const [selectedSample, setSelectedSample] = useState<SampleItem>(SAMPLE_ITEMS[0]);
  const [isInferencing, setIsInferencing] = useState(false);
  const [activeResult, setActiveResult] = useState<SampleItem | null>(SAMPLE_ITEMS[0]);

  const handleRunInference = (sample: SampleItem) => {
    setSelectedSample(sample);
    setIsInferencing(true);
    setActiveResult(null);

    setTimeout(() => {
      setIsInferencing(false);
      setActiveResult(sample);
    }, 900);
  };

  const activeProfile = activeResult ? INITIAL_RECOVERY_PROFILES[activeResult.category] : null;

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="white-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-200">
        <div>
          <span className="text-[10px] font-mono font-bold text-sky-600 uppercase tracking-wider block">
            Computer Vision Material Recognition
          </span>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            AI Waste Classification & Resource Screening
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Multi-spectral optical image recognition identifying polymer types, fiber degradation, and recovery potentials.
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-mono font-bold">
          ● PROTOTYPE AI CLASSIFIER
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column: Sample Image Picker & Custom Upload Simulator */}
        <div className="white-panel p-4 flex flex-col gap-3">
          <span className="text-xs font-bold text-slate-800 uppercase font-mono border-b border-slate-100 pb-2">
            Select Sample Image or Upload
          </span>

          <div className="grid grid-cols-2 gap-2">
            {SAMPLE_ITEMS.map((s) => (
              <button
                key={s.id}
                onClick={() => handleRunInference(s)}
                className={`p-3 rounded-lg border text-left flex flex-col gap-1 transition-all ${
                  selectedSample.id === s.id
                    ? 'border-sky-500 bg-sky-50/80 shadow-sm'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className={`h-12 w-full rounded-md bg-gradient-to-br ${s.previewColor} flex items-center justify-center text-2xl`}>
                  {s.icon}
                </div>
                <span className="text-xs font-bold text-slate-900 mt-1 truncate">{s.name}</span>
                <span className="text-[10px] font-mono text-slate-500">{s.category}</span>
              </button>
            ))}
          </div>

          {/* Upload Dropzone Simulator */}
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-sky-400 transition-colors cursor-pointer bg-slate-50">
            <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1.5" />
            <span className="text-xs font-bold text-slate-700 block">Upload Field Image</span>
            <span className="text-[10px] text-slate-400">PNG, JPG, TIFF (Up to 25MB)</span>
          </div>
        </div>

        {/* Center & Right Columns: Inference HUD & Recovery Mapping */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          {isInferencing && (
            <div className="white-panel p-12 flex flex-col items-center justify-center gap-3">
              <RefreshCw className="w-8 h-8 text-sky-600 animate-spin" />
              <div className="text-sm font-bold text-slate-800">Running AI Convolutional Classifier...</div>
              <p className="text-xs text-slate-400 font-mono">Analyzing spectral signature, edge textures & density matrix</p>
            </div>
          )}

          {!isInferencing && activeResult && activeProfile && (
            <div className="white-panel p-5 flex flex-col gap-4">
              {/* Classification Result Card */}
              <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-3 gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center text-2xl border border-sky-200">
                    {activeResult.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-sky-600 uppercase">Detected Category</span>
                    <h3 className="text-lg font-black text-slate-900">{activeResult.name}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Confidence</span>
                    <strong className="text-lg font-mono font-black text-emerald-700">{activeResult.confidence}%</strong>
                  </div>
                  <CheckCircle className="w-6 h-6 text-emerald-600" />
                </div>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] font-mono text-slate-400 block">ESTIMATED QUANTITY</span>
                  <strong className="text-slate-900 font-bold">{activeResult.quantityEst}</strong>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] font-mono text-slate-400 block">RECOVERABILITY</span>
                  <strong className="text-sky-700 font-bold">{activeProfile.materialYieldPercent}% Usable Yield</strong>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] font-mono text-slate-400 block">ENVIRONMENTAL RISK</span>
                  <strong className={`font-bold ${activeResult.risk === 'CRITICAL' ? 'text-rose-600' : 'text-amber-600'}`}>
                    {activeResult.risk}
                  </strong>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-[10px] font-mono text-slate-400 block">PROCESSING EFFICIENCY</span>
                  <strong className="text-emerald-700 font-bold">{activeProfile.processingEfficiencyPercent}%</strong>
                </div>
              </div>

              {/* Recommended Processing Pathway */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4">
                <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase block mb-1">
                  Recommended Industrial Treatment
                </span>
                <p className="text-xs font-semibold text-slate-900 mb-2">
                  {activeProfile.primaryRecommendedPathway}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-emerald-200 text-xs">
                  <span className="text-[11px] font-bold text-emerald-900">Output Usability:</span>
                  {activeProfile.potentialUtilization.map((u, idx) => (
                    <span key={idx} className="bg-white px-2 py-0.5 rounded border border-emerald-200 text-emerald-800 text-[11px] font-medium">
                      {u}
                    </span>
                  ))}
                </div>
              </div>

              {/* Explanation Note */}
              <div className="text-[11px] text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <strong>Model Note:</strong> {activeProfile.explanation}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
