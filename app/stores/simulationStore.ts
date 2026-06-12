import { create } from 'zustand';
import { SimulationPacket } from '@/app/types';

interface SimulationState {
  isSimulating: boolean;
  simulationSpeed: 'slow' | 'normal' | 'fast';
  activePackets: SimulationPacket[];
  requestLabel: string;

  // Failure Testing states
  failedNodeIds: string[];
  degradedNodeIds: string[];

  // Action methods
  startSimulation: (label?: string) => void;
  stopSimulation: () => void;
  setSimulationSpeed: (speed: 'slow' | 'normal' | 'fast') => void;
  setActivePackets: (packets: SimulationPacket[]) => void;
  
  // Failure methods
  toggleNodeFailure: (nodeId: string, downstreamIds: string[]) => void;
  clearFailures: () => void;
}

export const useSimulationStore = create<SimulationState>((set) => ({
  isSimulating: false,
  simulationSpeed: 'normal',
  activePackets: [],
  requestLabel: 'GET /api/v1/feed',

  failedNodeIds: [],
  degradedNodeIds: [],

  startSimulation: (label = 'GET /api/v1/feed') =>
    set({ isSimulating: true, requestLabel: label, activePackets: [] }),

  stopSimulation: () =>
    set({ isSimulating: false, activePackets: [] }),

  setSimulationSpeed: (speed) => set({ simulationSpeed: speed }),

  setActivePackets: (packets) => set({ activePackets: packets }),

  toggleNodeFailure: (nodeId, downstreamIds) =>
    set((state) => {
      const isFailed = state.failedNodeIds.includes(nodeId);
      const newFailed = isFailed
        ? state.failedNodeIds.filter((id) => id !== nodeId)
        : [...state.failedNodeIds, nodeId];

      // Recompute degraded nodes. If we turn OFF a failed node, we should remove its downstream.
      // We pass in all downstream nodes derived from the failure analysis engine.
      return {
        failedNodeIds: newFailed,
        degradedNodeIds: isFailed
          ? state.degradedNodeIds.filter((id) => !downstreamIds.includes(id))
          : Array.from(new Set([...state.degradedNodeIds, ...downstreamIds])),
      };
    }),

  clearFailures: () => set({ failedNodeIds: [], degradedNodeIds: [] }),
}));
