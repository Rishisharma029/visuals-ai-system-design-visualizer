import React from 'react';
import { useUIStore } from '@/app/stores/uiStore';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { useFailureMode } from '@/app/hooks/useFailureMode';
import { componentDatabase } from '@/app/data/components';
import { X, Flame, AlertOctagon, Heart, RefreshCw } from 'lucide-react';

export const FailurePanel = () => {
  const { setActivePanel } = useUIStore();
  const { nodes } = useCanvasStore();
  const { failedNodeIds, degradedNodeIds, toggleFailure, clearFailures, impacts } = useFailureMode();

  const handleToggle = (nodeId: string) => {
    toggleFailure(nodeId);
  };

  const hasFailures = failedNodeIds.length > 0;
  const hasNodes = nodes.length > 0;

  return (
    <div className="w-80 xl:w-96 border-l border-white/[0.06] bg-[#07090f] flex flex-col h-full overflow-hidden text-slate-200 select-none">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="h-5 w-5 text-rose-500 animate-pulse" />
          <h3 className="font-bold text-white">Chaos Failure Mode</h3>
        </div>
        <button
          onClick={() => setActivePanel('none')}
          className="p-1.5 rounded-lg hover:bg-slate-900 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Core Description */}
        <div className="space-y-2">
          <p className="text-xs text-slate-400 leading-normal">
            Simulate service outages to test system resilience. Turning off components calculates cascading impacts on downstream dependencies.
          </p>
          {hasFailures && (
            <button
              onClick={clearFailures}
              className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold border border-emerald-900 bg-emerald-950/20 text-emerald-400 hover:bg-emerald-950/30 transition-all"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Restore All Systems</span>
            </button>
          )}
        </div>

        {/* Node Outage Toggle List */}
        <div className="space-y-2.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Components Status
          </label>
          
          {!hasNodes ? (
            <p className="text-xs text-slate-500 italic p-3 text-center bg-slate-900/20 border border-slate-900/50 rounded-lg">
              No components on canvas.
            </p>
          ) : (
            <div className="space-y-2">
              {nodes.map((node) => {
                const comp = componentDatabase[node.data.componentType];
                const isFailed = failedNodeIds.includes(node.id);
                const isDegraded = degradedNodeIds.includes(node.id);

                return (
                  <div
                    key={node.id}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-slate-900 bg-slate-900/20"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-base shrink-0">{comp?.icon || '⚙️'}</span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-200 truncate">{node.data.label}</p>
                        <p className="text-[9px] text-slate-500 capitalize">{comp?.name}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleToggle(node.id)}
                      className={`text-[10px] font-bold px-2 py-1 rounded border transition-all ${
                        isFailed
                          ? 'bg-rose-950/50 border-rose-900 text-rose-400'
                          : isDegraded
                          ? 'bg-amber-950/20 border-amber-900 text-amber-500'
                          : 'bg-emerald-950/20 border-emerald-900 text-emerald-500 hover:bg-emerald-950/40'
                      }`}
                    >
                      {isFailed ? 'FAILED' : isDegraded ? 'DEGRADED' : 'ONLINE'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Failure Impact Report */}
        {hasFailures && impacts.length > 0 && (
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Failure Impact Report
            </label>
            
            <div className="space-y-3">
              {impacts.map((imp, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg border text-xs space-y-2 ${
                    imp.severity === 'critical'
                      ? 'border-red-950 bg-red-950/10'
                      : imp.severity === 'high'
                      ? 'border-orange-950 bg-orange-950/10'
                      : 'border-slate-800 bg-slate-900/20'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <AlertOctagon className={`h-3.5 w-3.5 shrink-0 ${
                      imp.severity === 'critical' ? 'text-red-500' : 'text-orange-500'
                    }`} />
                    <p className="font-bold text-slate-100">{imp.metric}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-[10px] py-1 border-y border-slate-900 text-slate-400">
                    <div>
                      <p className="text-slate-500 font-medium">Before Outage</p>
                      <p className="font-bold text-slate-300 mt-0.5">{imp.before}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 font-medium font-bold">After Outage</p>
                      <p className={`font-bold mt-0.5 ${
                        imp.severity === 'critical' ? 'text-red-400 font-bold' : 'text-orange-400'
                      }`}>{imp.after}</p>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-300 leading-normal">{imp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Systems Operational state */}
        {!hasFailures && hasNodes && (
          <div className="flex flex-col items-center justify-center py-6 text-slate-500 text-center space-y-2 border border-dashed border-slate-800 rounded-xl bg-slate-900/10">
            <Heart className="h-6 w-6 text-emerald-500 animate-pulse" />
            <div>
              <p className="text-xs font-semibold text-slate-400">All Systems Operational</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Click Simulate Failure on any component.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FailurePanel;
