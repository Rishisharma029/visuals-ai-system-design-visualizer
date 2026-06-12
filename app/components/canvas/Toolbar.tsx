'use client';

import React, { useState } from 'react';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { useUIStore } from '@/app/stores/uiStore';
import { useSimulationStore } from '@/app/stores/simulationStore';
import { useExport } from '@/app/hooks/useExport';
import { useAutoLayout } from '@/app/hooks/useDagre';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import {
  Undo2,
  Redo2,
  Trash2,
  Play,
  Square,
  Activity,
  DollarSign,
  Flame,
  LayoutGrid,
  Sparkles,
  Wand2,
  Keyboard,
  ChevronDown,
  Download,
  FileText,
  FileJson,
  Code2,
  Code,
  Link2,
  Terminal,
  FileArchive,
  BookOpen,
} from 'lucide-react';

export const Toolbar = () => {
  const { undo, redo, clearCanvas, historyIndex, history, nodes, edges, setNodes } = useCanvasStore();
  const { activePanel, setActivePanel } = useUIStore();
  const { isSimulating, startSimulation, stopSimulation } = useSimulationStore();
  const {
    exportPng,
    exportSvg,
    exportPdf,
    exportJson,
    exportMermaid,
    exportPlantUML,
    exportDockerCompose,
    exportTerraform,
    exportMarkdown,
    copyShareLink,
  } = useExport();
  const { applyDagreLayout } = useAutoLayout();

  const hasNodes = nodes.length > 0;
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const handleAutoLayout = () => {
    if (nodes.length === 0) return;
    const arranged = applyDagreLayout(nodes, edges, 'LR');
    setNodes(arranged);
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const panelBtn = (
    panel: 'simulation' | 'analysis' | 'failure' | 'cost' | 'ai',
    label: string,
    Icon: React.ElementType,
    colorClass: string
  ) => (
    <button
      onClick={() => setActivePanel(activePanel === panel ? 'none' : panel)}
      title={`Toggle ${label} Panel`}
      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-all duration-200 cursor-pointer ${
        activePanel === panel
          ? `${colorClass} shadow-sm`
          : 'bg-transparent border-white/[0.06] text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] hover:border-white/10'
      }`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span className="hidden lg:block">{label}</span>
    </button>
  );

  return (
    <div className="h-12 flex items-center justify-between px-4 border-b border-white/[0.06] bg-[#07090f]/95 backdrop-blur select-none shrink-0 z-40">
      {/* Left: Undo/Redo & Clear */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={undo}
          disabled={!canUndo}
          className="p-1.5 rounded-lg border border-white/[0.06] text-slate-500 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] transition-all cursor-pointer"
          title="Undo (Ctrl+Z)"
        >
          <Undo2 className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={redo}
          disabled={!canRedo}
          className="p-1.5 rounded-lg border border-white/[0.06] text-slate-500 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] transition-all cursor-pointer"
          title="Redo (Ctrl+Shift+Z)"
        >
          <Redo2 className="h-3.5 w-3.5" />
        </button>

        <div className="w-px h-5 bg-white/[0.06] mx-1" />

        <button
          onClick={clearCanvas}
          disabled={!hasNodes}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-red-900/50 text-red-500/70 hover:text-red-400 hover:bg-red-950/20 hover:border-red-800/60 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
          title="Clear Canvas"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span className="hidden sm:block">Clear</span>
        </button>
      </div>

      {/* Center: Simulation Mode & Panel Toggles */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {isSimulating ? (
          <button
            onClick={stopSimulation}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/15 border border-red-500/30 text-red-400 hover:bg-red-500/25 font-bold text-[11px] transition-all cursor-pointer animate-pulse"
            title="Stop Simulation"
          >
            <Square className="h-3 w-3 fill-current" />
            <span>Stop Sim</span>
          </button>
        ) : (
          <button
            onClick={() => startSimulation()}
            disabled={!hasNodes}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 font-bold text-[11px] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
            title="Start Traffic Simulation"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>Simulate</span>
          </button>
        )}

        <div className="w-px h-5 bg-white/[0.06] mx-0.5" />

        {panelBtn('simulation', 'Traffic', Activity, 'bg-blue-500/10 border-blue-500/30 text-blue-400')}
        {panelBtn('analysis', 'Analyze', LayoutGrid, 'bg-amber-500/10 border-amber-500/30 text-amber-400')}
        {panelBtn('failure', 'Chaos', Flame, 'bg-rose-500/10 border-rose-500/30 text-rose-400')}
        {panelBtn('cost', 'Costs', DollarSign, 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400')}
        {panelBtn('ai', 'AI Copilot', Sparkles, 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400')}
      </div>

      {/* Right: Auto Layout, Export Dropdown, and Command Palette */}
      <div className="flex items-center gap-1.5">
        {/* Auto Layout */}
        <button
          onClick={handleAutoLayout}
          disabled={!hasNodes}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-white/[0.06] text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
          title="Auto Layout (Arrange Nodes Hierarchy)"
        >
          <Wand2 className="h-3.5 w-3.5" />
          <span className="hidden md:block">Layout</span>
        </button>

        {/* Export Dropdown */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              disabled={!hasNodes}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-white/[0.06] text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
              title="Export Options"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden md:block">Export</span>
              <ChevronDown className="h-3 w-3" />
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="min-w-[180px] bg-[#0d1117] border border-white/[0.08] rounded-xl p-1 shadow-2xl z-[50] focus:outline-none animate-fade-in"
              sideOffset={5}
            >
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={() => exportPng('rf-canvas-container')}
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                Export PNG Image
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={() => exportSvg('rf-canvas-container')}
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                Export SVG Vector
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={() => exportPdf('rf-canvas-container')}
              >
                <FileText className="w-3.5 h-3.5 text-purple-400" />
                Export PDF Document
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={exportJson}
              >
                <FileJson className="w-3.5 h-3.5 text-amber-400" />
                Export JSON State
              </DropdownMenu.Item>
              <DropdownMenu.Separator className="h-px bg-white/[0.06] my-1" />
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={exportMermaid}
              >
                <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                Export Mermaid Code
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={exportPlantUML}
              >
                <Code className="w-3.5 h-3.5 text-pink-400" />
                Export PlantUML Markup
              </DropdownMenu.Item>
              <DropdownMenu.Separator className="h-px bg-white/[0.06] my-1" />
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={exportDockerCompose}
              >
                <Terminal className="w-3.5 h-3.5 text-orange-400" />
                Docker Compose YAML
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={exportTerraform}
              >
                <FileArchive className="w-3.5 h-3.5 text-purple-400" />
                Terraform Main.tf
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={exportMarkdown}
              >
                <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                Architecture Markdown
              </DropdownMenu.Item>
              <DropdownMenu.Separator className="h-px bg-white/[0.06] my-1" />
              <DropdownMenu.Item
                className="flex items-center gap-2.5 px-3 py-2 text-[11px] font-medium text-slate-300 rounded-lg hover:bg-white/[0.05] hover:text-white cursor-pointer outline-none transition"
                onClick={copyShareLink}
              >
                <Link2 className="w-3.5 h-3.5 text-indigo-400" />
                Copy Share Link
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        {/* Command Palette Button */}
        <button
          onClick={openCommandPalette}
          className="p-1.5 rounded-lg border border-white/[0.06] text-slate-400 hover:text-white hover:bg-white/[0.04] transition-all cursor-pointer"
          title="Command Palette (Ctrl+K)"
        >
          <Keyboard className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
