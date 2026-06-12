import { ArchNode, ArchEdge, ComparisonResult } from '@/app/types';
import { componentDatabase } from '@/app/data/components';

export const compareArchitectures = (
  userNodes: ArchNode[],
  userEdges: ArchEdge[],
  refNodes: ArchNode[],
  refEdges: ArchEdge[]
): ComparisonResult => {
  if (userNodes.length === 0) {
    return {
      matchScore: 0,
      missingComponents: refNodes.map((n) => ({
        type: n.data.componentType,
        name: n.data.label,
        reason: 'Essential node not found on canvas.',
      })),
      extraComponents: [],
      commonComponents: [],
      missingConnections: [],
      feedback: 'The canvas is empty. Start placing components to build the reference design.',
    };
  }

  // Group components by type
  const userTypes = new Set(userNodes.map((n) => n.data.componentType));
  const refTypes = new Set(refNodes.map((n) => n.data.componentType));

  const missingComponents: ComparisonResult['missingComponents'] = [];
  const extraComponents: ComparisonResult['extraComponents'] = [];
  const commonComponents: ComparisonResult['commonComponents'] = [];

  // Identify missing components
  refNodes.forEach((refNode) => {
    const t = refNode.data.componentType;
    if (!userTypes.has(t)) {
      // Avoid duplicate reports of the same missing type
      if (!missingComponents.some((m) => m.type === t)) {
        missingComponents.push({
          type: t,
          name: componentDatabase[t]?.name || t,
          reason: `Your design lacks a ${t} component. In the reference architecture, this is used for: ${refNode.data.description || 'infrastructure scaling'}.`,
        });
      }
    }
  });

  // Identify extra components
  userNodes.forEach((userNode) => {
    const t = userNode.data.componentType;
    if (!refTypes.has(t)) {
      if (!extraComponents.some((x) => x.type === t)) {
        extraComponents.push({
          type: t,
          name: userNode.data.label,
          assessment: `This component is not strictly required in the reference template, but could be useful for specific custom requirements.`,
        });
      }
    } else {
      if (!commonComponents.some((c) => c.type === t)) {
        commonComponents.push({
          type: t,
          name: userNode.data.label,
        });
      }
    }
  });

  // Check connections logic
  // Map connections as pairs of component types to see if structural flows match
  const userFlows = new Set<string>();
  userEdges.forEach((e) => {
    const src = userNodes.find((n) => n.id === e.source);
    const tgt = userNodes.find((n) => n.id === e.target);
    if (src && tgt) {
      userFlows.add(`${src.data.componentType}->${tgt.data.componentType}`);
    }
  });

  const refFlows = new Set<string>();
  refEdges.forEach((e) => {
    const src = refNodes.find((n) => n.id === e.source);
    const tgt = refNodes.find((n) => n.id === e.target);
    if (src && tgt) {
      refFlows.add(`${src.data.componentType}->${tgt.data.componentType}`);
    }
  });

  const missingConnections: string[] = [];
  refFlows.forEach((flow) => {
    if (!userFlows.has(flow)) {
      const [srcType, tgtType] = flow.split('->');
      missingConnections.push(`Missing connection from [${srcType}] to [${tgtType}]`);
    }
  });

  // Calculate matching score
  // Matching nodes score (50%) + Matching edges score (50%)
  const matchedNodesCount = Array.from(refTypes).filter((t) => userTypes.has(t)).length;
  const nodeScore = refTypes.size > 0 ? (matchedNodesCount / refTypes.size) * 50 : 50;

  const matchedEdgesCount = Array.from(refFlows).filter((flow) => userFlows.has(flow)).length;
  const edgeScore = refFlows.size > 0 ? (matchedEdgesCount / refFlows.size) * 50 : 50;

  const matchScore = Math.max(10, Math.min(100, Math.round(nodeScore + edgeScore)));

  // Compose feedback
  let feedback = '';
  if (matchScore >= 90) {
    feedback = 'Exceptional design! Your architecture matches the reference standards perfectly. All critical data flows and nodes are placed.';
  } else if (matchScore >= 70) {
    feedback = 'Good attempt. You have the core services in place, but you missed a few connections or sub-caching layers. Check the details below.';
  } else {
    feedback = 'Your design is missing key infrastructural nodes. Review the reference layout and think about scaling, caching, and decoupling.';
  }

  return {
    matchScore,
    missingComponents,
    extraComponents,
    commonComponents,
    missingConnections,
    feedback,
  };
};
