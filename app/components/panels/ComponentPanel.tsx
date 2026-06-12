import React, { useState } from 'react';
import { useUIStore } from '@/app/stores/uiStore';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { useSimulationStore } from '@/app/stores/simulationStore';
import { useFailureMode } from '@/app/hooks/useFailureMode';
import { componentDatabase } from '@/app/data/components';
import { awsPricing } from '@/app/data/pricing';
import { 
  X, Play, AlertCircle, Trash2, Shield, Info, 
  DollarSign, Copy, TrendingUp, HelpCircle
} from 'lucide-react';

type Tab = 'info' | 'scaling' | 'interview' | 'aws';

export const ComponentPanel = () => {
  const { nodes, selectedNodeId, selectNode, updateNodeLabel, deleteNode, duplicateNode } = useCanvasStore();
  const { toggleFailure, failedNodeIds } = useFailureMode();
  const { startSimulation } = useSimulationStore();

  const [activeTab, setActiveTab] = useState<Tab>('info');

  if (!selectedNodeId) return null;

  const node = nodes.find((n) => n.id === selectedNodeId);
  if (!node) return null;

  const compInfo = componentDatabase[node.data.componentType];
  const priceInfo = awsPricing[node.data.componentType];
  const isFailed = failedNodeIds.includes(node.id);

  if (!compInfo) return null;

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: 'info', label: 'Info', icon: Info },
    { id: 'scaling', label: 'Scale', icon: TrendingUp },
    { id: 'interview', label: 'Q&A', icon: HelpCircle },
    { id: 'aws', label: 'Pricing', icon: DollarSign },
  ];

  return (
    <div className="w-80 xl:w-96 border-l border-white/[0.06] bg-[#07090f] flex flex-col h-full overflow-hidden text-slate-200 select-none">
      {/* Header */}
      <div className="p-4 border-b border-white/[0.04] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0 shadow-md"
            style={{
              background: `linear-gradient(135deg, ${compInfo.gradient[0]}, ${compInfo.gradient[1]})`,
            }}
          >
            {compInfo.icon}
          </div>
          <div>
            <h3 className="text-[13px] font-bold text-white leading-tight">{compInfo.name}</h3>
            <p className="text-[10px] text-slate-600 capitalize">{compInfo.category} component</p>
          </div>
        </div>
        <button
          onClick={() => selectNode(null)}
          className="p-1.5 rounded-lg hover:bg-white/[0.05] text-slate-600 hover:text-white transition-colors"
          aria-label="Close panel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Node Config */}
      <div className="px-4 py-3 border-b border-white/[0.04] space-y-3 shrink-0">
        <div>
          <label className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider block mb-1.5">
            Label
          </label>
          <input
            type="text"
            value={node.data.label}
            onChange={(e) => updateNodeLabel(node.id, e.target.value)}
            className="w-full px-3 py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-lg text-[13px] text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.05] transition-all"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => toggleFailure(node.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-[11px] font-semibold border transition-all ${
              isFailed
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                : 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20'
            }`}
          >
            <AlertCircle className="h-3.5 w-3.5" />
            <span>{isFailed ? 'Restore' : 'Fail Node'}</span>
          </button>

          <button
            onClick={() => startSimulation()}
            disabled={isFailed}
            className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-[11px] font-semibold bg-white/[0.03] border border-white/[0.06] text-slate-400 hover:text-white hover:bg-white/[0.06] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            title="Run simulation"
          >
            <Play className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={() => duplicateNode(node.id)}
            className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-[11px] font-semibold bg-white/[0.03] border border-white/[0.06] text-slate-400 hover:text-white hover:bg-white/[0.06] transition-all"
            title="Duplicate node"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={() => deleteNode(node.id)}
            className="flex items-center justify-center py-1.5 px-3 rounded-lg border border-red-900/40 bg-red-950/10 text-red-500/60 hover:text-red-400 hover:bg-red-950/20 transition-all"
            title="Delete node"
            aria-label="Delete node"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/[0.04] shrink-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1 py-2.5 text-[11px] font-semibold border-b-2 transition-all ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-400 bg-white/[0.02]'
                  : 'border-transparent text-slate-600 hover:text-slate-300 hover:bg-white/[0.02]'
              }`}
            >
              <Icon className="h-3 w-3" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'info' && (
          <div className="space-y-5 animate-fade-in">
            <div>
              <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-2">Purpose</p>
              <p className="text-[12px] text-slate-300 leading-relaxed">{compInfo.purpose}</p>
            </div>

            <div>
              <p className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider mb-2">Advantages</p>
              <ul className="space-y-1.5">
                {compInfo.advantages.map((adv, i) => (
                  <li key={i} className="flex items-start gap-2 text-[12px] text-slate-400">
                    <span className="text-emerald-500 mt-0.5 shrink-0">+</span>
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-semibold text-red-600/80 uppercase tracking-wider mb-2">Trade-offs</p>
              <ul className="space-y-1.5">
                {compInfo.disadvantages.map((dis, i) => (
                  <li key={i} className="flex items-start gap-2 text-[12px] text-slate-400">
                    <span className="text-red-500/70 mt-0.5 shrink-0">−</span>
                    <span>{dis}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'scaling' && (
          <div className="space-y-5 animate-fade-in">
            <div>
              <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-2">Scaling Methods</p>
              <div className="space-y-2">
                {compInfo.scalingMethods.map((method, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] text-[12px] text-slate-300 leading-relaxed">
                    {method}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-2">Use Cases</p>
              <div className="flex flex-wrap gap-1.5">
                {compInfo.useCases.map((use, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-[10px] text-slate-400"
                  >
                    {use}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'interview' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center gap-1.5 mb-1">
              <Shield className="h-3.5 w-3.5 text-yellow-500" />
              <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider">Interview Q&A</p>
            </div>
            {compInfo.interviewQuestions.map((iq, i) => (
              <div key={i} className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] space-y-2">
                <p className="text-[11px] font-bold text-yellow-400/90">Q: {iq.question}</p>
                <p className="text-[11px] text-slate-400 leading-relaxed">A: {iq.answer}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'aws' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center gap-1.5 mb-1">
              <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
              <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider">AWS Pricing</p>
            </div>

            {priceInfo ? (
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <p className="text-[12px] font-bold text-white">{priceInfo.name}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">AWS Service: {priceInfo.service}</p>
                </div>

                <div className="space-y-2">
                  {priceInfo.instances.map((inst, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05]"
                    >
                      <div>
                        <p className="text-[12px] font-semibold text-slate-200">{inst.label}</p>
                        <p className="text-[10px] text-slate-600 mt-0.5">{inst.specs}</p>
                      </div>
                      <span className="text-[13px] font-bold text-emerald-400 shrink-0">
                        ${inst.monthlyCost}<span className="text-[9px] text-slate-600">/mo</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-[12px] text-slate-500 text-center py-6">
                No AWS pricing data available for this component type.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComponentPanel;
