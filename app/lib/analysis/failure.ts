import { ArchNode, ArchEdge, FailureImpact } from '@/app/types';

export const getAffectedDownstreamNodes = (
  failedNodeIds: string[],
  nodes: ArchNode[],
  edges: ArchEdge[]
): string[] => {
  if (failedNodeIds.length === 0) return [];

  const affected = new Set<string>();
  const queue = [...failedNodeIds];

  // We find downstream nodes in the directed graph
  while (queue.length > 0) {
    const current = queue.shift()!;
    
    // Find all edges where 'current' is the source
    const downstreamEdges = edges.filter((e) => e.source === current);
    downstreamEdges.forEach((edge) => {
      const targetId = edge.target;
      if (!failedNodeIds.includes(targetId) && !affected.has(targetId)) {
        affected.add(targetId);
        queue.push(targetId);
      }
    });
  }

  return Array.from(affected);
};

export const analyzeFailures = (
  failedNodeIds: string[],
  nodes: ArchNode[],
  _edges: ArchEdge[]
): FailureImpact[] => {
  const impacts: FailureImpact[] = [];
  if (failedNodeIds.length === 0) return [];

  // Group failed nodes by their component type
  const failedTypes = failedNodeIds.map((id) => {
    const node = nodes.find((n) => n.id === id);
    return { type: node?.data.componentType, label: node?.data.label || 'Unknown Node' };
  });

  failedTypes.forEach(({ type, label }) => {
    switch (type) {
      case 'redis-cache':
        impacts.push({
          metric: 'Database Read Load',
          before: '150 QPS (Cached)',
          after: '680 QPS (+350% Traffic)',
          severity: 'high',
          description: `Cache Failure on [${label}]: All read requests are falling back to the database. The database CPU usage is spiking, potentially leading to connection exhaustion.`,
        });
        impacts.push({
          metric: 'Average API Latency',
          before: '45ms',
          after: '310ms (+580%)',
          severity: 'medium',
          description: 'Cache misses force disk reads and SQL query executions instead of in-memory Redis fetches.',
        });
        break;

      case 'load-balancer':
        impacts.push({
          metric: 'Ingress Availability',
          before: '99.99%',
          after: '0.00% (Offline)',
          severity: 'critical',
          description: `Ingress failure on [${label}]: The entry load balancer went down. Traffic cannot reach any backend service. System is experiencing a complete outage.`,
        });
        break;

      case 'api-gateway':
        impacts.push({
          metric: 'API Endpoints Health',
          before: '100% operational',
          after: 'Service Unavailable (503)',
          severity: 'critical',
          description: `API Gateway [${label}] offline. All downstream REST/WebSocket APIs are unreachable for client apps.`,
        });
        break;

      case 'auth-service':
        impacts.push({
          metric: 'User Authentication Rate',
          before: '99.99% success',
          after: '0% Success (401 Unauthorized)',
          severity: 'critical',
          description: `Authentication Service [${label}] failed. Users cannot log in, register, or validate tokens. Existing client requests are being rejected.`,
        });
        break;

      case 'sql-database':
      case 'database':
        impacts.push({
          metric: 'Write Availability',
          before: 'Writable',
          after: 'Read-Only / Connection Error',
          severity: 'critical',
          description: `Database outage on [${label}]: Transactions are failing. Purchases, profile updates, and states cannot be recorded. Data loss potential if cache is not persistent.`,
        });
        break;

      case 'nosql-database':
        impacts.push({
          metric: 'Data Store Availability',
          before: '99.99% operational',
          after: 'Offline / Write Cascade Failure',
          severity: 'critical',
          description: `NoSQL Store [${label}] went down. Downstream services trying to persist timeline keys or activity streams are buffering memory or crashing.`,
        });
        break;

      case 'message-queue':
        impacts.push({
          metric: 'Task Processing Latency',
          before: '< 2 seconds',
          after: 'Processing Stopped (Infinite delay)',
          severity: 'high',
          description: `Queue Failure on [${label}]: Decoupled tasks (like email sends, push alerts, or video transcode dispatches) cannot be processed. Event buffer is filled.`,
        });
        break;

      case 'cdn':
        impacts.push({
          metric: 'Asset Download Speed',
          before: '75ms average',
          after: '820ms average',
          severity: 'high',
          description: `CDN [${label}] offline. Clients are retrieving static assets directly from the primary S3 Storage origin, saturating origin bandwidth and causing load slowdown.`,
        });
        break;

      case 'microservice':
        impacts.push({
          metric: 'Feature Service Availability',
          before: '100% operational',
          after: 'Degraded / 500 Server Error',
          severity: 'medium',
          description: `Microservice [${label}] crashed. Operations depending on this specific service will timeout or return error exceptions to the gateway.`,
        });
        break;

      case 'object-storage':
        impacts.push({
          metric: 'Upload/Media Ingestion',
          before: 'Successful',
          after: 'Failed (Disk write error)',
          severity: 'high',
          description: `Object Store [${label}] failed. File uploads, user avatar additions, and backup exports are failing.`,
        });
        break;

      default:
        impacts.push({
          metric: 'System Health',
          before: 'Healthy',
          after: 'Degraded',
          severity: 'medium',
          description: `Component [${label}] went offline. Check downstream nodes for cascading latency or connectivity failures.`,
        });
        break;
    }
  });

  return impacts;
};
