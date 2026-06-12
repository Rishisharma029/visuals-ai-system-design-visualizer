'use client';

import React from 'react';
import Sidebar from '@/app/components/canvas/Sidebar';
import Toolbar from '@/app/components/canvas/Toolbar';
import Canvas from '@/app/components/canvas/Canvas';
import ComponentPanel from '@/app/components/panels/ComponentPanel';
import AIPanel from '@/app/components/panels/AIPanel';
import CostPanel from '@/app/components/panels/CostPanel';
import SimulationPanel from '@/app/components/panels/SimulationPanel';
import FailurePanel from '@/app/components/panels/FailurePanel';
import AnalysisPanel from '@/app/components/panels/AnalysisPanel';
import InterviewWidget from '@/app/components/canvas/InterviewWidget';

import { useUIStore } from '@/app/stores/uiStore';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { useSimulation } from '@/app/hooks/useSimulation';
import { useKeyboardShortcuts } from '@/app/hooks/useKeyboardShortcuts';

export default function CanvasPage() {
  // Mount simulation engine and keyboard shortcuts
  useSimulation();
  useKeyboardShortcuts();

  const { activePanel } = useUIStore();
  const { selectedNodeId } = useCanvasStore();

  // Determine which right panel to show
  const showPanel = selectedNodeId
    ? 'component'
    : activePanel !== 'none'
    ? activePanel
    : null;

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-[#07090f]">
      {/* Toolbar */}
      <Toolbar />

      {/* Main workspace */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Canvas area */}
        <div className="flex-1 min-h-0 relative font-sans" id="rf-canvas-container">
          <Canvas />
          {/* Floating Interview Challenge Widget */}
          <InterviewWidget />
        </div>

        {/* Right Panel */}
        {showPanel && (
          <div className="animate-fade-in shrink-0 z-10">
            {showPanel === 'component' && <ComponentPanel />}
            {showPanel === 'ai' && <AIPanel />}
            {showPanel === 'cost' && <CostPanel />}
            {showPanel === 'simulation' && <SimulationPanel />}
            {showPanel === 'failure' && <FailurePanel />}
            {showPanel === 'analysis' && <AnalysisPanel />}
          </div>
        )}
      </div>
    </div>
  );
}

