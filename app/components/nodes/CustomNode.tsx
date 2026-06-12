'use client';

import React, { memo, useState, useRef, useEffect } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { componentDatabase } from '@/app/data/components';
import { useSimulationStore } from '@/app/stores/simulationStore';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { AlertTriangle, PowerOff, Zap } from 'lucide-react';
import { ComponentType } from '@/app/types';

export const CustomNode = memo(({ id, data, selected }: NodeProps) => {
  const { failedNodeIds, degradedNodeIds, activePackets } = useSimulationStore();
  const { selectNode, updateNodeLabel } = useCanvasStore();

  const [isEditing, setIsEditing] = useState(false);
  const [labelValue, setLabelValue] = useState(data.label);
  const inputRef = useRef<HTMLInputElement>(null);

  const isFailed = failedNodeIds.includes(id);
  const isDegraded = degradedNodeIds.includes(id) && !isFailed;
  const isActive = activePackets.some((p) => p.toNode === id || p.fromNode === id);

  const compType = data.componentType as ComponentType;
  const comp = componentDatabase[compType];
  const color = comp?.color || '#3b82f6';
  const icon = comp?.icon || '⚙️';

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (labelValue.trim()) {
      updateNodeLabel(id, labelValue.trim());
    } else {
      setLabelValue(data.label);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
      if (labelValue.trim()) {
        updateNodeLabel(id, labelValue.trim());
      } else {
        setLabelValue(data.label);
      }
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setLabelValue(data.label);
    }
  };

  let borderColor = 'rgba(255,255,255,0.08)';
  let shadowStyle = 'none';

  if (isFailed) {
    borderColor = 'rgba(239,68,68,0.6)';
    shadowStyle = '0 0 20px rgba(239,68,68,0.3)';
  } else if (isDegraded) {
    borderColor = 'rgba(249,115,22,0.5)';
    shadowStyle = '0 0 16px rgba(249,115,22,0.25)';
  } else if (isActive) {
    borderColor = 'rgba(16,185,129,0.7)';
    shadowStyle = '0 0 20px rgba(16,185,129,0.35)';
  } else if (selected) {
    borderColor = 'rgba(59,130,246,0.8)';
    shadowStyle = '0 0 16px rgba(59,130,246,0.3)';
  }

  return (
    <div
      onClick={(e) => {
        // Prevent deselecting while editing
        if (isEditing) e.stopPropagation();
        else selectNode(id);
      }}
      onDoubleClick={handleDoubleClick}
      style={{
        borderColor,
        boxShadow: shadowStyle,
      }}
      className={`
        relative flex items-center gap-3 px-3.5 py-2.5 min-w-[170px] max-w-[230px] 
        rounded-xl border bg-[#0d1117] 
        transition-all duration-300 cursor-pointer select-none
        hover:border-white/20 group
        ${isFailed ? 'opacity-60' : ''}
        ${selected ? 'node-selected' : ''}
      `}
    >
      {/* Connection handles */}
      <Handle
        type="target"
        position={Position.Left}
        id="target-left"
        style={{ left: -4 }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="source-right"
        style={{ right: -4 }}
      />
      <Handle
        type="target"
        position={Position.Top}
        id="target-top"
        style={{ top: -4 }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="source-bottom"
        style={{ bottom: -4 }}
      />

      {/* Status badge */}
      {isFailed && (
        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 border border-[#07090f] z-10 animate-bounce">
          <PowerOff className="w-2.5 h-2.5 text-white" />
        </span>
      )}
      {isDegraded && (
        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 border border-[#07090f] z-10">
          <AlertTriangle className="w-2.5 h-2.5 text-white" />
        </span>
      )}
      {isActive && !isFailed && (
        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 border border-[#07090f] z-10 animate-pulse">
          <Zap className="w-2.5 h-2.5 text-white" />
        </span>
      )}

      {/* Icon */}
      <div
        className="flex items-center justify-center w-9 h-9 rounded-lg text-base shrink-0 shadow-lg select-none"
        style={{
          background: `linear-gradient(135deg, ${comp?.gradient[0] || color}, ${comp?.gradient[1] || color})`,
          boxShadow: `0 4px 12px ${comp?.gradient[0] || color}30`,
        }}
      >
        {icon}
      </div>

      {/* Label */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={labelValue}
            onChange={(e) => setLabelValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="w-full bg-slate-800 text-white text-[13px] font-semibold px-1 py-0.5 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        ) : (
          <p className="text-[13px] font-semibold text-white truncate leading-tight">
            {data.label}
          </p>
        )}
        <p className="text-[10px] text-slate-500 truncate capitalize mt-0.5 select-none">
          {comp?.name || compType}
        </p>
      </div>

      {/* Active simulation ring */}
      {isActive && !isFailed && (
        <span className="absolute inset-0 rounded-xl border border-emerald-500/40 animate-ping pointer-events-none" />
      )}
    </div>
  );
});

CustomNode.displayName = 'CustomNode';
export default CustomNode;
