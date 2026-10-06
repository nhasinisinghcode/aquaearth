import React, { useState } from 'react';
import {
  ListOrdered,
  MapPin,
  ShieldAlert,
  ArrowRight,
  CheckCircle,
  Truck,
  Anchor,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { UNIFIED_CLEANUP_TASKS } from '../../data/landWasteData';
import { UnifiedCleanupTask } from '../../types/earth';

export const CleanupPlannerView: React.FC = () => {
  const [tasks, setTasks] = useState<UnifiedCleanupTask[]>(UNIFIED_CLEANUP_TASKS);
  const [selectedTask, setSelectedTask] = useState<UnifiedCleanupTask>(UNIFIED_CLEANUP_TASKS[0]);

  const handleResolveTask = (taskId: string) => {
    setTasks(prev =>
      prev.map(t => t.id === taskId ? { ...t, status: 'COMPLETED' } : t)
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="white-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-200">
        <div>
          <span className="text-[10px] font-mono font-bold text-sky-600 uppercase tracking-wider block">
            Integrated Emergency Response & Resource Scheduling
          </span>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Unified Smart Cleanup Prioritization Engine
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Simultaneously prioritizing municipal land bin overflows (P1) and critical marine ghost net recoveries (P1) into one coordinated queue.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-800 text-xs font-mono font-bold">
            2 Critical P1 Interceptions Active
          </span>
        </div>
      </div>

      {/* Main Grid: Priority Ranking Table + Task Inspection */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left & Center: Prioritized Tasks Table */}
        <div className="lg:col-span-2 white-panel p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-slate-800 uppercase font-mono">
              Unified Prioritization Queue (P1 → P4)
            </span>
            <span className="text-[10px] font-mono text-slate-400">Multi-Domain Dispatch</span>
          </div>

          <div className="flex flex-col gap-2">
            {tasks.map((task) => {
              const isSelected = selectedTask.id === task.id;
              const isP1 = task.priorityRank === 'P1';
              const isDone = task.status === 'COMPLETED';

              return (
                <button
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className={`p-3 rounded-lg border text-left flex items-center justify-between gap-3 transition-all ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50/70 shadow-sm'
                      : 'border-slate-200 hover:bg-slate-50'
                  } ${isDone ? 'opacity-60 bg-slate-50' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold ${
                        isP1 ? 'bg-rose-600 text-white shadow-sm' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {task.priorityRank}
                    </span>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">{task.locationName}</span>
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-slate-100 text-slate-600">
                          {task.domain}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">{task.wasteType}</p>
                    </div>
                  </div>

                  <div className="text-right font-mono">
                    <span className="text-xs font-black text-rose-600 block">Risk: {task.riskScore}/100</span>
                    <span className="text-[10px] text-slate-400">{task.estimatedMassKg} kg</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Task Detail & Asset Dispatch */}
        <div className="white-panel p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
              <span className="text-[10px] font-mono font-bold text-sky-600 uppercase">
                Task Dispatch Controller
              </span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                selectedTask.priorityRank === 'P1' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-700'
              }`}>
                {selectedTask.priorityRank} Priority
              </span>
            </div>

            <h3 className="text-base font-black text-slate-900 mb-1">{selectedTask.locationName}</h3>
            <span className="text-xs font-bold text-sky-700 block mb-3 font-mono">Domain: {selectedTask.domain} STREAM</span>

            <div className="space-y-2 text-xs font-mono mb-4">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">ASSIGNED RECOVERY ASSET</span>
                <strong className="text-slate-900">{selectedTask.assignedAsset}</strong>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">DEBRIS COMPOSITION</span>
                <strong className="text-slate-800">{selectedTask.wasteType} ({selectedTask.estimatedMassKg} kg)</strong>
              </div>

              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 block text-[10px]">TACTICAL RECOMMENDATION</span>
                <p className="text-[11px] text-slate-700 font-sans mt-0.5">{selectedTask.recommendedAction}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
            {selectedTask.status !== 'COMPLETED' ? (
              <button
                onClick={() => handleResolveTask(selectedTask.id)}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs uppercase flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Mark Recovery Mission Completed</span>
              </button>
            ) : (
              <span className="w-full py-2 bg-slate-100 text-slate-500 rounded-lg font-bold text-xs text-center block">
                ✓ Mission Resolved & Logged in Audit
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
