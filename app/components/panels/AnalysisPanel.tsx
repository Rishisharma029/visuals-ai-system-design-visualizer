import React from 'react';
import { useUIStore } from '@/app/stores/uiStore';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { analyzeArchitecture } from '@/app/lib/analysis/analyzer';
import { X, ShieldAlert, Award, ChevronRight, CheckCircle2, ShieldAlert as AlertTriangle } from 'lucide-react';

export const AnalysisPanel = () => {
  const { setActivePanel } = useUIStore();
  const { nodes, edges, selectNode } = useCanvasStore();

  const report = analyzeArchitecture(nodes, edges);
  const { issues, score, suggestions } = report;

  const getScoreColor = (val: number) => {
    if (val >= 85) return 'text-emerald-400';
    if (val >= 65) return 'text-amber-500';
    return 'text-rose-500';
  };

  const getScoreBorderColor = (val: number) => {
    if (val >= 85) return 'border-emerald-500/30 bg-emerald-500/5';
    if (val >= 65) return 'border-amber-500/30 bg-amber-500/5';
    return 'border-rose-500/30 bg-rose-500/5';
  };

  const hasNodes = nodes.length > 0;

  return (
    <div className="w-80 xl:w-96 border-l border-white/[0.06] bg-[#07090f] flex flex-col h-full overflow-hidden text-slate-200 select-none">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-500" />
          <h3 className="font-bold text-white">System Architecture Scan</h3>
        </div>
        <button
          onClick={() => setActivePanel('none')}
          className="p-1.5 rounded-lg hover:bg-slate-900 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Core grade representation */}
        {!hasNodes ? (
          <p className="text-xs text-slate-500 italic p-3 text-center bg-slate-900/20 border border-slate-900/50 rounded-lg">
            No components on canvas. Drag components and connect them to scan your system.
          </p>
        ) : (
          <div className="space-y-5">
            {/* Overall Rating Circle Card */}
            <div className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center space-y-2 ${getScoreBorderColor(score.overall)}`}>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Scalability Rating</p>
              
              <div className="relative flex items-center justify-center">
                <span className={`text-4xl font-extrabold font-mono ${getScoreColor(score.overall)}`}>
                  {score.overall}
                </span>
                <span className="text-slate-500 text-xs font-bold font-mono ml-0.5">/100</span>
              </div>

              <p className="text-[10px] text-slate-500 leading-normal">
                Based on active redundancy, caching layers, and single points of failure.
              </p>
            </div>

            {/* Sub score dimensions */}
            <div className="space-y-2.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Grading Dimensions
              </label>

              <div className="grid grid-cols-2 gap-2 text-[10px]">
                {[
                  { label: 'Fault Tolerance', val: score.faultTolerance },
                  { label: 'Availability', val: score.availability },
                  { label: 'Redundancy', val: score.redundancy },
                  { label: 'Scalability', val: score.scalability },
                  { label: 'Performance', val: score.performance },
                  { label: 'Security', val: score.security },
                ].map((dim) => (
                  <div key={dim.label} className="p-2 rounded bg-slate-900 border border-slate-800">
                    <p className="text-slate-400 font-semibold">{dim.label}</p>
                    <p className={`font-bold mt-1 text-xs font-mono ${getScoreColor(dim.val)}`}>
                      {dim.val}%
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Issues checklist */}
            <div className="space-y-2.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Design Issues ({issues.length})
              </label>

              {issues.length === 0 ? (
                <div className="flex items-center gap-2 p-3 rounded-lg border border-emerald-950 bg-emerald-950/20 text-emerald-400 text-xs">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <p className="font-semibold">No architectural flaws detected!</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {issues.map((issue) => (
                    <div
                      key={issue.id}
                      onClick={() => issue.affectedNodes[0] && selectNode(issue.affectedNodes[0])}
                      className={`p-3 rounded-lg border text-xs space-y-1.5 cursor-pointer hover:border-slate-700 transition-all ${
                        issue.severity === 'critical'
                          ? 'border-red-950 bg-red-950/10 hover:bg-red-950/20'
                          : issue.severity === 'warning'
                          ? 'border-amber-950 bg-amber-950/10 hover:bg-amber-950/20'
                          : 'border-slate-800 bg-slate-900/20 hover:bg-slate-900/30'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold">
                        <AlertTriangle className={`h-3.5 w-3.5 shrink-0 ${
                          issue.severity === 'critical' ? 'text-red-500' : 'text-amber-500'
                        }`} />
                        <p className="text-slate-200">{issue.title}</p>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        {issue.description}
                      </p>
                      {issue.affectedNodes.length > 0 && (
                        <p className="text-[9px] text-blue-400 underline font-semibold flex items-center">
                          Inspect affected nodes
                          <ChevronRight className="h-2.5 w-2.5 ml-0.5" />
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Improvement Suggestions */}
            {suggestions.length > 0 && (
              <div className="space-y-2.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                  How to Improve
                </label>
                <ul className="space-y-1.5 text-[10px] text-slate-400">
                  {suggestions.map((sug, i) => (
                    <li key={i} className="flex items-start gap-1.5 leading-normal">
                      <span className="text-slate-500 mt-0.5">•</span>
                      <span>{sug}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisPanel;
