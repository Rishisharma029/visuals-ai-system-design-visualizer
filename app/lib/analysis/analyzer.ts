import { ArchNode, ArchEdge, AnalysisResult, AnalysisIssue, ScalabilityScore, ComponentType } from '@/app/types';

export const analyzeArchitecture = (nodes: ArchNode[], edges: ArchEdge[]): AnalysisResult => {
  const issues: AnalysisIssue[] = [];
  const suggestions: string[] = [];

  if (nodes.length === 0) {
    return {
      issues: [],
      score: { overall: 100, faultTolerance: 100, availability: 100, redundancy: 100, scalability: 100, performance: 100, security: 100 },
      suggestions: ['Start by dragging and dropping components from the sidebar to design your system architecture.'],
    };
  }

  // Count nodes of each type
  const counts: Partial<Record<ComponentType, number>> = {};
  nodes.forEach((n) => {
    const t = n.data.componentType;
    counts[t] = (counts[t] || 0) + 1;
  });

  const hasLB = (counts['load-balancer'] || 0) > 0;
  const hasAPIGw = (counts['api-gateway'] || 0) > 0;
  const hasRedis = (counts['redis-cache'] || 0) > 0;
  const hasCDN = (counts['cdn'] || 0) > 0;
  const hasAuth = (counts['auth-service'] || 0) > 0;
  const hasMQ = (counts['message-queue'] || 0) > 0;
  const hasSQL = (counts['sql-database'] || 0) > 0;
  const hasNoSQL = (counts['nosql-database'] || 0) > 0;
  const hasDB = (counts['database'] || 0) > 0 || hasSQL || hasNoSQL;
  const hasS3 = (counts['object-storage'] || 0) > 0;
  const hasMonitoring = (counts['monitoring'] || 0) > 0;

  // 1. Check Load Balancing / Ingress
  const clientNodes = nodes.filter((n) => ['client', 'mobile-app', 'web-app'].includes(n.data.componentType));
  const computeNodes = nodes.filter((n) => ['microservice', 'auth-service'].includes(n.data.componentType));

  let directClientToService = false;
  clientNodes.forEach((c) => {
    const connectedEdges = edges.filter((e) => e.source === c.id);
    connectedEdges.forEach((e) => {
      const targetNode = nodes.find((n) => n.id === e.target);
      if (targetNode && ['microservice', 'auth-service', 'database', 'sql-database', 'nosql-database'].includes(targetNode.data.componentType)) {
        directClientToService = true;
      }
    });
  });

  if (directClientToService && !hasLB && !hasAPIGw) {
    issues.push({
      id: 'missing-ingress-balancing',
      severity: 'critical',
      title: 'Direct Client Ingress (No Load Balancer / API Gateway)',
      description: 'Clients are directly invoking backend microservices or databases. This causes high coupling, exposes service endpoints, and makes routing/scaling difficult.',
      affectedNodes: clientNodes.map((c) => c.id),
      recommendation: 'Add an API Gateway or Load Balancer node between the clients and your services to handle reverse proxying and traffic distribution.',
    });
  }

  // 2. Check Database Caching
  if (hasDB && !hasRedis) {
    const dbNodes = nodes.filter((n) => ['database', 'sql-database', 'nosql-database'].includes(n.data.componentType));
    issues.push({
      id: 'missing-cache',
      severity: 'warning',
      title: 'Database Read Hotspots (No Caching Layer)',
      description: 'Your databases are handling all read traffic directly. In high-scale applications, read-heavy operations can easily saturate database connections, leading to latency.',
      affectedNodes: dbNodes.map((d) => d.id),
      recommendation: 'Introduce a Redis Cache layer in front of the database to intercept popular queries and serve static key-value lookups in sub-milliseconds.',
    });
  }

  // 3. Static Media Distribution (CDN)
  if (hasS3 && !hasCDN) {
    const s3Nodes = nodes.filter((n) => n.data.componentType === 'object-storage');
    issues.push({
      id: 'missing-cdn',
      severity: 'warning',
      title: 'Inefficient File Delivery (No Content Delivery Network)',
      description: 'Your Object Storage is serving files directly to clients. This causes high egress costs and slow asset download speeds for geographically dispersed users.',
      affectedNodes: s3Nodes.map((s) => s.id),
      recommendation: 'Add a CDN (Content Delivery Network) between clients and the Object Storage bucket to cache static assets (images, videos, styles) at edge nodes.',
    });
  }

  // 4. Single Point of Failure (SPOF)
  // Check if critical compute services have duplicate instances for redundancy
  const singleInstances = computeNodes.filter((c) => {
    // Group by component type
    const sameTypeCount = nodes.filter((n) => n.data.componentType === c.data.componentType).length;
    return sameTypeCount === 1;
  });

  if (singleInstances.length > 0) {
    issues.push({
      id: 'compute-spof',
      severity: 'warning',
      title: 'Compute Service SPOF (No Redundancy)',
      description: 'Critical business services (e.g. auth, microservices) are running as single instances. If one instance encounters an outage, the entire corresponding feature will fail.',
      affectedNodes: singleInstances.map((s) => s.id),
      recommendation: 'Deploy these services in duplicate/triplicate configurations (active-active) behind a Load Balancer to achieve high availability.',
    });
  }

  // 5. Monitoring / Observability Check
  if (!hasMonitoring) {
    issues.push({
      id: 'missing-monitoring',
      severity: 'info',
      title: 'Observability Gap (No Monitoring Service)',
      description: 'Your system design lacks active logs collection, metrics dashboards, or distributed tracing. Without monitoring, identifying latency bottlenecks and failures is blind work.',
      affectedNodes: [],
      recommendation: 'Deploy a Monitoring Service (like Prometheus/CloudWatch) to gather infrastructure health and API metrics.',
    });
  }

  // 6. Security (Unauthenticated DB Access)
  let directClientToDb = false;
  const dbNodeIds = nodes
    .filter((n) => ['database', 'sql-database', 'nosql-database'].includes(n.data.componentType))
    .map((n) => n.id);
  
  clientNodes.forEach((c) => {
    const directDbs = edges.filter((e) => e.source === c.id && dbNodeIds.includes(e.target));
    if (directDbs.length > 0) {
      directClientToDb = true;
    }
  });

  if (directClientToDb) {
    issues.push({
      id: 'security-db-exposure',
      severity: 'critical',
      title: 'Critical Security Risk: Public Database Access',
      description: 'Clients are directly connected to database storage. This exposes database credentials, allows arbitrary writes/deletes, and violates basic secure architecture principles.',
      affectedNodes: clientNodes.map((c) => c.id).concat(dbNodeIds),
      recommendation: 'Route all user actions through a Secure Microservice or API Gateway, forcing user validation before data store interaction.',
    });
  }

  // 7. Message Queue checking for decoupling
  // If we have services calling other services synchronously (directly connected) and no MQ, recommend decoupling
  let synchronousServiceHops = 0;
  edges.forEach((e) => {
    const srcNode = nodes.find((n) => n.id === e.source);
    const tgtNode = nodes.find((n) => n.id === e.target);
    if (
      srcNode && tgtNode &&
      srcNode.data.componentType === 'microservice' &&
      tgtNode.data.componentType === 'microservice'
    ) {
      synchronousServiceHops++;
    }
  });

  if (synchronousServiceHops > 1 && !hasMQ) {
    issues.push({
      id: 'missing-async-decoupling',
      severity: 'info',
      title: 'Synchronous Microservice Coupling',
      description: 'Microservices are chained together via synchronous calls. A failure or latency spike in a downstream service will propagate upstream, leading to cascading failures.',
      affectedNodes: nodes.filter((n) => n.data.componentType === 'microservice').map((n) => n.id),
      recommendation: 'Introduce a Message Queue (like SQS or Kafka) to enable asynchronous communication (event-driven architecture) between services.',
    });
  }

  // Calculate scores
  const score = calculateScalabilityScore(issues, nodes);

  // Suggestions generation
  if (issues.length === 0) {
    suggestions.push('Great job! Your architecture follows best-practices with appropriate load balancing, caching, and CDN tiers.');
  } else {
    issues.forEach((issue) => {
      suggestions.push(`Fix ${issue.title}: ${issue.recommendation}`);
    });
  }

  return { issues, score, suggestions };
};

