import { ArchNode, CostEstimate, ComponentCostItem } from '@/app/types';
import { awsPricing } from '@/app/data/pricing';

export const calculateCostEstimate = (nodes: ArchNode[]): CostEstimate => {
  const components: ComponentCostItem[] = [];
  let totalMonthly = 0;

  nodes.forEach((node) => {
    const type = node.data.componentType;
    const priceInfo = awsPricing[type];
    
    let costVal = 0;
    let serviceName = 'AWS Service';
    let instanceType = 'Standard';

    if (priceInfo) {
      serviceName = priceInfo.name;
      // We look at node-specific config if it exists, otherwise default to "medium" or "small" pricing
      const customCost = node.data.cost;
      if (customCost && customCost.monthlyCost !== undefined) {
        costVal = customCost.monthlyCost;
        serviceName = customCost.service;
        instanceType = customCost.instanceType || 'Custom';
      } else {
        // Find medium or small
        const defaultTier = priceInfo.instances.find((i) => i.type === 'medium') || priceInfo.instances[0];
        costVal = defaultTier ? defaultTier.monthlyCost : 0;
        instanceType = defaultTier ? defaultTier.label : 'Default';
      }
    }

    components.push({
      nodeId: node.id,
      nodeName: node.data.label || 'Unnamed Node',
      service: serviceName,
      instanceType: instanceType,
      monthlyCost: costVal,
    });

    totalMonthly += costVal;
  });

  return {
    components,
    totalMonthly: Math.round(totalMonthly * 100) / 100,
    totalYearly: Math.round(totalMonthly * 12 * 100) / 100,
  };
};
