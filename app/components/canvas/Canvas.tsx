'use client';

import React, { useRef, useState, useCallback, useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  Connection,
  BackgroundVariant,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useCanvasStore } from '@/app/stores/canvasStore';
import { useSimulationStore } from '@/app/stores/simulationStore';
import { ComponentType } from '@/app/types';
import CustomNode from '../nodes/CustomNode';
import CustomEdge from '../edges/CustomEdge';

// Define nodeTypes and edgeTypes outside the component to prevent unnecessary re-renders
const nodeTypes = {
  customNode: CustomNode,
};

const edgeTypes = {
  custom: CustomEdge,
};

const CanvasInner = () => {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addComponentNode,
    selectNode,
  } = useCanvasStore();

  const { activePackets } = useSimulationStore();
  const { screenToFlowPosition } = useReactFlow();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  }, []);

  const onDragLeave = useCallback(() => {
    setIsDragOver(false);
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setIsDragOver(false);

      if (!reactFlowWrapper.current) return;

      const type = event.dataTransfer.getData('application/reactflow') as ComponentType;
      const customLabel = event.dataTransfer.getData('application/reactflow-label');

      if (!type) return;

      // Use the modern screenToFlowPosition React Flow v11 API
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      addComponentNode(type, position.x - 85, position.y - 25, customLabel || undefined);
    },
    [screenToFlowPosition, addComponentNode]
  );

  // Packet overlay elements — interpolate positions between source and target nodes
  const packetElements = useMemo(() => {
    return activePackets.map((packet) => {
      const srcNode = nodes.find((n) => n.id === packet.fromNode);
      const tgtNode = nodes.find((n) => n.id === packet.toNode);

      if (!srcNode || !tgtNode) return null;

      const x1 = srcNode.position.x + 85;
      const y1 = srcNode.position.y + 25;
      const x2 = tgtNode.position.x + 85;
      const y2 = tgtNode.position.y + 25;

      const curX = x1 + (x2 - x1) * packet.progress;
      const curY = y1 + (y2 - y1) * packet.progress;

      return (
        <div
          key={packet.id}
          className="absolute z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-none"
          style={{ left: `${curX}px`, top: `${curY}px` }}
        >
          <div
            className="w-3.5 h-3.5 rounded-full flex items-center justify-center text-[7px] font-black text-white shadow-lg"
            style={{
              backgroundColor: packet.color,
              boxShadow: `0 0 8px ${packet.color}80`,
            }}
          >
            {packet.label === 'Drop' ? '✕' : ''}
          </div>
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-40"
            style={{ backgroundColor: packet.color }}
          />
        </div>
      );
    });
  }, [activePackets, nodes]);

  // Empty state
  const isEmpty = nodes.length === 0;

  const handleConnect = useCallback(
    (connection: Connection) => {
      onConnect(connection);
    },
    [onConnect]
  );

  return (
    <div
      ref={reactFlowWrapper}
      className="absolute inset-0"
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={handleConnect}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onPaneClick={() => selectNode(null)}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        deleteKeyCode="Delete"
        multiSelectionKeyCode="Shift"
        minZoom={0.1}
        maxZoom={3}
        className="bg-[#07090f]"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="rgba(148,163,184,0.08)"
        />
        <Controls
          position="bottom-left"
          className="mb-4 ml-4"
          showInteractive={false}
        />
        <MiniMap
          nodeColor={(n) => {
            if (n.data?.failed) return '#ef4444';
            if (n.data?.componentType === 'redis-cache') return '#ef4444';
            if ((n.data?.componentType as string)?.includes('database')) return '#f97316';
            if (n.data?.componentType === 'api-gateway') return '#8b5cf6';
            if (n.data?.componentType === 'load-balancer') return '#06b6d4';
            return '#3b82f6';
          }}
          maskColor="rgba(7, 9, 15, 0.7)"
          position="bottom-right"
          className="!bg-[#0d1117] !border !border-white/[0.06] !rounded-xl hidden md:block mb-4 mr-4"
        />

        {/* Simulation packet overlay */}
        {activePackets.length > 0 && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {packetElements}
          </div>
        )}
      </ReactFlow>

      {/* Empty state overlay */}
      {isEmpty && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
          <div className="text-center space-y-3 max-w-sm px-6">
            <div className="text-5xl mb-4 opacity-20">⬡</div>
            <p className="text-lg font-semibold text-slate-400 font-sans">Start Building</p>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Drag components from the left sidebar onto the canvas to design your system architecture.
            </p>
          </div>
        </div>
      )}

      {/* Drop highlight */}
      {isDragOver && (
        <div className="absolute inset-0 pointer-events-none border-2 border-blue-500/30 rounded-none bg-blue-500/[0.02] transition-all animate-pulse-glow" />
      )}
    </div>
  );
};

export const Canvas = () => {
  return (
    <ReactFlowProvider>
      <CanvasInner />
    </ReactFlowProvider>
  );
};

export default Canvas;
