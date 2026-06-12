'use client';

import React, { useState } from 'react';
import { useUIStore } from '@/app/stores/uiStore';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { useExport } from '@/app/hooks/useExport';
import { awsPricing } from '@/app/data/pricing';
import { X, Cloud, DollarSign, Settings2, Download, HelpCircle } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

export const CostPanel = () => {
  const { setActivePanel } = useUIStore();
  const { nodes, setNodes, saveToHistory } = useCanvasStore();
  const { exportMarkdown } = useExport();

  const [region, setRegion] = useState<'us-east' | 'eu-west' | 'ap-southeast'>('us-east');
  const [scale, setScale] = useState<'1k' | '10k' | '100k' | '1m'>('1k');
  const [provider, setProvider] = useState<'aws' | 'gcp' | 'azure'>('aws');

  const hasNodes = nodes.length > 0;

  // Get regional multiplier
  const getRegionMultiplier = () => {
    switch (region) {
      case 'eu-west':
        return 1.1; // +10%
      case 'ap-southeast':
        return 1.15; // +15%
      default:
        return 1.0; // Base
    }
  };

  // Get provider multiplier
  const getProviderMultiplier = () => {
    switch (provider) {
      case 'gcp':
        return 0.85; // -15%
      case 'azure':
        return 0.9; // -10%
      default:
        return 1.0; // AWS base
    }
  };

  // Get scale multiplier
  const getScaleMultiplier = () => {
    switch (scale) {
      case '10k':
        return 3;
      case '100k':
        return 10;
      case '1m':
        return 30;
      default:
        return 1;
    }
  };

  const regionMult = getRegionMultiplier();
  const providerMult = getProviderMultiplier();
  const scaleMult = getScaleMultiplier();
  const totalMult = regionMult * providerMult * scaleMult;

  // Map reactflow node to component category
  const getNodeCategory = (type: string) => {
    const categories: Record<string, string> = {
      client: 'Frontend',
      'mobile-app': 'Frontend',
      'web-app': 'Frontend',
      'api-gateway': 'Networking',
      'load-balancer': 'Networking',
      cdn: 'Networking',
      microservice: 'Compute',
      'auth-service': 'Compute',
      database: 'Database',
      'sql-database': 'Database',
      'nosql-database': 'Database',
      'redis-cache': 'Database',
      'message-queue': 'Messaging',
      'object-storage': 'Storage',
      monitoring: 'Infrastructure',
      'search-engine': 'Storage',
    };
    return categories[type] || 'Compute';
  };

  // Calculate costs
  let totalMonthly = 0;
  const componentsList = nodes.map((node) => {
    const pricingInfo = awsPricing[node.data.componentType];
    const currentCost = node.data.cost?.monthlyCost || pricingInfo?.instances[1].monthlyCost || 50;

    const adjustedCost = Math.round(currentCost * totalMult);
    totalMonthly += adjustedCost;

    return {
      nodeId: node.id,
      nodeName: node.data.label,
      service: pricingInfo?.service || 'Cloud Instance',
      baseCost: currentCost,
      adjustedCost,
      category: getNodeCategory(node.data.componentType),
    };
  });

  // Calculate costs by category for chart
  const categoriesMap: Record<string, number> = {
    Frontend: 0,
    Networking: 0,
    Compute: 0,
    Database: 0,
    Messaging: 0,
    Storage: 0,
    Infrastructure: 0,
  };

  componentsList.forEach((item) => {
    if (categoriesMap[item.category] !== undefined) {
      categoriesMap[item.category] += item.adjustedCost;
    }
  });

  const chartData = Object.keys(categoriesMap)
    .map((cat) => ({
      name: cat,
      cost: categoriesMap[cat],
    }))
    .filter((d) => d.cost > 0);

  const handleTierChange = (nodeId: string, tier: 'small' | 'medium' | 'large') => {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) return;

    const priceInfo = awsPricing[node.data.componentType];
    if (!priceInfo) return;

    const tierInfo = priceInfo.instances.find((i) => i.type === tier) || priceInfo.instances[1];

    const updatedNodes = nodes.map((n) => {
      if (n.id === nodeId) {
        return {
          ...n,
          data: {
            ...n.data,
            cost: {
              service: priceInfo.name,
              instanceType: tierInfo.label,
              monthlyCost: tierInfo.monthlyCost,
              unit: '/month',
            },
          },
        };
      }
      return n;
    });

    setNodes(updatedNodes);
    saveToHistory();
  };

  // Generate Optimization Tips
  const getOptimizationTips = () => {
    const tips = [];
    const hasDatabases = nodes.some((n) => n.data.componentType.includes('database'));
    const hasCaches = nodes.some((n) => n.data.componentType === 'redis-cache');
    const hasCDNs = nodes.some((n) => n.data.componentType === 'cdn');

    if (hasDatabases && !hasCaches) {
      tips.push({
        title: 'Add a Redis Cache',
        desc: 'Placing a caching layer before your SQL database can offload up to 80% of read queries, allowing you to downgrade database tier.',
        savings: Math.round(totalMonthly * 0.15),
      });
    }
    if (!hasCDNs && scaleMult > 1) {
      tips.push({
        title: 'Integrate CDN Edge',
        desc: 'Serving static client files from edge CDN caches reduces network egress charges on your load balancers and servers.',
        savings: Math.round(totalMonthly * 0.1),
      });
    }
    if (nodes.length > 8) {
      tips.push({
        title: 'Use Spot / Reserved instances',
        desc: 'Purchasing 1-year reserved instances instead of on-demand compute containers can reduce compute pricing by up to 72%.',
        savings: Math.round(totalMonthly * 0.25),
      });
    }

    if (tips.length === 0) {
      tips.push({
        title: 'Autoscaling Scheduler',
        desc: 'Enable scale-down metrics during off-peak hours (e.g. night times) to save on overall container runtimes.',
        savings: Math.round(totalMonthly * 0.08),
      });
    }

    return tips;
  };

  return (
    <div className="w-80 xl:w-96 border-l border-white/[0.06] bg-[#07090f]/95 backdrop-blur-xl flex flex-col h-full overflow-hidden text-slate-200 select-none z-30">
      {/* Header */}
      <div className="p-4 border-b border-white/[0.04] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Cloud className="h-5 w-5 text-emerald-400" />
          <h3 className="font-bold text-white text-[13px]">Cost Estimator</h3>
        </div>
        <button
          onClick={() => setActivePanel('none')}
          className="p-1.5 rounded-lg hover:bg-white/[0.05] text-slate-500 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5 scrollbar-thin">
        {/* Controls: Region, Scale, Provider */}
        <div className="space-y-3 p-3 bg-white/[0.01] border border-white/[0.04] rounded-xl">
          {/* Provider */}
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Provider</span>
            <div className="flex rounded-lg bg-black/30 p-0.5 border border-white/[0.04] text-[9.5px]">
              {(['aws', 'gcp', 'azure'] as const).map((prov) => (
                <button
                  key={prov}
                  onClick={() => setProvider(prov)}
                  className={`flex-1 py-1 rounded font-bold uppercase transition cursor-pointer ${
                    provider === prov ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {prov}
                </button>
              ))}
            </div>
          </div>

          {/* Region */}
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Region</span>
            <div className="flex rounded-lg bg-black/30 p-0.5 border border-white/[0.04] text-[9.5px]">
              {[
                { id: 'us-east', label: 'US East' },
                { id: 'eu-west', label: 'EU West' },
                { id: 'ap-southeast', label: 'Asia Pac' },
              ].map((reg) => (
                <button
                  key={reg.id}
                  onClick={() => setRegion(reg.id as any)}
                  className={`flex-1 py-1 rounded font-bold transition cursor-pointer ${
                    region === reg.id ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {reg.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scale */}
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Scale (MAU)</span>
            <div className="flex rounded-lg bg-black/30 p-0.5 border border-white/[0.04] text-[9.5px]">
              {[
                { id: '1k', label: '1K' },
                { id: '10k', label: '10K' },
                { id: '100k', label: '100K' },
                { id: '1m', label: '1M' },
              ].map((scl) => (
                <button
                  key={scl.id}
                  onClick={() => setScale(scl.id as any)}
                  className={`flex-1 py-1 rounded font-bold transition cursor-pointer ${
                    scale === scl.id ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {scl.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cost Summary Card */}
        <div className="p-4 rounded-xl border border-emerald-950/30 bg-emerald-950/10 text-center space-y-1">
          <p className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">Scaled Monthly Estimate</p>
          <p className="text-3xl font-extrabold text-emerald-400 font-mono">
            ${totalMonthly.toLocaleString()}
          </p>
          <p className="text-[9px] text-slate-500">
            Yearly Projection: <span className="font-bold text-slate-350 font-mono">${(totalMonthly * 12).toLocaleString()}</span>
          </p>
        </div>

        {/* Recharts Chart */}
        {hasNodes && chartData.length > 0 && (
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Breakdown by Layer ($)
            </label>
            <div className="h-36 w-full bg-white/[0.01] border border-white/[0.03] rounded-xl p-2 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 8 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0d1117', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }}
                    labelStyle={{ fontSize: 9, fontWeight: 'bold', color: '#f1f5f9' }}
                    itemStyle={{ fontSize: 9, color: '#10b981' }}
                  />
                  <Bar dataKey="cost" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Components breakdown list */}
        <div className="space-y-2.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Components Costs
          </label>

          {!hasNodes ? (
            <p className="text-xs text-slate-500 italic p-3 text-center bg-white/[0.01] border border-white/[0.04] rounded-lg">
              No components on canvas.
            </p>
          ) : (
            <div className="space-y-2">
              {componentsList.map((item) => {
                const node = nodes.find((n) => n.id === item.nodeId);
                const pricingInfo = node ? awsPricing[node.data.componentType] : null;
                const currentCost = node?.data.cost;

                return (
                  <div
                    key={item.nodeId}
                    className="p-2.5 rounded-lg border border-white/[0.04] bg-white/[0.01] space-y-2 text-left"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-200 truncate">{item.nodeName}</p>
                        <p className="text-[9px] text-slate-550 truncate mt-0.5">{item.service}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-emerald-400 font-mono">
                          ${item.adjustedCost}/mo
                        </span>
                        <p className="text-[8px] text-slate-500 mt-0.5">Base: ${item.baseCost}/mo</p>
                      </div>
                    </div>

                    {/* Instance Tier Selector */}
                    {pricingInfo && (
                      <div className="flex items-center justify-between gap-1 py-1 px-1.5 rounded bg-black/25 border border-white/[0.03]">
                        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-0.5">
                          <Settings2 className="h-2.5 w-2.5 text-blue-500" />
                          Tier
                        </span>

                        <div className="flex gap-0.5">
                          {(['small', 'medium', 'large'] as const).map((tier) => {
                            const inst = pricingInfo.instances.find((i) => i.type === tier);
                            const isCurrent = currentCost
                              ? currentCost.monthlyCost === inst?.monthlyCost
                              : tier === 'medium';

                            return (
                              <button
                                key={tier}
                                onClick={() => handleTierChange(item.nodeId, tier)}
                                className={`text-[8px] font-bold px-1 py-0.5 rounded transition-all capitalize cursor-pointer ${
                                  isCurrent
                                    ? 'bg-emerald-600 text-white shadow-sm'
                                    : 'text-slate-500 hover:text-slate-300'
                                }`}
                                title={inst?.specs || ''}
                              >
                                {tier}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Cost Optimization Tips */}
        {hasNodes && (
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Cost Optimization
            </label>
            <div className="space-y-2">
              {getOptimizationTips().map((tip) => (
                <div
                  key={tip.title}
                  className="p-3 bg-emerald-500/[0.02] border border-emerald-500/10 rounded-xl space-y-1 text-left"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-200">{tip.title}</span>
                    <span className="text-[10px] font-semibold text-emerald-400 font-mono">
                      Save ~${tip.savings}/mo
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-normal">{tip.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Export Footer */}
      {hasNodes && (
        <div className="p-3 border-t border-white/[0.04] bg-black/25">
          <button
            onClick={exportMarkdown}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white transition shadow-md cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Cost Report</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default CostPanel;
