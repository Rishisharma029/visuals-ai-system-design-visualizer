import React from 'react';
import { useUIStore } from '@/app/stores/uiStore';
import { useSimulationStore } from '@/app/stores/simulationStore';
import { useCanvasStore } from '@/app/stores/canvasStore';

import { X, Play, Square, Activity, Gauge } from 'lucide-react';

export const SimulationPanel = () => {
  const { setActivePanel } = useUIStore();
  const { nodes } = useCanvasStore();
  const {
    isSimulating,
    simulationSpeed,
    requestLabel,
    activePackets,
    startSimulation,
    stopSimulation,
    setSimulationSpeed,
  } = useSimulationStore();


  const handleRun = () => {
    if (isSimulating) {
      stopSimulation();
    } else {
      startSimulation(requestLabel);
    }
  };

  const requests = [
    { label: 'GET /api/v1/feed', desc: 'Queries timeline entries and cached feed arrays.' },
    { label: 'POST /api/v1/upload', desc: 'Triggers chunked uploads, writes metadata, queues transcoders.' },
    { label: 'GET /api/v1/search', desc: 'Queries Elasticsearch clusters and returns matches.' },
    { label: 'POST /api/v1/login', desc: 'Validates credentials and issues OAuth / JWT keys.' },
  ];

  const hasNodes = nodes.length > 0;

  return (
    <div className="w-80 xl:w-96 border-l border-white/[0.06] bg-[#07090f] flex flex-col h-full overflow-hidden text-slate-200 select-none">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-blue-500" />
          <h3 className="font-bold text-white">Simulation Controls</h3>
        </div>
        <button
          onClick={() => setActivePanel('none')}
          aria-label="Close"
          className="p-1.5 rounded-lg hover:bg-slate-900 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Core Trigger */}
        <div className="space-y-3">
          <button
            onClick={handleRun}
            disabled={!hasNodes}
            className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-white transition-all shadow-lg ${
              isSimulating
                ? 'bg-red-600 hover:bg-red-700 shadow-red-900/10'
                : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/10 disabled:opacity-40 disabled:cursor-not-allowed'
            }`}
          >
            {isSimulating ? (
              <>
                <Square className="h-4 w-4 fill-current" />
                <span>Stop Traffic Flow</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" />
                <span>Start Traffic Flow</span>
              </>
            )}
          </button>
          {!hasNodes && (
            <p className="text-[10px] text-red-400 text-center">Drag components onto canvas to activate.</p>
          )}
        </div>

        {/* Speed Controls */}
        <div className="space-y-2.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Simulation Speed
          </label>
          <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800">
            {(['slow', 'normal', 'fast'] as const).map((speed) => (
              <button
                key={speed}
                onClick={() => setSimulationSpeed(speed)}
                className={`py-1.5 rounded text-xs font-semibold capitalize transition-all ${
                  simulationSpeed === speed
                    ? 'bg-slate-800 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {speed}
              </button>
            ))}
          </div>
        </div>

        {/* Request Templates */}
        <div className="space-y-2.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Request Templates
          </label>
          <div className="space-y-2">
            {requests.map((req) => (
              <button
                key={req.label}
                onClick={() => startSimulation(req.label)}
                disabled={isSimulating}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  requestLabel === req.label
                    ? 'bg-slate-900 border-blue-500/80 text-white'
                    : 'bg-slate-900/40 border-slate-800 text-slate-300 hover:bg-slate-900 hover:border-slate-700'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <p className="text-xs font-bold font-mono">{req.label}</p>
                <p className="text-[10px] text-slate-400 mt-1 leading-normal">{req.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Real-time stats */}
        {isSimulating && (
          <div className="p-4 rounded-xl border border-blue-950 bg-blue-950/20 space-y-3 animate-pulse">
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
              <Gauge className="h-3.5 w-3.5" />
              Live Stats
            </h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Active Packets</p>
                <p className="font-bold text-white mt-0.5">{activePackets.length}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Estimated Latency</p>
                <p className="font-bold text-emerald-400 mt-0.5">
                  {simulationSpeed === 'fast' ? '~15ms' : simulationSpeed === 'slow' ? '~180ms' : '~65ms'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimulationPanel;
