import { useEffect, useRef } from 'react';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { useSimulationStore } from '@/app/stores/simulationStore';
import { SimulationPacket } from '@/app/types';

export const useSimulation = () => {
  const { nodes, edges } = useCanvasStore();
  const {
    isSimulating,
    simulationSpeed,
    failedNodeIds,
    stopSimulation,
    setActivePackets,
  } = useSimulationStore();

  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Speed mapping in milliseconds per edge traversal
  const durationMap = {
    slow: 3000,
    normal: 1500,
    fast: 700,
  };

  useEffect(() => {
    if (!isSimulating) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      return;
    }

    // Identify entry points (clients / apps)
    const clientNodes = nodes.filter((n) =>
      ['client', 'mobile-app', 'web-app'].includes(n.data.componentType)
    );

    if (clientNodes.length === 0 || edges.length === 0) {
      stopSimulation();
      return;
    }

    const duration = durationMap[simulationSpeed];
    startTimeRef.current = performance.now();

    // Map pathways from clients down the network tree
    // We compute paths: Client -> LB/Gateway -> Microservice -> DB
    // To do this simply, we find edges originating from clients, then edges originating from their targets, etc.
    interface PathStep {
      fromId: string;
      toId: string;
      edgeId: string;
      tier: number; // 0, 1, 2...
    }

    const pathSteps: PathStep[] = [];
    const visited = new Set<string>();

    // Init queue with clients
    const queue: { nodeId: string; tier: number }[] = clientNodes.map((c) => ({
      nodeId: c.id,
      tier: 0,
    }));
    clientNodes.forEach((c) => visited.add(c.id));

    while (queue.length > 0) {
      const { nodeId, tier } = queue.shift()!;
      
      // Stop forwarding if this node is failed
      if (failedNodeIds.includes(nodeId)) {
        continue;
      }

      const outgoingEdges = edges.filter((e) => e.source === nodeId);
      outgoingEdges.forEach((edge) => {
        if (!visited.has(edge.target)) {
          visited.add(edge.target);
          pathSteps.push({
            fromId: nodeId,
            toId: edge.target,
            edgeId: edge.id,
            tier,
          });
          // Add to queue to traverse further downstream
          queue.push({ nodeId: edge.target, tier: tier + 1 });
        }
      });
    }

    if (pathSteps.length === 0) {
      stopSimulation();
      return;
    }

    const maxTier = Math.max(...pathSteps.map((s) => s.tier));
    const totalDuration = (maxTier + 1) * duration;

    const tick = (now: number) => {
      if (!startTimeRef.current) return;
      const elapsed = now - startTimeRef.current;

      if (elapsed >= totalDuration) {
        // Loop the simulation
        startTimeRef.current = performance.now();
        animationRef.current = requestAnimationFrame(tick);
        return;
      }

      // Determine active packets based on elapsed time and tiers
      const packets: SimulationPacket[] = [];

      pathSteps.forEach((step, idx) => {
        const tierStart = step.tier * duration;
        const tierEnd = tierStart + duration;

        if (elapsed >= tierStart && elapsed < tierEnd) {
          const progress = (elapsed - tierStart) / duration;
          
          // Check if parent node is failed — if so, this packet shouldn't execute
          // (Since queue stopped at failed node, we won't have steps originating from failed nodes,
          // but we might have steps landing on failed nodes. Let's show progress going to failed node, then terminating)
          
          packets.push({
            id: `packet-${step.edgeId}-${idx}`,
            fromNode: step.fromId,
            toNode: step.toId,
            progress,
            color: failedNodeIds.includes(step.toId) ? '#EF4444' : '#10B981',
            label: failedNodeIds.includes(step.toId) ? 'Drop' : 'ACK',
          });
        }
      });

      // Highlight nodes that are currently receiving packets
      // We can do this dynamically or keep it in activePackets
      setActivePackets(packets);
      
      animationRef.current = requestAnimationFrame(tick);
    };

    animationRef.current = requestAnimationFrame(tick);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isSimulating, simulationSpeed, nodes, edges, failedNodeIds]);

  return {
    isSimulating,
    simulationSpeed,
  };
};
