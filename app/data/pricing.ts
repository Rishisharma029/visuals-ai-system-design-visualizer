export interface AWSService {
  name: string;
  service: string;
  instances: { type: string; label: string; monthlyCost: number; specs: string }[];
}

export const awsPricing: Record<string, AWSService> = {
  client: {
    name: 'S3 static hosting + CloudFront CDN',
    service: 'CloudFront & S3',
    instances: [
      { type: 'small', label: '100 GB/mo transfer (Small)', monthlyCost: 10, specs: '100 GB data transfer, 10M requests' },
      { type: 'medium', label: '1 TB/mo transfer (Medium)', monthlyCost: 85, specs: '1 TB data transfer, 100M requests, basic WAF' },
      { type: 'large', label: '10 TB/mo transfer (Large)', monthlyCost: 780, specs: '10 TB data transfer, 1B requests, custom WAF, enterprise shield' },
    ],
  },
  'mobile-app': {
    name: 'AWS Amplify Backend Services',
    service: 'AWS Amplify',
    instances: [
      { type: 'small', label: 'Basic App Integration (Small)', monthlyCost: 15, specs: 'Up to 50k monthly active users' },
      { type: 'medium', label: 'Production scale (Medium)', monthlyCost: 120, specs: 'Up to 500k monthly active users' },
      { type: 'large', label: 'Enterprise deployment (Large)', monthlyCost: 980, specs: 'Millions of MAUs, high availability sync' },
    ],
  },
  'web-app': {
    name: 'AWS Amplify Hosting / ECS Frontend',
    service: 'AWS Amplify / ECS',
    instances: [
      { type: 'small', label: 'Basic Hosting (Small)', monthlyCost: 12, specs: 'SSG + SSR, basic bandwidth' },
      { type: 'medium', label: 'Dedicated container (Medium)', monthlyCost: 95, specs: 'ECS Fargate frontend, 2x containers, SSL termination' },
      { type: 'large', label: 'Global Frontend Cluster (Large)', monthlyCost: 750, specs: 'Multi-region ECS clusters behind Route 53 GSLB' },
    ],
  },
  'api-gateway': {
    name: 'Amazon API Gateway',
    service: 'Amazon API Gateway',
    instances: [
      { type: 'small', label: '1M requests/mo (Small)', monthlyCost: 3.5, specs: 'REST API, basic rate limiting' },
      { type: 'medium', label: '10M requests/mo (Medium)', monthlyCost: 35, specs: 'HTTP/REST API, custom domains, authorizer caching' },
      { type: 'large', label: '100M requests/mo (Large)', monthlyCost: 320, specs: 'High throughput HTTP API, private integrations, WAF protection' },
    ],
  },
  'load-balancer': {
    name: 'AWS Application Load Balancer',
    service: 'AWS ALB',
    instances: [
      { type: 'small', label: 'ALB single AZ (Small)', monthlyCost: 22, specs: 'Up to 10 LCU (Load Balancer Capacity Units)' },
      { type: 'medium', label: 'ALB Multi-AZ (Medium)', monthlyCost: 65, specs: 'Up to 50 LCU, advanced routing rules' },
      { type: 'large', label: 'Network Load Balancer (Large)', monthlyCost: 280, specs: 'High-throughput L4 NLB, millions of conns/sec' },
    ],
  },
  microservice: {
    name: 'AWS ECS Fargate Containers',
    service: 'AWS ECS Fargate',
    instances: [
      { type: 'small', label: '1x Container (0.5 vCPU, 1GB RAM) (Small)', monthlyCost: 18, specs: 'Basic container microservice' },
      { type: 'medium', label: '3x Containers (Auto-scaling) (Medium)', monthlyCost: 75, specs: 'Production backend microservice, multi-AZ' },
      { type: 'large', label: '10x Containers High CPU (Large)', monthlyCost: 480, specs: 'Auto-scaling cluster (2 vCPU, 4GB RAM per container)' },
    ],
  },
  'auth-service': {
    name: 'Amazon Cognito / Auth0 Integration',
    service: 'Amazon Cognito',
    instances: [
      { type: 'small', label: 'Cognito Free Tier / Under 50k MAUs (Small)', monthlyCost: 0, specs: 'Basic signup/signin features' },
      { type: 'medium', label: 'Production Auth (Cognito + SMS MFA) (Medium)', monthlyCost: 65, specs: 'Up to 100k MAUs, SMS-based MFA, social log-ins' },
      { type: 'large', label: 'Enterprise Security Auth (Large)', monthlyCost: 450, specs: 'SAML SSO, advanced security features, custom domains' },
    ],
  },
  database: {
    name: 'Amazon RDS Single-AZ database',
    service: 'Amazon RDS',
    instances: [
      { type: 'small', label: 'db.t3.micro (1 vCPU, 1GB RAM) (Small)', monthlyCost: 15, specs: '20GB storage, SSD gp3' },
      { type: 'medium', label: 'db.t3.medium (2 vCPU, 4GB RAM) (Medium)', monthlyCost: 65, specs: '100GB storage, SSD, basic backups' },
      { type: 'large', label: 'db.r6g.large (2 vCPU, 16GB RAM) (Large)', monthlyCost: 220, specs: '500GB storage, IOPS provisioned, high availability' },
    ],
  },
  'sql-database': {
    name: 'Amazon RDS (PostgreSQL/MySQL)',
    service: 'Amazon RDS PostgreSQL',
    instances: [
      { type: 'small', label: 'db.t3.small (2 vCPU, 2GB RAM) (Small)', monthlyCost: 35, specs: '30GB storage, basic backups' },
      { type: 'medium', label: 'db.m6g.large Multi-AZ (Medium)', monthlyCost: 180, specs: '200GB storage, automated backups, 1x read replica' },
      { type: 'large', label: 'db.r6g.2xlarge Multi-AZ (Large)', monthlyCost: 720, specs: '1TB storage, 10,000 IOPS, 2x read replicas' },
    ],
  },
  'nosql-database': {
    name: 'Amazon DynamoDB',
    service: 'Amazon DynamoDB',
    instances: [
      { type: 'small', label: 'DynamoDB Pay-Per-Request (Small)', monthlyCost: 15, specs: 'Basic storage, up to 1M reads/writes per month' },
      { type: 'medium', label: 'Provisioned 100 WCU / 200 RCU (Medium)', monthlyCost: 95, specs: '50 GB storage, high throughput, point-in-time recovery' },
      { type: 'large', label: 'Global Tables Multi-Region (Large)', monthlyCost: 680, specs: '500 GB storage, active-active global replication' },
    ],
  },
  'redis-cache': {
    name: 'Amazon ElastiCache Redis',
    service: 'Amazon ElastiCache',
    instances: [
      { type: 'small', label: 'cache.t3.micro (Small)', monthlyCost: 15, specs: 'Basic in-memory caching' },
      { type: 'medium', label: 'cache.t3.medium replication group (Medium)', monthlyCost: 72, specs: 'Multi-AZ, 1 primary + 1 replica node' },
      { type: 'large', label: 'cache.r6g.xlarge Cluster mode (Large)', monthlyCost: 380, specs: 'Sharded cluster, 3 shards, high write throughput' },
    ],
  },
  'message-queue': {
    name: 'Amazon SQS / SNS Messaging',
    service: 'Amazon SQS / SNS',
    instances: [
      { type: 'small', label: 'Under 10M messages/mo (Small)', monthlyCost: 5, specs: 'Standard queue, basic pub/sub' },
      { type: 'medium', label: '50M messages/mo (Medium)', monthlyCost: 28, specs: 'FIFO queues, dead letter queues, retry automation' },
      { type: 'large', label: '500M messages/mo (Large)', monthlyCost: 240, specs: 'High throughput, multi-subscriber topics, SNS + SQS fanout' },
    ],
  },
  cdn: {
    name: 'Amazon CloudFront CDN',
    service: 'Amazon CloudFront',
    instances: [
      { type: 'small', label: '150 GB Egress / mo (Small)', monthlyCost: 12, specs: 'Standard edge caching' },
      { type: 'medium', label: '1 TB Egress / mo (Medium)', monthlyCost: 80, specs: 'Custom SSL, basic web application firewall (WAF)' },
      { type: 'large', label: '10 TB Egress / mo (Large)', monthlyCost: 650, specs: 'Advanced WAF, geo-routing, origin shield protection' },
    ],
  },
  'object-storage': {
    name: 'Amazon S3 Simple Storage Service',
    service: 'Amazon S3',
    instances: [
      { type: 'small', label: '50 GB storage (Small)', monthlyCost: 2, specs: 'Standard tier, basic API calls' },
      { type: 'medium', label: '1 TB storage + Lifecycle policies (Medium)', monthlyCost: 25, specs: 'Standard IA + Glacier tiers, basic transfer costs' },
      { type: 'large', label: '10 TB storage + Multi-Region Sync (Large)', monthlyCost: 290, specs: 'Cross-region replication, high egress traffic' },
    ],
  },
  monitoring: {
    name: 'Amazon CloudWatch / Datadog Integration',
    service: 'Amazon CloudWatch',
    instances: [
      { type: 'small', label: 'CloudWatch Free Tier (Small)', monthlyCost: 5, specs: '10 custom metrics, basic dashboards' },
      { type: 'medium', label: 'CloudWatch Custom Metrics + Logs (Medium)', monthlyCost: 45, specs: 'APM, detailed monitoring, 30 days log retention' },
      { type: 'large', label: 'Datadog Enterprise / Full APM (Large)', monthlyCost: 380, specs: 'Distributed tracing, log aggregation, alerting engine' },
    ],
  },
  'search-engine': {
    name: 'Amazon OpenSearch Service (Elasticsearch)',
    service: 'Amazon OpenSearch',
    instances: [
      { type: 'small', label: 't3.small.search single node (Small)', monthlyCost: 32, specs: '10GB storage, basic search' },
      { type: 'medium', label: 't3.medium.search 2-node cluster (Medium)', monthlyCost: 110, specs: '50GB storage, replica shard, daily backups' },
      { type: 'large', label: 'r6g.xlarge.search 3-node cluster (Large)', monthlyCost: 540, specs: '500GB storage, high memory search, auto-scaling' },
    ],
  },
};
