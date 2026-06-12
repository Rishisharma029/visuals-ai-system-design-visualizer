'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCanvasStore } from '@/app/stores/canvasStore';
import {
  Plus,
  Layers,
  Users,
  Sparkles,
  TrendingUp,
  ArrowRight,
  FileText,
  Activity,
  Zap,
  Bot,
  Shield,
  HelpCircle,
  Download,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { architectureTemplates } from '@/app/data/templates';

const complexityData = [
  { day: 'Mon', nodes: 12 },
  { day: 'Tue', nodes: 18 },
  { day: 'Wed', nodes: 24 },
  { day: 'Thu', nodes: 31 },
  { day: 'Fri', nodes: 42 },
  { day: 'Sat', nodes: 48 },
  { day: 'Sun', nodes: 56 },
];

const mockRecentDiagrams = [
  { id: '1', name: 'Netflix Architecture', time: '2 hours ago', nodes: 14, bg: 'from-red-650/30 to-slate-900', template: 'netflix' },
  { id: '2', name: 'WhatsApp Clone', time: '5 hours ago', nodes: 10, bg: 'from-emerald-650/30 to-slate-900', template: 'whatsapp' },
  { id: '3', name: 'Uber Dispatcher', time: '1 day ago', nodes: 12, bg: 'from-amber-650/30 to-slate-900', template: 'uber' },
  { id: '4', name: 'E-Commerce Backend', time: '2 days ago', nodes: 15, bg: 'from-blue-650/30 to-slate-900', template: 'amazon' },
  { id: '5', name: 'Chat System Core', time: '3 days ago', nodes: 8, bg: 'from-purple-650/30 to-slate-900', template: 'whatsapp' },
  { id: '6', name: 'Microservices Mesh', time: '5 days ago', nodes: 18, bg: 'from-rose-650/30 to-slate-900', template: 'netflix' },
];

const mockActivities = [
  { id: '1', icon: <Bot className="w-3.5 h-3.5 text-indigo-400" />, text: 'Generated Netflix architecture', time: '2h ago' },
  { id: '2', icon: <Download className="w-3.5 h-3.5 text-emerald-400" />, text: 'Exported PDF diagram documentation', time: '5h ago' },
  { id: '3', icon: <Users className="w-3.5 h-3.5 text-purple-400" />, text: 'Invited developer @steve to workspace', time: '1d ago' },
  { id: '4', icon: <Zap className="w-3.5 h-3.5 text-amber-400" />, text: 'Simulated failure recovery of Postgres Master', time: '1d ago' },
  { id: '5', icon: <Layers className="w-3.5 h-3.5 text-blue-400" />, text: 'Created E-Commerce Backend design', time: '2d ago' },
  { id: '6', icon: <Shield className="w-3.5 h-3.5 text-rose-400" />, text: 'Passed 8/10 security compliance criteria', time: '3d ago' },
  { id: '7', icon: <Bot className="w-3.5 h-3.5 text-indigo-400" />, text: 'Discussed Redis scalability options with AI', time: '4d ago' },
  { id: '8', icon: <Activity className="w-3.5 h-3.5 text-cyan-400" />, text: 'Auto-saved 14 nodes configuration', time: '5d ago' },
];

export default function DashboardPage() {
  const router = useRouter();
  const { loadTemplate, clearCanvas } = useCanvasStore();

  const handleCreateBlank = () => {
    clearCanvas();
    router.push('/canvas');
  };

  const handleLoadRecent = (templateName: string) => {
    const template = architectureTemplates.find((t) => t.id === templateName);
    if (template) {
      loadTemplate(template);
      router.push('/canvas');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#07090f] p-6 md:p-10 select-none scrollbar-thin">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.04] pb-5">
          <div className="text-left">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">Workspace Dashboard</h1>
            <p className="text-xs text-slate-500 mt-1">
              Build custom architecture diagrams, audit bottlenecks, and simulate system failures.
            </p>
          </div>
          <button
            onClick={handleCreateBlank}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg hover:shadow-blue-500/10 transition hover:-translate-y-0.5 cursor-pointer shrink-0 self-start md:self-auto"
          >
            <Plus className="h-4 w-4" />
            <span>New Diagram</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass p-5 rounded-2xl border border-white/[0.05] bg-white/[0.01] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Layers className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Total Diagrams</p>
                <p className="text-xl font-bold text-white mt-0.5">24</p>
              </div>
            </div>
            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
              ↑ 12%
            </span>
          </div>

          <div className="glass p-5 rounded-2xl border border-white/[0.05] bg-white/[0.01] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Zap className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Nodes Created</p>
                <p className="text-xl font-bold text-white mt-0.5">1,847</p>
              </div>
            </div>
            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
              ↑ 8%
            </span>
          </div>

          <div className="glass p-5 rounded-2xl border border-white/[0.05] bg-white/[0.01] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Users className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Collaborators</p>
                <p className="text-xl font-bold text-white mt-0.5">8</p>
              </div>
            </div>
            <span className="text-[9px] font-bold text-slate-500 bg-white/[0.04] px-1.5 py-0.5 rounded border border-white/[0.06]">
              Active
            </span>
          </div>

          <div className="glass p-5 rounded-2xl border border-white/[0.05] bg-white/[0.01] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Sparkles className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">AI Credits</p>
                <p className="text-xl font-bold text-white mt-0.5">73 / 100</p>
              </div>
            </div>
            <span className="text-[9px] font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded border border-blue-500/20">
              Reset 18d
            </span>
          </div>
        </div>

        {/* Recharts Area Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass border border-white/[0.05] bg-white/[0.01] p-5 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Diagram Complexity Growth</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Average nodes placed per workspace over the past week</p>
              </div>
              <TrendingUp className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="h-48 w-full p-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={complexityData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorNodes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0d1117', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }}
                    labelStyle={{ fontSize: 10, fontWeight: 'bold', color: '#f1f5f9' }}
                    itemStyle={{ fontSize: 10, color: '#3b82f6' }}
                  />
                  <Area type="monotone" dataKey="nodes" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorNodes)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Launch Templates */}
          <div className="glass border border-white/[0.05] bg-white/[0.01] p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div className="text-left space-y-1">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Quick Start</h3>
              <p className="text-[10px] text-slate-500 leading-normal">Load a verified architecture onto your workspace.</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { name: 'Netflix CDN', id: 'netflix', icon: '🍿' },
                { name: 'WhatsApp chat', id: 'whatsapp', icon: '💬' },
                { name: 'Uber Dispatch', id: 'uber', icon: '🚗' },
                { name: 'Amazon Store', id: 'amazon', icon: '🛒' },
              ].map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => handleLoadRecent(tpl.id)}
                  className="flex items-center gap-2 p-2.5 rounded-lg border border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.08] transition text-left cursor-pointer"
                >
                  <span className="text-base select-none">{tpl.icon}</span>
                  <span className="text-[10px] font-semibold text-slate-350 truncate">{tpl.name}</span>
                </button>
              ))}
            </div>

            <Link
              href="/templates"
              className="flex items-center justify-center gap-1.5 py-2 w-full border border-white/[0.06] hover:bg-white/[0.03] text-xs font-semibold text-slate-400 hover:text-white rounded-lg transition"
            >
              <span>Browse Template Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Lower row: Recent Diagrams vs. Activity Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Diagrams */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-left">Recent Diagrams</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {mockRecentDiagrams.map((diag) => (
                <div
                  key={diag.id}
                  className="glass border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.02] p-3 rounded-xl flex items-center justify-between gap-3 group hover:border-white/[0.08] transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-tr ${diag.bg} border border-white/[0.04] shrink-0`} />
                    <div className="text-left min-w-0">
                      <p className="text-xs font-semibold text-slate-200 truncate group-hover:text-white transition">
                        {diag.name}
                      </p>
                      <p className="text-[9px] text-slate-500 mt-0.5">
                        {diag.time} · {diag.nodes} nodes
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleLoadRecent(diag.template)}
                    className="shrink-0 px-3 py-1.5 text-[10px] font-bold bg-white/[0.04] border border-white/[0.06] hover:bg-blue-600 hover:border-blue-500 text-slate-300 hover:text-white rounded-lg transition cursor-pointer"
                  >
                    Open
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider text-left">Activity Feed</h3>
            <div className="glass border border-white/[0.05] bg-white/[0.01] p-4 rounded-xl divide-y divide-white/[0.03] max-h-76 overflow-y-auto scrollbar-thin">
              {mockActivities.map((act) => (
                <div key={act.id} className="py-2 flex items-center justify-between gap-3 text-left first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-6 h-6 rounded-md bg-white/[0.02] border border-white/[0.04] flex items-center justify-center shrink-0">
                      {act.icon}
                    </div>
                    <span className="text-[10px] text-slate-350 truncate">{act.text}</span>
                  </div>
                  <span className="text-[8px] text-slate-500 shrink-0 font-medium">{act.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