const calculateScalabilityScore = (issues: AnalysisIssue[], nodes: ArchNode[]): ScalabilityScore => {
  // Base weights for scoring
  let faultTolerance = 100;
  let availability = 100;
  let redundancy = 100;
  let scalability = 100;
  let performance = 100;
  let security = 100;

  // Evaluate issues
  issues.forEach((issue) => {
    if (issue.severity === 'critical') {
      security -= 40;
      faultTolerance -= 35;
      availability -= 30;
      performance -= 20;
    } else if (issue.severity === 'warning') {
      if (issue.id === 'missing-cache') {
        performance -= 30;
        scalability -= 25;
      }
      if (issue.id === 'missing-cdn') {
        performance -= 20;
        scalability -= 15;
      }
      if (issue.id === 'compute-spof') {
        redundancy -= 40;
        faultTolerance -= 30;
        availability -= 20;
      }
    } else if (issue.severity === 'info') {
      if (issue.id === 'missing-monitoring') {
        faultTolerance -= 10;
        availability -= 10;
      }
      if (issue.id === 'missing-async-decoupling') {
        scalability -= 15;
        faultTolerance -= 10;
      }
    }
  });

  // Bound scores [0, 100]
  const clamp = (val: number) => Math.max(10, Math.min(100, val));
  
  faultTolerance = clamp(faultTolerance);
  availability = clamp(availability);
  redundancy = clamp(redundancy);
  scalability = clamp(scalability);
  performance = clamp(performance);
  security = clamp(security);

  // Weighted overall score
  const overall = Math.round(
    faultTolerance * 0.2 +
      availability * 0.15 +
      redundancy * 0.15 +
      scalability * 0.2 +
      performance * 0.15 +
      security * 0.15
  );

  return {
    overall: clamp(overall),
    faultTolerance,
    availability,
    redundancy,
    scalability,
    performance,
    security,
  };
};
