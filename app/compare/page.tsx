'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { architectureTemplates } from '@/app/data/templates';
import { compareArchitectures } from '@/app/lib/analysis/compare';
import { GitCompare, Play, CheckCircle, AlertCircle, X, ChevronRight } from 'lucide-react';

export default function ComparePage() {
  const router = useRouter();
  const { loadTemplate } = useCanvasStore();

  const [idA, setIdA] = useState<string>('netflix');
  const [idB, setIdB] = useState<string>('youtube');
  const [compResult, setCompResult] = useState<{ matchScore: number; missingComponents: any[]; missingConnections: string[] } | null>(null);

  const templateA = architectureTemplates.find((t) => t.id === idA);
  const templateB = architectureTemplates.find((t) => t.id === idB);

  const runComparison = () => {
    if (!templateA || !templateB) return;
    
    // Evaluate differences A vs B
    const result = compareArchitectures(
      templateA.nodes,
      templateA.edges,
      templateB.nodes,
      templateB.edges
    );

    setCompResult(result);
  };

  const handleFork = (template: typeof architectureTemplates[0]) => {
    loadTemplate(template);
    router.push('/canvas');
  };

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 p-6 md:p-10 select-none">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="border-b border-slate-900 pb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Compare Architectures</h1>
          <p className="text-xs text-slate-400 mt-1">
            Compare two system architectures side-by-side to understand structural variations, missing nodes, and connection flow mismatches.
          </p>
        </div>

        {/* Dropdowns selectors row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end p-5 rounded-2xl border border-slate-900 bg-slate-900/10">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
              Architecture A
            </label>
            <select
              value={idA}
              onChange={(e) => {
                setIdA(e.target.value);
                setCompResult(null);
              }}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200"
            >
              {architectureTemplates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.icon} {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
              Architecture B
            </label>
            <select
              value={idB}
              onChange={(e) => {
                setIdB(e.target.value);
                setCompResult(null);
              }}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200"
            >
              {architectureTemplates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.icon} {t.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={runComparison}
            className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-md shadow-blue-500/10"
          >
            <GitCompare className="h-4 w-4" />
            <span>Compare Systems</span>
          </button>
        </div>

        {/* Comparison Result Output */}
        {compResult ? (
          <div className="space-y-8">
            
            {/* Structural Similarity Score */}
            <div className="p-4 rounded-2xl border border-blue-950 bg-blue-950/10 flex flex-col sm:flex-row items-center gap-5">
              <div className="flex items-center justify-center w-20 h-20 rounded-full border-4 border-blue-500 text-2xl font-black text-blue-400 shrink-0 font-mono">
                {compResult.matchScore}%
              </div>
              <div className="text-center sm:text-left text-xs leading-relaxed space-y-1.5">
                <h3 className="text-sm font-bold text-slate-100">Topology Comparison Summary</h3>
                <p className="text-slate-400">
                  Your comparison between <span className="text-blue-400 font-bold">[{templateA?.name}]</span> and <span className="text-indigo-400 font-bold">[{templateB?.name}]</span> yields a structural match score of {compResult.matchScore}%. This calculates matching node categories and matching client-to-storage dependency edges.
                </p>
              </div>
            </div>

            {/* Side-by-Side node components info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
              
              {/* Card A */}
              <div className="p-5 rounded-2xl border border-slate-900 bg-slate-900/5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{templateA?.icon}</span>
                    <h3 className="font-bold text-white">{templateA?.name}</h3>
                  </div>
                  <button
                    onClick={() => handleFork(templateA!)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 text-[10px] text-slate-300 hover:text-white"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>Open in Canvas</span>
                  </button>
                </div>
                <p className="text-slate-400 leading-normal">{templateA?.description}</p>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Components Count</p>
                  <p className="font-bold text-slate-300">{templateA?.nodes.length} structural components</p>
                </div>
              </div>

              {/* Card B */}
              <div className="p-5 rounded-2xl border border-slate-900 bg-slate-900/5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{templateB?.icon}</span>
                    <h3 className="font-bold text-white">{templateB?.name}</h3>
                  </div>
                  <button
                    onClick={() => handleFork(templateB!)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 text-[10px] text-slate-300 hover:text-white"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>Open in Canvas</span>
                  </button>
                </div>
                <p className="text-slate-400 leading-normal">{templateB?.description}</p>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Components Count</p>
                  <p className="font-bold text-slate-300">{templateB?.nodes.length} structural components</p>
                </div>
              </div>

            </div>

            {/* Differences Breakdown lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs">
              
              {/* Left Column: Missing in B */}
              <div className="space-y-3.5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <X className="h-4 w-4 text-red-500" />
                  Nodes present in {templateA?.name} but missing in {templateB?.name}
                </h3>
                
                {compResult.missingComponents.length === 0 ? (
                  <p className="p-3 text-slate-500 italic bg-slate-900/20 border border-slate-900/50 rounded-xl">
                    All component node types overlap.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {compResult.missingComponents.map((item: { name: string }, idx: number) => (
                      <div key={idx} className="p-3 rounded-lg border border-red-950 bg-red-950/5 text-red-400 flex items-start gap-2">
                        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-bold text-slate-200">{item.name}</p>
                          <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                            Not utilized in [{templateB?.name}].
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Column: Connection differences */}
              <div className="space-y-3.5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <GitCompare className="h-4 w-4 text-amber-500" />
                  Data Flow Paths discrepancies (Reference A)
                </h3>
                
                {compResult.missingConnections.length === 0 ? (
                  <div className="flex items-center gap-1.5 p-3 rounded-xl border border-emerald-950 bg-emerald-950/15 text-emerald-400">
                    <CheckCircle className="h-4 w-4" />
                    <span>All connection topologies align!</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {compResult.missingConnections.map((flow: string, idx: number) => (
                      <div key={idx} className="p-3 rounded-lg bg-slate-900 border border-slate-800 font-mono text-[10px] text-slate-300 leading-normal">
                        {flow}
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        ) : (
          <div className="text-center py-24 text-slate-500 border border-dashed border-slate-900 rounded-2xl bg-slate-900/5">
            <GitCompare className="h-10 w-10 mx-auto text-slate-600 mb-3" />
            <p className="text-sm font-semibold text-slate-400 font-medium">Select Systems & Compare</p>
            <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-normal mt-1">
              Select two architectures from the dropdown menu above and click Compare Systems to analyze.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
