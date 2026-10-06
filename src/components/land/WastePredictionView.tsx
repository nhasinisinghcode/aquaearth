import React, { useState } from 'react';
import {
  LineChart,
  Calendar,
  TrendingUp,
  AlertTriangle,
  Clock,
  Sparkles,
  BarChart2
} from 'lucide-react';

interface DailyForecast {
  day: string;
  historicalKg?: number;
  forecastKg?: number;
  polymerFraction: number;
  organicFraction: number;
  metalFraction: number;
}

const PAST_7_DAYS: DailyForecast[] = [
  { day: 'Mon 29 Sep', historicalKg: 154, polymerFraction: 38, organicFraction: 21, metalFraction: 26 },
  { day: 'Tue 30 Sep', historicalKg: 162, polymerFraction: 40, organicFraction: 22, metalFraction: 28 },
  { day: 'Wed 01 Oct', historicalKg: 171, polymerFraction: 43, organicFraction: 23, metalFraction: 31 },
  { day: 'Thu 02 Oct', historicalKg: 168, polymerFraction: 41, organicFraction: 22, metalFraction: 29 },
  { day: 'Fri 03 Oct', historicalKg: 185, polymerFraction: 47, organicFraction: 25, metalFraction: 33 },
  { day: 'Sat 04 Oct', historicalKg: 210, polymerFraction: 54, organicFraction: 28, metalFraction: 38 },
  { day: 'Sun 05 Oct', historicalKg: 224, polymerFraction: 58, organicFraction: 31, metalFraction: 41 },
];

const NEXT_7_DAYS: DailyForecast[] = [
  { day: 'Mon 06 Oct', forecastKg: 176, polymerFraction: 44, organicFraction: 24, metalFraction: 32 },
  { day: 'Tue 07 Oct', forecastKg: 182, polymerFraction: 46, organicFraction: 24, metalFraction: 33 },
  { day: 'Wed 08 Oct', forecastKg: 189, polymerFraction: 47, organicFraction: 25, metalFraction: 34 },
  { day: 'Thu 09 Oct', forecastKg: 195, polymerFraction: 49, organicFraction: 26, metalFraction: 35 },
  { day: 'Fri 10 Oct', forecastKg: 215, polymerFraction: 55, organicFraction: 29, metalFraction: 39 },
  { day: 'Sat 11 Oct', forecastKg: 248, polymerFraction: 64, organicFraction: 34, metalFraction: 45 },
  { day: 'Sun 12 Oct', forecastKg: 262, polymerFraction: 68, organicFraction: 36, metalFraction: 48 },
];

export const WastePredictionView: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState<'PAST_7' | 'NEXT_7'>('NEXT_7');

  const activeData = selectedRange === 'PAST_7' ? PAST_7_DAYS : NEXT_7_DAYS;

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="white-panel p-4 flex flex-wrap items-center justify-between gap-4 border border-slate-200">
        <div>
          <span className="text-[10px] font-mono font-bold text-sky-600 uppercase tracking-wider block">
            Time-Series Environmental Forecasting
          </span>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Predictive Waste Generation & Hotspot Modeling
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Forecasting municipal generation surges, weekend packaging spikes, and proactive hauler dispatch.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedRange('PAST_7')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedRange === 'PAST_7'
                ? 'bg-sky-600 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Past 7 Days Recorded
          </button>
          <button
            onClick={() => setSelectedRange('NEXT_7')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedRange === 'NEXT_7'
                ? 'bg-sky-600 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Next 7 Days Forecast
          </button>
        </div>
      </div>

      {/* Main Grid: Forecast Visualizer + Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left & Center: Bar/Line Projection Chart */}
        <div className="lg:col-span-2 white-panel p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-slate-800 uppercase font-mono">
              {selectedRange === 'PAST_7' ? 'Observed Daily Inflow (kg)' : 'Predicted Daily Generation (kg)'}
            </span>
            <span className="text-[10px] font-mono bg-sky-50 text-sky-700 px-2 py-0.5 rounded font-bold">
              {selectedRange === 'NEXT_7' ? '● +18.4% Weekend Surge Forecast' : 'Verified IoT Weigh-Station'}
            </span>
          </div>

          {/* Chart Canvas Simulation */}
          <div className="h-64 flex items-end justify-between gap-3 pt-6 px-4">
            {activeData.map((d) => {
              const val = (d.forecastKg || d.historicalKg) ?? 0;
              const maxVal = 280;
              const heightPct = (val / maxVal) * 100;
              const isWeekend = d.day.startsWith('Sat') || d.day.startsWith('Sun');

              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold text-slate-700">{val}kg</span>
                  <div className="w-full flex items-end justify-center h-44">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full max-w-[36px] rounded-t transition-all ${
                        isWeekend ? 'bg-rose-500 shadow-sm' : 'bg-sky-600'
                      }`}
                    />
                  </div>
                  <span className={`text-[10px] font-mono ${isWeekend ? 'font-bold text-rose-700' : 'text-slate-500'}`}>
                    {d.day.split(' ')[0]}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-6 text-[11px] font-mono text-slate-600 pt-3 border-t border-slate-100">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-sky-600" />
              <span>Weekday Baseline</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-500" />
              <span>Weekend Peak Hotspot (+22%)</span>
            </span>
          </div>
        </div>

        {/* Right Column: Automated Recommendation & Risk Warnings */}
        <div className="white-panel p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-bold text-slate-800 uppercase font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Predictive Dispatch Directives</span>
            </span>
          </div>

          <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 text-xs text-rose-900 flex flex-col gap-1">
            <div className="flex items-center gap-1.5 font-bold">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
              <span>Weekend Surge Alert: Sat 11 - Sun 12 Oct</span>
            </div>
            <p className="text-[11px] text-rose-800">
              Retail Promenade (Sector 15) and Central Commercial Ward (Sector 12) projected to exceed bin capacity by 14:00 Saturday.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-700 flex flex-col gap-1">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Recommended Interception</span>
            <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600">
              <li>Increase Saturday morning collection frequency by <strong>+33%</strong>.</li>
              <li>Pre-position EV Scout Compactor VEH-01 at Sector 15 hub.</li>
              <li>Activate stormwater culvert trash booms before forecasted Sunday evening precipitation.</li>
            </ul>
          </div>

          <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between font-mono">
            <span>Forecast Confidence:</span>
            <strong>92.8% (LSTM Multi-Variate)</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
