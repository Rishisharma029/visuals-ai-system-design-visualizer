'use client';

import React from 'react';
import { EdgeProps, getBezierPath, EdgeLabelRenderer } from 'reactflow';

export interface CustomEdgeData {
  protocol?: string;
  edgeType?: 'default' | 'animated' | 'dashed' | 'thick';
  label?: string;
}

export const CustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
  selected,
}: EdgeProps<CustomEdgeData>) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetPosition,
    targetX,
    targetY,
  });

  const protocol = data?.protocol;
  const edgeType = data?.edgeType || 'default';

  // Map protocol to color badges
  const getProtocolColor = (proto: string) => {
    switch (proto.toUpperCase()) {
      case 'HTTP':
      case 'REST':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'GRPC':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'WEBSOCKET':
      case 'WS':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'TCP':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'GRAPHQL':
        return 'bg-pink-500/10 text-pink-400 border-pink-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  // Prepare custom path styles based on edgeType
  let customStyle = { ...style };
  if (selected) {
    customStyle.stroke = '#3b82f6';
    customStyle.filter = 'drop-shadow(0 0 6px rgba(59, 130, 246, 0.6))';
  }

  if (edgeType === 'thick') {
    customStyle.strokeWidth = 3;
  } else if (edgeType === 'dashed') {
    customStyle.strokeDasharray = '5 5';
  }

  return (
    <>
      <path
        id={id}
        style={customStyle}
        className={`react-flow__edge-path ${edgeType === 'animated' ? 'animated' : ''}`}
        d={edgePath}
        markerEnd={markerEnd}
      />
      {protocol && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
            }}
            className="nodrag nopan select-none"
          >
            <div
              className={`px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide border uppercase backdrop-blur-md shadow-lg ${getProtocolColor(
                protocol
              )}`}
            >
              {protocol}
            </div>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

export default CustomEdge;
