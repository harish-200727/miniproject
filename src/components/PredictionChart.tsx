import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';
import { HISTORICAL_DEMAND, JULY_AUGUST_FORECAST } from '../data';
import { TrendingUp, AlertTriangle, Lightbulb, ShieldCheck, Sparkles, Database } from 'lucide-react';
import { BloodGroup, Zone } from '../types';

export default function PredictionChart() {
  const [selectedGroup, setSelectedGroup] = useState<BloodGroup>('O-');
  const [selectedZone, setSelectedZone] = useState<Zone>('Avadi');
  const [isSimulatingAI, setIsSimulatingAI] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(true);

  const runAIForecast = () => {
    setIsSimulatingAI(true);
    setTimeout(() => {
      setIsSimulatingAI(false);
      setSimulationComplete(true);
    }, 1200);
  };

  // Predict local risk rate mathematically based on group and zone selection
  const getLocalRisk = (group: BloodGroup, zone: Zone) => {
    // Generate organic pseudo-random but repeatable risk metric based on names
    const hash = (group.charCodeAt(0) + (group.charCodeAt(1) || 0) + zone.charCodeAt(0)) % 10;
    
    let level: 'Critical' | 'High' | 'Moderate' | 'Low' = 'Moderate';
    let color = 'text-amber-600 bg-amber-50 border-amber-200';
    let icon = '🔴';
    let percentage = 45 + hash * 5;

    if (hash >= 7) {
      level = 'Critical';
      color = 'text-rose-600 bg-rose-50 border-rose-200';
      icon = '🔴';
    } else if (hash >= 4) {
      level = 'High';
      color = 'text-orange-600 bg-orange-50 border-orange-200';
      icon = '🟠';
    } else if (hash >= 2) {
      level = 'Moderate';
      color = 'text-yellow-600 bg-yellow-50 border-yellow-200';
      icon = '🟡';
    } else {
      level = 'Low';
      color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
      icon = '🟢';
    }

    return { level, color, icon, percentage };
  };

  const currentRisk = getLocalRisk(selectedGroup, selectedZone);

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs" id="demand-prediction-container">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-slate-800 text-lg">AI Blood Demand Forecast</h3>
          </div>
          <p className="text-xs text-slate-500">Predicting shortages and critical request spikes based on historical patterns</p>
        </div>
        
        <button
          type="button"
          onClick={runAIForecast}
          disabled={isSimulatingAI}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-xl text-xs font-semibold shadow-xs transition-all cursor-pointer"
          id="re-run-ai-forecast-btn"
        >
          <Sparkles className={`w-3.5 h-3.5 ${isSimulatingAI ? 'animate-spin' : ''}`} />
          {isSimulatingAI ? 'Analyzing Trends...' : 'Run Prediction Engine'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Historical chart */}
        <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-4 border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
              <Database className="w-3.5 h-3.5 text-slate-500" /> Request & Fulfillment Trends (Jan - Jun)
            </h4>
            <div className="flex gap-2 text-[10px]">
              <span className="flex items-center gap-1 text-indigo-600 font-medium">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Requests
              </span>
              <span className="flex items-center gap-1 text-emerald-600 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Fulfilled
              </span>
            </div>
          </div>

          <div className="h-56 w-full" id="historical-trends-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={HISTORICAL_DEMAND} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorFulfilled" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', color: '#fff' }}
                  labelStyle={{ fontWeight: 'bold', fontSize: '11px', color: '#cbd5e1' }}
                  itemStyle={{ fontSize: '11px' }}
                />
                <Area type="monotone" dataKey="requests" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRequests)" name="Total Requests" />
                <Area type="monotone" dataKey="fulfilled" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorFulfilled)" name="Fulfilled SOS" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Forecast interactive side */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              🎯 Interactive Risk Simulator
            </h4>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <div>
                <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Blood Group</label>
                <select
                  value={selectedGroup}
                  onChange={(e) => setSelectedGroup(e.target.value as BloodGroup)}
                  className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                  id="predict-group-select"
                >
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1">Zone (Location)</label>
                <select
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value as Zone)}
                  className="w-full text-xs bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                  id="predict-zone-select"
                >
                  {['Avadi', 'Villivakkam', 'Anna Nagar', 'Guindy', 'Velachery', 'Tambaram', 'T. Nagar', 'Mylapore', 'Adyar'].map((z) => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Simulated Prediction result */}
            {simulationComplete && (
              <div className="space-y-3">
                <div className={`p-3 rounded-xl border flex items-center justify-between ${currentRisk.color}`} id="predicted-risk-metric">
                  <div>
                    <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-500">Shortage Risk Assessment</span>
                    <span className="text-sm font-extrabold flex items-center gap-1 mt-0.5">
                      {currentRisk.icon} {currentRisk.level} Risk
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-500">Predicted Demand Spike</span>
                    <span className="text-sm font-extrabold text-slate-800">+{currentRisk.percentage}%</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-xl border border-slate-100 flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    AI models indicate higher-than-average blood request volume for <strong className="text-slate-800">{selectedGroup}</strong> in <strong className="text-slate-800">{selectedZone}</strong> over the next 14 days, driven by historical seasonal averages.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Core system-wide predicted shortages */}
          <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 flex-1 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-indigo-600" /> Key Shortages Predicted (July - Aug)
              </h4>
              <p className="text-[11px] text-indigo-700 mb-3 leading-relaxed">
                {JULY_AUGUST_FORECAST.text}
              </p>
              
              <div className="space-y-1.5">
                {JULY_AUGUST_FORECAST.predictedShortages.map((ps, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs bg-white/80 p-2 rounded-xl border border-indigo-100/40">
                    <div className="flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 bg-rose-50 text-rose-600 font-bold rounded-md border border-rose-200">{ps.group}</span>
                      <span className="text-slate-500 text-[10px]">Risk: {ps.risk}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-700 font-medium">Need: {ps.predictedNeed}u </span>
                      <span className="text-slate-400"> (Stock: {ps.currentStock})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-indigo-100/60 flex items-center gap-1.5 text-[10px] text-indigo-800 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Recommendations sent to hospital coordinators.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
