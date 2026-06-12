import { useCanvasStore } from '@/app/stores/canvasStore';
import { useSimulationStore } from '@/app/stores/simulationStore';
import { getAffectedDownstreamNodes, analyzeFailures } from '@/app/lib/analysis/failure';

export const useFailureMode = () => {
  const { nodes, edges } = useCanvasStore();
  const { failedNodeIds, degradedNodeIds, toggleNodeFailure, clearFailures } =
    useSimulationStore();

  const handleToggleFailure = (nodeId: string) => {
    // 1. Calculate future failed states if we were to toggle this node
    const isCurrentlyFailed = failedNodeIds.includes(nodeId);
    
    // Simulate what the failed set will be
    const nextFailedNodeIds = isCurrentlyFailed
      ? failedNodeIds.filter((id) => id !== nodeId)
      : [...failedNodeIds, nodeId];

    // 2. Compute all downstream nodes impacted by the current failed set
    const downstreamIds = getAffectedDownstreamNodes(nextFailedNodeIds, nodes, edges);

    // 3. Update simulation store
    toggleNodeFailure(nodeId, downstreamIds);
  };

  const activeFailureImpacts = analyzeFailures(failedNodeIds, nodes, edges);

  return {
    failedNodeIds,
    degradedNodeIds,
    toggleFailure: handleToggleFailure,
    clearFailures,
    impacts: activeFailureImpacts,
  };
};
