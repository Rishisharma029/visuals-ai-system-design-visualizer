'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Layers,
  LayoutDashboard,
  BookOpen,
  HelpCircle,
  DollarSign,
  Wand2,
  Play,
  Square,
  Trash2,
  Undo2,
  Redo2,
  Image as ImageIcon,
  FileText,
  FileJson,
  Code2,
  Code,
  Tv,
  MessageSquare,
  Car,
  Search,
} from 'lucide-react';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { useSimulationStore } from '@/app/stores/simulationStore';
import { useExport } from '@/app/hooks/useExport';
import { useAutoLayout } from '@/app/hooks/useDagre';
import { architectureTemplates } from '@/app/data/templates';


interface CommandItem {
  id: string;
  label: string;
  category: 'NAVIGATION' | 'ACTIONS' | 'EXPORT' | 'TEMPLATES';
  icon: React.ReactNode;
  shortcut?: string;
  action: () => void;
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const canvasStore = useCanvasStore();
  const simulationStore = useSimulationStore();
  const { exportPng, exportPdf, exportJson, exportMermaid, exportPlantUML } = useExport();
  const { applyDagreLayout } = useAutoLayout();

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setSearch('');
      setSelectedIndex(0);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };

    window.addEventListener('open-command-palette', handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-command-palette', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const commands: CommandItem[] = [
    // Navigation
    {
      id: 'nav-canvas',
      label: 'Go to Canvas',
      category: 'NAVIGATION',
      icon: <Layers className="w-4 h-4" />,
      action: () => router.push('/canvas'),
    },
    {
      id: 'nav-dashboard',
      label: 'Go to Dashboard',
      category: 'NAVIGATION',
      icon: <LayoutDashboard className="w-4 h-4" />,
      action: () => router.push('/dashboard'),
    },
    {
      id: 'nav-templates',
      label: 'Go to Templates',
      category: 'NAVIGATION',
      icon: <BookOpen className="w-4 h-4" />,
      action: () => router.push('/templates'),
    },
    {
      id: 'nav-interview',
      label: 'Go to Interview Prep',
      category: 'NAVIGATION',
      icon: <HelpCircle className="w-4 h-4" />,
      action: () => router.push('/interview'),
    },
    {
      id: 'nav-pricing',
      label: 'Go to Pricing',
      category: 'NAVIGATION',
      icon: <DollarSign className="w-4 h-4" />,
      action: () => router.push('/pricing'),
    },
    // Actions
    {
      id: 'action-layout',
      label: 'Auto Layout (Arrange Nodes)',
      category: 'ACTIONS',
      icon: <Wand2 className="w-4 h-4" />,
      action: () => {
        const arranged = applyDagreLayout(canvasStore.nodes, canvasStore.edges, 'LR');
        canvasStore.setNodes(arranged);
      },
    },
    {
      id: 'action-run-sim',
      label: 'Run Data Flow Simulation',
      category: 'ACTIONS',
      icon: <Play className="w-4 h-4" />,
      action: () => simulationStore.startSimulation(),
    },
    {
      id: 'action-stop-sim',
      label: 'Stop Data Flow Simulation',
      category: 'ACTIONS',
      icon: <Square className="w-4 h-4" />,
      action: () => simulationStore.stopSimulation(),
    },
    {
      id: 'action-clear',
      label: 'Clear Canvas',
      category: 'ACTIONS',
      icon: <Trash2 className="w-4 h-4 text-rose-400" />,
      action: () => canvasStore.clearCanvas(),
    },
    {
      id: 'action-undo',
      label: 'Undo Action',
      category: 'ACTIONS',
      icon: <Undo2 className="w-4 h-4" />,
      shortcut: 'Ctrl+Z',
      action: () => canvasStore.undo(),
    },
    {
      id: 'action-redo',
      label: 'Redo Action',
      category: 'ACTIONS',
      icon: <Redo2 className="w-4 h-4" />,
      shortcut: 'Ctrl+Shift+Z',
      action: () => canvasStore.redo(),
    },
    // Export
    {
      id: 'export-png',
      label: 'Export as PNG Image',
      category: 'EXPORT',
      icon: <ImageIcon className="w-4 h-4" />,
      action: () => exportPng('rf-canvas-container'),
    },
    {
      id: 'export-pdf',
      label: 'Export as PDF Document',
      category: 'EXPORT',
      icon: <FileText className="w-4 h-4" />,
      action: () => exportPdf('rf-canvas-container'),
    },
    {
      id: 'export-json',
      label: 'Export as JSON File',
      category: 'EXPORT',
      icon: <FileJson className="w-4 h-4" />,
      action: () => exportJson(),
    },
    {
      id: 'export-mermaid',
      label: 'Export as Mermaid Diagram',
      category: 'EXPORT',
      icon: <Code2 className="w-4 h-4" />,
      action: () => exportMermaid(),
    },
    {
      id: 'export-plantuml',
      label: 'Export as PlantUML Markup',
      category: 'EXPORT',
      icon: <Code className="w-4 h-4" />,
      action: () => exportPlantUML(),
    },
    // Templates
    {
      id: 'tpl-netflix',
      label: 'Load Netflix Video Streaming Template',
      category: 'TEMPLATES',
      icon: <Tv className="w-4 h-4 text-red-500" />,
      action: () => {
        const tpl = architectureTemplates.find(t => t.id === 'netflix');
        if (tpl) canvasStore.loadTemplate(tpl);
        router.push('/canvas');
      },
    },
    {
      id: 'tpl-whatsapp',
      label: 'Load WhatsApp Chat System Template',
      category: 'TEMPLATES',
      icon: <MessageSquare className="w-4 h-4 text-emerald-500" />,
      action: () => {
        const tpl = architectureTemplates.find(t => t.id === 'whatsapp');
        if (tpl) canvasStore.loadTemplate(tpl);
        router.push('/canvas');
      },
    },
    {
      id: 'tpl-uber',
      label: 'Load Uber Real-time Dispatch Template',
      category: 'TEMPLATES',
      icon: <Car className="w-4 h-4 text-amber-500" />,
      action: () => {
        const tpl = architectureTemplates.find(t => t.id === 'uber');
        if (tpl) canvasStore.loadTemplate(tpl);
        router.push('/canvas');
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    // Reset selected index if search changes
    setSelectedIndex(0);
  }, [search]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
          setIsOpen(false);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Group commands by category
  const categoriesMap: { [key: string]: typeof filteredCommands } = {};
  filteredCommands.forEach((cmd) => {
    if (!categoriesMap[cmd.category]) {
      categoriesMap[cmd.category] = [];
    }
    categoriesMap[cmd.category].push(cmd);
  });

  // Flat list index resolver for highlighting items across categories
  let flatIndex = 0;
  const getFlatIndex = () => {
    return flatIndex++;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            ref={containerRef}
            className="w-full max-w-xl glass border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Search bar */}
            <div className="flex items-center px-4 py-3 border-b border-white/[0.06] gap-3">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search commands, templates or actions... (Esc to close)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
              />
              <div className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-[9px] text-slate-400 font-semibold tracking-wider">
                ESC
              </div>
            </div>

            {/* List */}
            <div className="max-h-96 overflow-y-auto p-2 space-y-3 scrollbar-thin">
              {filteredCommands.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-500">No results found</div>
              ) : (
                (() => {
                  flatIndex = 0; // Reset counter
                  return Object.keys(categoriesMap).map((category) => (
                    <div key={category} className="space-y-1">
                      <div className="px-3 py-1.5 text-[9px] font-semibold text-slate-500 tracking-wider uppercase">
                        {category}
                      </div>
                      {categoriesMap[category].map((cmd) => {
                        const currentFlatIndex = getFlatIndex();
                        const isSelected = currentFlatIndex === selectedIndex;
                        return (
                          <div
                            key={cmd.id}
                            onClick={() => {
                              cmd.action();
                              setIsOpen(false);
                            }}
                            className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition ${
                              isSelected
                                ? 'bg-blue-500/10 text-white'
                                : 'text-slate-400 hover:bg-white/[0.02] hover:text-slate-200'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={isSelected ? 'text-blue-400' : 'text-slate-500'}>
                                {cmd.icon}
                              </span>
                              <span className="text-xs font-medium">{cmd.label}</span>
                            </div>
                            {cmd.shortcut && (
                              <span className="text-[10px] text-slate-500 font-mono">
                                {cmd.shortcut}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ));
                })()
              )}
            </div>
            {/* Footer */}
            <div className="px-4 py-2 border-t border-white/[0.04] bg-black/20 text-[10px] text-slate-500 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span>↑↓</span> <span className="text-slate-600">to navigate</span>
                <span className="ml-1.5">↵</span> <span className="text-slate-600">to select</span>
              </div>
              <div>
                <span>Press</span> <kbd className="font-mono bg-white/5 px-1 py-0.5 rounded border border-white/10 text-slate-400 font-semibold">Ctrl+K</kbd> <span>anytime</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
