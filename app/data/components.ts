import { ComponentInfo, ComponentType } from '@/app/types';

export const componentDatabase: Record<ComponentType, ComponentInfo> = {
  client: {
    type: 'client',
    name: 'Client',
    icon: '🖥️',
    color: '#3B82F6',
    gradient: ['#3B82F6', '#1D4ED8'],
    category: 'frontend',
    purpose:
      'The client is the end-user interface that sends requests to the backend. It can be a browser, desktop application, or any device that interacts with the system over the network.',
    advantages: [
      'Direct user interaction and feedback',
      'Rich UI/UX capabilities with modern frameworks',
      'Client-side caching reduces server load',
      'Offline-capable with service workers',
    ],
    disadvantages: [
      'Vulnerable to client-side attacks (XSS, CSRF)',
      'Device and browser fragmentation',
      'Limited computational resources compared to servers',
    ],
    scalingMethods: [
      'CDN for static asset delivery',
      'Code splitting and lazy loading',
      'Edge computing for reduced latency',
      'Progressive Web App (PWA) for offline support',
    ],
    useCases: [
      'Web dashboards and admin panels',
      'E-commerce storefronts',
      'SaaS application interfaces',
      'Real-time collaboration tools',
      'Data visualization platforms',
    ],
    interviewQuestions: [
      {
        question: 'How do you handle client-side caching to reduce backend load?',
        answer:
          'Client-side caching can be implemented using browser Cache API, localStorage, IndexedDB, or in-memory state managers like Redux/Zustand. HTTP cache headers (ETag, Cache-Control, Last-Modified) allow browsers to serve stale content and revalidate with conditional requests (304 Not Modified). Service workers enable offline-first strategies with cache-then-network or stale-while-revalidate patterns.',
      },
      {
        question: 'What strategies exist for optimizing initial page load time?',
        answer:
          'Key strategies include code splitting (dynamic imports), tree shaking, lazy loading below-the-fold content, preloading critical resources, using a CDN, compressing assets (Brotli/gzip), inlining critical CSS, server-side rendering or static generation, image optimization (WebP/AVIF), and reducing JavaScript bundle size. Lighthouse audits help identify performance bottlenecks.',
      },
      {
        question: 'How would you design a client that supports real-time updates?',
        answer:
          'Real-time can be achieved via WebSocket connections for full-duplex communication, Server-Sent Events (SSE) for server-to-client streaming, or long polling as a fallback. Libraries like Socket.IO abstract the transport layer. For at-scale systems, consider connection pooling, heartbeat mechanisms, reconnection with exponential backoff, and multiplexing subscriptions over a single socket.',
      },
    ],
    awsEquivalent: 'CloudFront + S3',
    defaultCost: { service: 'CloudFront', monthlyCost: 10, unit: '/month' },
  },

  'mobile-app': {
    type: 'mobile-app',
    name: 'Mobile App',
    icon: '📱',
    color: '#8B5CF6',
    gradient: ['#8B5CF6', '#6D28D9'],
    category: 'frontend',
    purpose:
      'Native or cross-platform mobile application that provides a rich, touch-optimized interface. Handles push notifications, offline storage, and device-specific features like camera and GPS.',
    advantages: [
      'Native device feature access (camera, GPS, sensors)',
      'Push notification support for engagement',
      'Offline data storage and sync capabilities',
      'Optimized performance for mobile hardware',
    ],
    disadvantages: [
      'App store review and approval process',
      'Platform fragmentation (iOS/Android)',
      'Higher development cost than web-only',
      'Update distribution depends on user action',
    ],
    scalingMethods: [
      'GraphQL to reduce over-fetching on mobile networks',
      'Background sync for intermittent connectivity',
      'Lazy asset loading and image compression',
      'Delta updates to minimize download size',
    ],
    useCases: [
      'Social media platforms (Instagram, TikTok)',
      'Ride-sharing apps (Uber, Lyft)',
      'Messaging apps (WhatsApp, Telegram)',
      'Banking and fintech applications',
      'Fitness and health trackers',
    ],
    interviewQuestions: [
      {
        question: 'How do you handle offline-first architecture for mobile apps?',
        answer:
          'Use local databases (SQLite, Realm, Core Data) to store data on-device. Implement a sync engine that queues mutations when offline and reconciles with the server when connectivity returns using conflict resolution strategies (last-write-wins, operational transforms, or CRDTs). Background sync APIs can schedule syncs even when the app is not in the foreground.',
      },
      {
        question: 'How do you minimize data usage for mobile users in low-bandwidth regions?',
        answer:
          'Use data compression (gzip/Brotli), implement pagination and lazy loading, serve adaptive image quality based on network speed (via Network Information API), use GraphQL to fetch only needed fields, implement delta sync instead of full re-fetches, and support offline mode with local caching to reduce network calls.',
      },
      {
        question: 'What push notification architecture would you design for millions of users?',
        answer:
          'Use platform-native push services (APNs for iOS, FCM for Android) as they maintain persistent connections efficiently. Backend should have a notification service that batches messages, supports topic-based subscriptions, handles token management (registration, rotation, cleanup), and provides delivery tracking. Fan-out can be handled via message queues (SQS/Kafka) to decouple notification generation from delivery.',
      },
    ],
    awsEquivalent: 'AWS Amplify',
    defaultCost: { service: 'Amplify', monthlyCost: 15, unit: '/month' },
  },

  'web-app': {
    type: 'web-app',
    name: 'Web App',
    icon: '🌐',
    color: '#06B6D4',
    gradient: ['#06B6D4', '#0891B2'],
    category: 'frontend',
    purpose:
      'Server-rendered or single-page web application serving the user interface through browsers. Supports SSR, SSG, and CSR architectures with frameworks like Next.js, React, or Vue.',
    advantages: [
      'No app store dependency — instant updates',
      'Cross-platform by default (any browser)',
      'SEO-friendly with server-side rendering',
      'Lower development cost than native mobile',
    ],
    disadvantages: [
      'Limited access to native device features',
      'Browser compatibility and polyfill overhead',
      'Dependent on network quality for initial load',
    ],
    scalingMethods: [
      'Static site generation (SSG) for cacheable pages',
      'Edge rendering with frameworks like Next.js',
      'CDN distribution for global reach',
      'Micro-frontend architecture for team scaling',
    ],
    useCases: [
      'SaaS dashboards and admin portals',
      'E-commerce product pages',
      'Content management systems',
      'Documentation and blog platforms',
      'Internal business tools',
    ],
    interviewQuestions: [
      {
        question: 'When would you choose SSR over CSR for a web app?',
        answer:
          'SSR is preferred when SEO is critical (e-commerce, blogs, marketing pages), when first-contentful-paint speed matters for conversion, or when the target audience has low-powered devices. CSR is better for highly interactive apps (dashboards, editors) where subsequent navigation speed matters more than initial load. Hybrid approaches (ISR in Next.js) combine the benefits of both.',
      },
      {
        question: 'How would you implement micro-frontends for a large web application?',
        answer:
          'Micro-frontends split a monolithic frontend into independently deployable modules. Implementation options include Module Federation (Webpack 5), iframe-based composition, Web Components for framework-agnostic modules, or a JavaScript-based orchestrator (single-spa). Each team owns a vertical slice (feature), deploys independently, and shares only a thin integration layer. Challenges include shared state management, consistent styling, and bundle size optimization.',
      },
      {
        question: 'How do you handle authentication state in a web application?',
        answer:
          'Use HTTP-only secure cookies for session-based auth (prevents XSS access to tokens), or store JWTs in memory (not localStorage) with refresh token rotation. Implement CSRF protection via tokens or SameSite cookies. For SSR apps, validate sessions server-side on each request. Consider OAuth 2.0 with PKCE for third-party auth. Token refresh should happen silently before expiry using interceptors.',
      },
    ],
    awsEquivalent: 'AWS Amplify Hosting',
    defaultCost: { service: 'Amplify Hosting', monthlyCost: 12, unit: '/month' },
  },

  'api-gateway': {
    type: 'api-gateway',
    name: 'API Gateway',
    icon: '🚪',
    color: '#F59E0B',
    gradient: ['#F59E0B', '#D97706'],
    category: 'networking',
    purpose:
      'Central entry point for all API requests. Handles routing, rate limiting, authentication, request/response transformation, API versioning, and protocol translation between clients and backend services.',
    advantages: [
      'Single entry point simplifies client integration',
      'Built-in rate limiting and throttling',
      'Request/response transformation and validation',
      'API versioning and backward compatibility',
      'Authentication and authorization enforcement',
    ],
    disadvantages: [
      'Single point of failure if not redundant',
      'Added latency for every request',
      'Configuration complexity grows with microservices',
      'Can become a bottleneck under extreme load',
    ],
    scalingMethods: [
      'Horizontal scaling behind a load balancer',
      'Edge deployment (API Gateway at CDN edge)',
      'Request caching for idempotent endpoints',
      'Rate limiting per client/tier to protect backends',
    ],
    useCases: [
      'Microservice API aggregation',
      'Mobile app backend (BFF pattern)',
      'Third-party API exposure and monetization',
      'Multi-tenant SaaS API management',
      'WebSocket and REST protocol bridging',
    ],
    interviewQuestions: [
      {
        question: 'What is the Backend-for-Frontend (BFF) pattern and when do you use it?',
        answer:
          'BFF creates a separate API Gateway or aggregation layer tailored to each client type (web, iOS, Android). Each BFF fetches data from multiple microservices and assembles responses optimized for its client. This reduces over-fetching, enables client-specific optimizations, and allows each frontend team to evolve their API independently. It adds operational complexity but is worth it when clients have vastly different data needs.',
      },
      {
        question: 'How do you implement rate limiting at the API Gateway?',
        answer:
          'Common algorithms include Token Bucket (allows bursts), Sliding Window Log (precise but memory-intensive), and Fixed Window Counter (simple but has boundary issues). Implement per-user, per-API-key, and global rate limits. Use distributed stores (Redis) for consistent limits across gateway instances. Return 429 Too Many Requests with Retry-After headers. Consider tiered rate limits for free vs. paid users.',
      },
      {
        question: 'How would you handle API versioning in a gateway?',
        answer:
          'Strategies include URL path versioning (/v1/users, /v2/users), header-based versioning (Accept: application/vnd.api+json;version=2), and query parameter versioning (?version=2). URL versioning is most common and explicit. The gateway routes to the correct backend version. Implement sunset headers for deprecated versions. Use feature flags internally to gradually migrate between versions without hard cutoffs.',
      },
    ],
    awsEquivalent: 'Amazon API Gateway',
    defaultCost: { service: 'API Gateway', monthlyCost: 35, unit: '/month' },
  },

  'load-balancer': {
    type: 'load-balancer',
    name: 'Load Balancer',
    icon: '⚖️',
    color: '#10B981',
    gradient: ['#10B981', '#059669'],
    category: 'networking',
    purpose:
      'Distributes incoming network traffic across multiple servers to ensure no single server is overwhelmed. Provides high availability, fault tolerance, and efficient resource utilization.',
    advantages: [
      'Eliminates single point of failure for backend servers',
      'Enables horizontal scaling transparently',
      'Health checks automatically route away from failed servers',
      'SSL termination offloads crypto from app servers',
    ],
    disadvantages: [
      'The load balancer itself can be a SPOF if not redundant',
      'Session affinity (sticky sessions) can cause uneven distribution',
      'Added network hop increases latency slightly',
    ],
    scalingMethods: [
      'Active-passive or active-active LB pairs',
      'DNS-based global load balancing (GSLB)',
      'Layer 4 (TCP) for raw throughput, Layer 7 (HTTP) for content routing',
      'Auto-scaling groups with dynamic target registration',
    ],
    useCases: [
      'Web server farms handling millions of requests',
      'Microservice traffic distribution',
      'Database read replica load distribution',
      'WebSocket connection balancing',
      'Multi-region failover routing',
    ],
    interviewQuestions: [
      {
        question: 'What are the differences between L4 and L7 load balancers?',
        answer:
          'Layer 4 (Transport) load balancers route based on IP and TCP/UDP port — they are fast and protocol-agnostic but cannot inspect request content. Layer 7 (Application) load balancers inspect HTTP headers, cookies, URLs, and can make content-based routing decisions (e.g., /api → service A, /images → service B). L7 enables features like SSL termination, header manipulation, and WebSocket upgrades, but adds processing overhead.',
      },
      {
        question: 'Compare Round Robin, Least Connections, and Consistent Hashing algorithms.',
        answer:
          'Round Robin distributes requests sequentially — simple but ignores server load. Least Connections routes to the server with fewest active connections — better for long-lived connections (WebSockets). Consistent Hashing maps requests to servers via a hash ring — ideal for cache-friendly routing where the same user hits the same server. Weighted variants of each allow heterogeneous server capacities. IP Hash is useful for session affinity without cookies.',
      },
      {
        question: 'How would you design a global load balancing strategy?',
        answer:
          'Use DNS-based GSLB (GeoDNS) to route users to the nearest regional cluster. Each region has local L4/L7 load balancers distributing to servers. Implement health checks at both global and local levels. Use latency-based routing (AWS Route 53) or anycast for automatic failover. Handle cross-region data replication for consistency. Active-active regions provide highest availability; active-passive is simpler but has cold-start failover delays.',
      },
    ],
    awsEquivalent: 'Elastic Load Balancer (ALB/NLB)',
    defaultCost: { service: 'ALB', monthlyCost: 22, unit: '/month' },
  },

  microservice: {
    type: 'microservice',
    name: 'Microservice',
    icon: '⚙️',
    color: '#6366F1',
    gradient: ['#6366F1', '#4F46E5'],
    category: 'compute',
    purpose:
      'An independently deployable service handling a specific business domain. Communicates with other services via APIs or message queues. Enables team autonomy and technology diversity.',
    advantages: [
      'Independent deployment and scaling per service',
      'Technology-agnostic — each service can use its own stack',
      'Fault isolation — one service failure does not crash the system',
      'Enables parallel development across teams',
    ],
    disadvantages: [
      'Distributed system complexity (network failures, latency)',
      'Data consistency challenges across service boundaries',
      'Operational overhead (monitoring, logging, tracing)',
      'Service discovery and inter-service communication complexity',
    ],
    scalingMethods: [
      'Container orchestration (Kubernetes) with auto-scaling',
      'Serverless functions for event-driven services',
      'Database-per-service for independent storage scaling',
      'CQRS pattern to separate read/write workloads',
    ],
    useCases: [
      'User service, order service, payment service in e-commerce',
      'Feed generation service in social media',
      'Recommendation engine as an independent service',
      'Notification service handling email, SMS, push',
      'Search indexing service',
    ],
    interviewQuestions: [
      {
        question: 'How do you handle distributed transactions across microservices?',
        answer:
          'The Saga pattern orchestrates transactions across services as a sequence of local transactions with compensating actions for rollbacks. Two approaches: choreography (each service emits events and others react) and orchestration (a central coordinator directs the flow). The Outbox pattern combined with CDC ensures reliable event publishing. Two-phase commit (2PC) exists but is avoided in microservices due to blocking and tight coupling. Eventual consistency is preferred over strong consistency.',
      },
      {
        question: 'What is service discovery and how does it work?',
        answer:
          'Service discovery enables services to find each other without hardcoded addresses. Client-side discovery (services query a registry like Consul/Eureka) gives clients control over load balancing. Server-side discovery (a router/load balancer queries the registry) simplifies clients. DNS-based discovery (Kubernetes internal DNS) is simplest. Services register on startup and deregister on shutdown. Health checks evict unhealthy instances automatically.',
      },
      {
        question: 'How do you implement the Circuit Breaker pattern?',
        answer:
          'A circuit breaker monitors downstream call failures. In Closed state, requests pass through normally. After a failure threshold is exceeded, it trips to Open state, failing fast without making the call (returning cached/fallback response). After a timeout, it enters Half-Open state, allowing a test request — if it succeeds, it resets to Closed; if it fails, it goes back to Open. Libraries like Resilience4j and Polly implement this. Combine with retry policies, bulkheads, and timeouts for full resilience.',
      },
    ],
    awsEquivalent: 'ECS / EKS / Lambda',
    defaultCost: { service: 'ECS Fargate', monthlyCost: 45, unit: '/month' },
  },

  'auth-service': {
    type: 'auth-service',
    name: 'Auth Service',
    icon: '🔐',
    color: '#EF4444',
    gradient: ['#EF4444', '#DC2626'],
    category: 'compute',
    purpose:
      'Centralized authentication and authorization service. Manages user identity, sessions, tokens (JWT/OAuth), multi-factor authentication, and role-based access control (RBAC) across the entire system.',
    advantages: [
      'Centralized security policy enforcement',
      'Single Sign-On (SSO) across all services',
      'Supports multiple auth strategies (OAuth, SAML, OIDC)',
      'Audit trail for all authentication events',
    ],
    disadvantages: [
      'Critical SPOF — if auth is down, nothing works',
      'Token management complexity (refresh, revocation)',
      'Must handle sensitive data with extreme care',
    ],
    scalingMethods: [
      'Stateless JWT tokens reduce server-side session storage',
      'Redis-backed session store for distributed caching',
      'Horizontal scaling with shared key material',
      'Edge-based token validation (CDN-level auth)',
    ],
    useCases: [
      'User registration and login flows',
      'OAuth 2.0 provider for third-party integrations',
      'Role-based access control for admin/user tiers',
      'Multi-factor authentication (MFA/2FA)',
      'API key management for developer platforms',
    ],
    interviewQuestions: [
      {
        question: 'Compare JWT-based vs. session-based authentication.',
        answer:
          'Session-based auth stores session data server-side (Redis/DB) and uses a session ID cookie — simple to revoke but requires server-side state. JWT-based auth encodes claims in a signed token sent with each request — stateless and scalable but harder to revoke (requires blocklist or short expiry + refresh tokens). JWTs work well for microservices (each service can validate independently). Sessions are better when immediate revocation is critical (banking). Hybrid approaches use short-lived JWTs with refresh token rotation.',
      },
      {
        question: 'How do you implement OAuth 2.0 with PKCE for a mobile app?',
        answer:
          'PKCE (Proof Key for Code Exchange) prevents authorization code interception. The mobile app generates a random code_verifier, hashes it to create a code_challenge, and sends the challenge with the auth request. The authorization server returns an auth code. When exchanging the code for tokens, the app sends the original code_verifier. The server verifies the hash matches. This eliminates the need for client secrets on public clients (mobile/SPA). Use the Authorization Code flow with PKCE, never the Implicit flow.',
      },
      {
        question: 'How would you design a rate-limited, brute-force-resistant login system?',
        answer:
          'Implement progressive delays: after N failed attempts, add exponential backoff. Use Redis to track attempts per IP and per username. After a threshold (e.g., 5 failures), require CAPTCHA. After more failures, temporarily lock the account (15-30 min). Implement IP-based rate limiting. Use bcrypt/scrypt/Argon2 for password hashing (computationally expensive, slows brute force). Send alerts on suspicious login patterns. Support MFA as an additional layer.',
      },
    ],
    awsEquivalent: 'Amazon Cognito',
    defaultCost: { service: 'Cognito', monthlyCost: 25, unit: '/month' },
  },

  database: {
    type: 'database',
    name: 'Database',
    icon: '🗄️',
    color: '#F97316',
    gradient: ['#F97316', '#EA580C'],
    category: 'storage',
    purpose:
      'General-purpose persistent data store for structured or semi-structured application data. The backbone of most systems, providing ACID transactions, querying, and data integrity.',
    advantages: [
      'Durable, persistent data storage',
      'ACID transactions ensure data consistency',
      'Rich querying capabilities (SQL, indexes)',
      'Mature ecosystem with tooling and backups',
    ],
    disadvantages: [
      'Vertical scaling has hardware limits',
      'Schema migrations can be complex and risky',
      'Can become a bottleneck under heavy read/write load',
    ],
    scalingMethods: [
      'Read replicas for read-heavy workloads',
      'Sharding for horizontal write scaling',
      'Connection pooling (PgBouncer, ProxySQL)',
      'Materialized views for pre-computed queries',
    ],
    useCases: [
      'User accounts and profiles',
      'Transaction records and order history',
      'Content metadata and configurations',
      'Relational data with complex joins',
      'Financial records requiring ACID compliance',
    ],
    interviewQuestions: [
      {
        question: 'When would you choose SQL vs. NoSQL?',
        answer:
          'Choose SQL (PostgreSQL, MySQL) when you need ACID transactions, complex joins, strong consistency, and structured relational data (e-commerce, banking). Choose NoSQL when you need flexible schemas (MongoDB), extreme write throughput (Cassandra), key-value access patterns (DynamoDB), or graph relationships (Neo4j). Many modern systems use polyglot persistence — combining SQL for transactional data with NoSQL for specific access patterns.',
      },
      {
        question: 'How does database sharding work and what are its challenges?',
        answer:
          'Sharding horizontally partitions data across multiple database instances using a shard key (e.g., user_id % N). Range-based sharding partitions by value ranges; hash-based sharding distributes evenly. Challenges include cross-shard queries (expensive joins), rebalancing when adding shards, maintaining referential integrity across shards, and choosing the right shard key to avoid hotspots. Vitess and Citus extend MySQL/PostgreSQL with transparent sharding.',
      },
      {
        question: 'Explain the CAP theorem and its practical implications.',
        answer:
          'CAP states a distributed system can guarantee at most two of: Consistency (all nodes see the same data), Availability (every request gets a response), and Partition tolerance (system works despite network splits). Since network partitions are unavoidable, you choose between CP (consistent but may reject requests — e.g., HBase, MongoDB with majority reads) and AP (available but may serve stale data — e.g., Cassandra, DynamoDB). PACELC extends this: when no Partition, choose Latency vs. Consistency.',
      },
    ],
    awsEquivalent: 'Amazon RDS',
    defaultCost: { service: 'RDS', instanceType: 'db.t3.medium', monthlyCost: 65, unit: '/month' },
  },

  'sql-database': {
    type: 'sql-database',
    name: 'SQL Database',
    icon: '📊',
    color: '#0EA5E9',
    gradient: ['#0EA5E9', '#0284C7'],
    category: 'storage',
    purpose:
      'Relational database management system optimized for structured data with ACID compliance. Supports complex queries, joins, transactions, and enforces data integrity through schemas and constraints.',
    advantages: [
      'Strong data integrity with schemas and constraints',
      'Complex queries with JOINs, subqueries, aggregations',
      'ACID transactions for financial and critical data',
      'Mature ecosystem — decades of optimization and tooling',
    ],
    disadvantages: [
      'Rigid schema requires migration planning',
      'Horizontal scaling (sharding) is complex',
      'Write-heavy workloads can bottleneck',
      'Object-relational impedance mismatch',
    ],
    scalingMethods: [
      'Read replicas (async replication)',
      'Partitioning and table inheritance',
      'Connection pooling with PgBouncer',
      'Citus/Vitess for distributed SQL',
    ],
    useCases: [
      'E-commerce order management systems',
      'Banking and financial transaction processing',
      'ERP and CRM systems',
      'Analytics and reporting databases',
      'Multi-tenant SaaS data stores',
    ],
    interviewQuestions: [
      {
        question: 'How do you optimize a slow SQL query?',
        answer:
          'Start with EXPLAIN/EXPLAIN ANALYZE to understand the query plan. Add appropriate indexes (B-tree for equality/range, GIN for full-text/JSON, partial indexes for filtered queries). Avoid SELECT * — fetch only needed columns. Optimize JOINs by ensuring join columns are indexed. Use query rewriting (subquery → JOIN, correlated → lateral). Consider materialized views for expensive aggregations. Check for N+1 query patterns. Use connection pooling and prepared statements.',
      },
      {
        question: 'What are database indexes and how do they work?',
        answer:
          'Indexes are data structures (typically B-trees) that allow O(log n) lookups instead of O(n) full table scans. A B-tree index sorts data on the indexed column, enabling efficient equality, range, and prefix searches. Composite indexes support leftmost-prefix queries. Covering indexes include all query columns, eliminating table lookups. Trade-offs: indexes speed up reads but slow down writes (each INSERT/UPDATE must update the index). Over-indexing wastes storage and degrades write performance.',
      },
      {
        question: 'Explain database normalization and when to denormalize.',
        answer:
          'Normalization (1NF → 3NF → BCNF) eliminates data redundancy and update anomalies by decomposing tables so each fact is stored once. Denormalization intentionally adds redundancy to avoid expensive JOINs in read-heavy scenarios. Denormalize when: read performance is critical and data rarely changes, you need to pre-compute aggregations, or when using CQRS (normalized write model, denormalized read model). Common denormalization techniques include materialized views, computed columns, and embedding related data.',
      },
    ],
    awsEquivalent: 'Amazon RDS (PostgreSQL/MySQL)',
    defaultCost: { service: 'RDS PostgreSQL', instanceType: 'db.t3.medium', monthlyCost: 70, unit: '/month' },
  },

  'nosql-database': {
    type: 'nosql-database',
    name: 'NoSQL Database',
    icon: '📦',
    color: '#84CC16',
    gradient: ['#84CC16', '#65A30D'],
    category: 'storage',
    purpose:
      'Non-relational database optimized for specific access patterns. Supports document, key-value, wide-column, and graph models. Excels at horizontal scaling and handling semi-structured or unstructured data.',
    advantages: [
      'Flexible, schema-less data models',
      'Native horizontal scaling and auto-sharding',
      'High throughput for specific access patterns',
      'Handles semi-structured and hierarchical data natively',
    ],
    disadvantages: [
      'Limited JOIN and complex query support',
      'Eventual consistency can complicate application logic',
      'Data duplication for denormalized models',
      'Less mature tooling compared to SQL databases',
    ],
    scalingMethods: [
      'Auto-sharding across distributed nodes',
      'Multi-region replication for global access',
      'Consistent hashing for even data distribution',
      'Read/write capacity auto-scaling (DynamoDB)',
    ],
    useCases: [
      'User profiles and session storage (document)',
      'Real-time leaderboards and counters (key-value)',
      'IoT time-series data (wide-column)',
      'Social graphs and recommendations (graph)',
      'Content management with flexible schemas',
    ],
    interviewQuestions: [
      {
        question: 'Compare MongoDB, Cassandra, and DynamoDB.',
        answer:
          'MongoDB is a document store — flexible JSON-like documents, rich queries, good for general-purpose use. Strong consistency with replica sets. Cassandra is a wide-column store — designed for massive write throughput across many nodes, tunable consistency, used for time-series and event logging (Netflix, Discord). DynamoDB is a managed key-value/document store — single-digit-ms latency at any scale, auto-scaling, pay-per-request pricing. Choose based on access pattern: MongoDB for complex queries, Cassandra for write-heavy, DynamoDB for serverless/managed.',
      },
      {
        question: 'How does eventual consistency work in distributed NoSQL databases?',
        answer:
          'In eventually consistent systems, replicas may temporarily diverge after a write but will converge to the same value given enough time without new updates. Reads from different replicas may return stale data. Techniques to manage this: read-your-writes consistency (route reads to the primary), quorum reads/writes (R + W > N ensures overlap), version vectors for conflict detection, and CRDTs for automatic conflict resolution. Applications must tolerate or compensate for temporary inconsistency.',
      },
      {
        question: 'When would you use a graph database over a document database?',
        answer:
          'Graph databases (Neo4j, Neptune) excel when relationships between entities are the primary query pattern — social networks (friends-of-friends), recommendation engines (users who bought X also bought Y), fraud detection (circular transaction patterns), and knowledge graphs. They use index-free adjacency for O(1) relationship traversal. Document databases are better for entity-centric queries where you load a single document with its nested data. If you find yourself doing many self-joins or recursive CTEs in SQL, consider a graph database.',
      },
    ],
    awsEquivalent: 'Amazon DynamoDB',
    defaultCost: { service: 'DynamoDB', monthlyCost: 40, unit: '/month' },
  },

  'redis-cache': {
    type: 'redis-cache',
    name: 'Redis Cache',
    icon: '⚡',
    color: '#DC2626',
    gradient: ['#DC2626', '#B91C1C'],
    category: 'storage',
    purpose:
      'In-memory key-value data store used as cache, session store, message broker, and real-time data structure server. Provides sub-millisecond latency for frequently accessed data.',
    advantages: [
      'Sub-millisecond read/write latency',
      'Rich data structures (strings, hashes, lists, sets, sorted sets)',
      'Built-in pub/sub for real-time messaging',
      'Lua scripting for atomic operations',
    ],
    disadvantages: [
      'Data limited by available RAM (expensive at scale)',
      'Persistence options (RDB/AOF) have trade-offs',
      'Cache invalidation is notoriously difficult',
      'Single-threaded core (though IO threads added in v6+)',
    ],
    scalingMethods: [
      'Redis Cluster for automatic sharding across nodes',
      'Read replicas for read-heavy workloads',
      'Redis Sentinel for high availability',
      'Tiered caching (L1 in-process + L2 Redis)',
    ],
    useCases: [
      'Database query result caching',
      'User session storage across servers',
      'Rate limiting counters',
      'Real-time leaderboards (sorted sets)',
      'Distributed locking',
    ],
    interviewQuestions: [
      {
        question: 'What cache invalidation strategies exist and when do you use each?',
        answer:
          'Cache-Aside (Lazy Loading): App checks cache first; on miss, fetches from DB and populates cache. Simple but allows stale reads. Write-Through: Every write updates both cache and DB synchronously — always consistent but higher write latency. Write-Behind (Write-Back): Writes go to cache first, asynchronously flushed to DB — fast writes but risk of data loss. TTL-based: Set expiry times for automatic invalidation — simple but may serve stale data until TTL expires. Event-driven: DB change events (CDC) trigger cache invalidation — most accurate but complex to implement.',
      },
      {
        question: 'How do you handle cache stampede (thundering herd)?',
        answer:
          'Cache stampede occurs when many requests hit an expired key simultaneously, all querying the DB. Solutions: (1) Locking — only one request fetches from DB while others wait for the cache to be repopulated. (2) Probabilistic early expiration — randomly refresh before TTL expires. (3) Background refresh — a separate process repopulates cache before expiry. (4) Request coalescing (singleflight) — deduplicate concurrent requests for the same key. (5) Never-expire + async refresh — cache never expires but is refreshed in the background.',
      },
      {
        question: 'How would you design a rate limiter using Redis?',
        answer:
          'Token Bucket: Use a Redis hash with tokens and timestamp. On each request, calculate tokens to add based on elapsed time, then decrement. Sliding Window: Use a sorted set where each request adds a timestamp score. Count elements in the window (now - window_size, now) and reject if over limit. ZREMRANGEBYSCORE cleans old entries. Fixed Window Counter: Use INCR with EXPIRE on a key like rate:user123:minute:202401011200. Sliding Window Counter: Combine current and previous window counts weighted by time overlap. Lua scripts ensure atomicity.',
      },
    ],
    awsEquivalent: 'Amazon ElastiCache (Redis)',
    defaultCost: { service: 'ElastiCache', instanceType: 'cache.t3.medium', monthlyCost: 55, unit: '/month' },
  },

  'message-queue': {
    type: 'message-queue',
    name: 'Message Queue',
    icon: '📨',
    color: '#A855F7',
    gradient: ['#A855F7', '#9333EA'],
    category: 'messaging',
    purpose:
      'Asynchronous communication backbone between services. Decouples producers from consumers, enables event-driven architectures, handles traffic spikes through buffering, and ensures reliable message delivery.',
    advantages: [
      'Decouples services for independent scaling',
      'Buffers traffic spikes — smooths load on consumers',
      'Guaranteed delivery with acknowledgment and retry',
      'Enables event-driven and reactive architectures',
    ],
    disadvantages: [
      'Added complexity and operational overhead',
      'Message ordering guarantees vary by system',
      'Debugging asynchronous flows is harder',
      'Potential message duplication requires idempotent consumers',
    ],
    scalingMethods: [
      'Partition/shard topics across broker nodes',
      'Consumer groups for parallel processing',
      'Auto-scaling consumers based on queue depth',
      'Dead-letter queues for failed message handling',
    ],
    useCases: [
      'Order processing pipelines',
      'Email/SMS notification dispatch',
      'Event sourcing and CQRS patterns',
      'ETL and data pipeline orchestration',
      'Webhook delivery systems',
    ],
    interviewQuestions: [
      {
        question: 'Compare RabbitMQ, Kafka, and SQS.',
        answer:
          'RabbitMQ is a traditional message broker — supports complex routing (exchanges, bindings), priority queues, and multiple protocols (AMQP, MQTT). Best for task queues and RPC. Kafka is a distributed event streaming platform — immutable log, high throughput (millions/sec), consumer groups, and message replay. Best for event sourcing, stream processing, and data pipelines. SQS is a fully managed queue — zero ops, auto-scaling, at-least-once or exactly-once delivery. Best for serverless and simple decoupling. Choose Kafka for streaming, RabbitMQ for complex routing, SQS for managed simplicity.',
      },
      {
        question: 'How do you ensure exactly-once message processing?',
        answer:
          'True exactly-once delivery is nearly impossible in distributed systems. Instead, implement exactly-once semantics through idempotent consumers. Strategies: (1) Use unique message IDs and track processed IDs in a deduplication store. (2) Use database transactions — process message and update offset/checkpoint in the same transaction. (3) Kafka\'s exactly-once semantics (EOS) uses transactional producers and consumer offset commits. (4) Design operations to be naturally idempotent (e.g., SET over INCREMENT). (5) Use the Outbox pattern with CDC for reliable event publishing.',
      },
      {
        question: 'What is the Outbox pattern and why is it important?',
        answer:
          'The Outbox pattern solves the dual-write problem: when a service needs to update a database AND publish an event, either operation could fail independently, leaving the system inconsistent. Solution: write both the data change and the event to the database in the same transaction (to an "outbox" table). A separate process (CDC via Debezium, or a poller) reads the outbox and publishes events to the message queue. This guarantees that if the data is committed, the event will eventually be published. Critical for saga orchestration and event-driven architectures.',
      },
    ],
    awsEquivalent: 'Amazon SQS / SNS / MSK',
    defaultCost: { service: 'SQS', monthlyCost: 20, unit: '/month' },
  },

  cdn: {
    type: 'cdn',
    name: 'CDN',
    icon: '🌍',
    color: '#14B8A6',
    gradient: ['#14B8A6', '#0D9488'],
    category: 'infrastructure',
    purpose:
      'Content Delivery Network that caches and serves static assets (images, JS, CSS, videos) from edge servers geographically close to users. Reduces latency, offloads origin servers, and provides DDoS protection.',
    advantages: [
      'Dramatically reduces latency for global users',
      'Offloads traffic from origin servers',
      'Built-in DDoS protection and WAF capabilities',
      'Automatic SSL/TLS termination at the edge',
    ],
    disadvantages: [
      'Cache invalidation delays for dynamic content',
      'Debugging cached vs. uncached responses is tricky',
      'Cost increases with bandwidth at high traffic',
      'Limited control over edge server behavior',
    ],
    scalingMethods: [
      'Edge computing for dynamic content at the CDN',
      'Multi-CDN strategy for redundancy',
      'Tiered caching (edge → regional → origin)',
      'Prefetching and predictive caching',
    ],
    useCases: [
      'Static website and SPA hosting',
      'Video streaming content delivery',
      'Software update and download distribution',
      'E-commerce product image serving',
      'API response caching at the edge',
    ],
    interviewQuestions: [
      {
        question: 'How does a CDN decide which content to cache?',
        answer:
          'CDNs cache based on HTTP cache headers sent by the origin: Cache-Control (max-age, s-maxage, public/private), Expires, ETag, and Last-Modified. Content is cached on first request (pull model) or pre-pushed to edges (push model). CDN configuration can override headers with custom caching rules based on URL patterns, file extensions, or query strings. Dynamic content can be cached briefly (micro-caching) or cached per-variant using Vary headers. Cache keys can be customized to include/exclude query parameters, cookies, or headers.',
      },
      {
        question: 'How would you implement a multi-CDN strategy?',
        answer:
          'Use DNS-based routing (e.g., NS1, Cloudflare Load Balancer) to distribute traffic across multiple CDN providers based on performance, availability, and cost. Real User Monitoring (RUM) data drives routing decisions — send users to the CDN with lowest latency in their region. Implement health checks to detect CDN outages and failover automatically. Benefits: no single CDN vendor lock-in, higher availability, competitive pricing leverage. Challenges: consistent cache purging across CDNs, unified logging, and SSL certificate management.',
      },
      {
        question: 'What is edge computing and how does it extend CDN capabilities?',
        answer:
          'Edge computing runs application logic at CDN edge servers, close to users. Examples: Cloudflare Workers, AWS Lambda@Edge, Vercel Edge Functions. Use cases include A/B testing (route users at the edge), authentication token validation, image resizing on-the-fly, personalized content assembly, and API response enrichment. Benefits are reduced origin load and lower latency for dynamic content. Limitations include restricted runtime environments, cold start latency, and limited compute resources per request.',
      },
    ],
    awsEquivalent: 'Amazon CloudFront',
    defaultCost: { service: 'CloudFront', monthlyCost: 30, unit: '/month' },
  },

  'object-storage': {
    type: 'object-storage',
    name: 'Object Storage',
    icon: '💾',
    color: '#F43F5E',
    gradient: ['#F43F5E', '#E11D48'],
    category: 'storage',
    purpose:
      'Scalable, durable blob storage for unstructured data like images, videos, backups, and static files. Provides virtually unlimited capacity with high durability (99.999999999% — 11 nines).',
    advantages: [
      'Virtually unlimited storage capacity',
      'Extremely high durability (11 nines)',
      'Cost-effective for large data volumes',
      'Built-in versioning and lifecycle policies',
    ],
    disadvantages: [
      'Higher latency than block storage or local disk',
      'Not suitable for frequently modified data',
      'Eventual consistency for some operations',
      'Egress costs can be significant',
    ],
    scalingMethods: [
      'Automatic — no capacity planning needed',
      'Lifecycle policies to tier data (hot → warm → cold)',
      'Cross-region replication for disaster recovery',
      'Transfer acceleration for fast uploads',
    ],
    useCases: [
      'User-uploaded media (photos, videos)',
      'Static website hosting',
      'Database backups and archives',
      'Data lake for analytics',
      'Machine learning training data storage',
    ],
    interviewQuestions: [
      {
        question: 'How would you design a scalable image upload and serving system?',
        answer:
          'Upload flow: client requests a pre-signed URL from the backend, uploads directly to S3 (bypasses your servers). Trigger a Lambda/worker on upload to generate thumbnails and multiple resolutions. Store metadata (URL, dimensions, user) in the database. Serving: serve images through a CDN with cache headers. Use image transformation services (Cloudflare Images, imgproxy) for on-the-fly resizing. Implement progressive loading (blurhash placeholder → thumbnail → full). For very large files, use multipart upload with resumability.',
      },
      {
        question: 'What are S3 storage classes and when do you use each?',
        answer:
          'S3 Standard: frequently accessed data, highest cost. S3 Intelligent-Tiering: auto-moves objects between tiers based on access patterns. S3 Standard-IA: infrequently accessed, lower cost but retrieval fee. S3 One Zone-IA: same as IA but single AZ (cheaper, less durable). S3 Glacier Instant: archive with millisecond retrieval. S3 Glacier Flexible: archive with minutes-to-hours retrieval. S3 Glacier Deep Archive: cheapest, 12-48 hour retrieval. Use lifecycle policies to automatically transition objects between classes based on age.',
      },
      {
        question: 'How do you secure access to objects in cloud storage?',
        answer:
          'Use IAM policies for service-to-service access. Pre-signed URLs for temporary, time-limited access to specific objects. Bucket policies for cross-account access and IP restrictions. Enable server-side encryption (SSE-S3, SSE-KMS, or SSE-C). Block public access by default. Use VPC endpoints to keep traffic within the cloud network. Enable access logging and CloudTrail for audit. Implement CORS policies for browser-based uploads. Use object lock for WORM compliance.',
      },
    ],
    awsEquivalent: 'Amazon S3',
    defaultCost: { service: 'S3', monthlyCost: 23, unit: '/month' },
  },

  monitoring: {
    type: 'monitoring',
    name: 'Monitoring',
    icon: '📈',
    color: '#22C55E',
    gradient: ['#22C55E', '#16A34A'],
    category: 'infrastructure',
    purpose:
      'Observability platform collecting metrics, logs, and traces from all services. Provides dashboards, alerting, anomaly detection, and performance profiling for system health and debugging.',
    advantages: [
      'Real-time visibility into system health',
      'Proactive alerting prevents outages',
      'Distributed tracing identifies latency bottlenecks',
      'Historical data enables capacity planning',
    ],
    disadvantages: [
      'High data volume generates significant storage costs',
      'Alert fatigue from misconfigured thresholds',
      'Instrumentation adds code complexity',
      'Monitoring infrastructure itself needs monitoring',
    ],
    scalingMethods: [
      'Time-series database with downsampling (Prometheus + Thanos)',
      'Log aggregation with retention policies (ELK, Loki)',
      'Sampling strategies for high-volume traces',
      'Edge-based metric collection and pre-aggregation',
    ],
    useCases: [
      'Infrastructure monitoring (CPU, memory, disk)',
      'Application performance monitoring (APM)',
      'Business metric dashboards',
      'SLA/SLO tracking and error budgets',
      'Security incident detection',
    ],
    interviewQuestions: [
      {
        question: 'What are the three pillars of observability?',
        answer:
          'Metrics: Numeric time-series data (CPU %, request rate, error rate, latency percentiles). Collected by Prometheus, Datadog, CloudWatch. Best for dashboards and alerting. Logs: Timestamped text records of discrete events. Collected by ELK, Loki, CloudWatch Logs. Best for debugging specific issues. Traces: End-to-end request flows across services with timing. Collected by Jaeger, Zipkin, X-Ray. Best for identifying latency bottlenecks in microservices. Together they provide complete observability — metrics tell you something is wrong, logs tell you what happened, traces tell you where it happened.',
      },
      {
        question: 'How would you define and monitor SLOs for a service?',
        answer:
          'Define SLIs (Service Level Indicators): measurable metrics like latency p99, error rate, availability. Set SLOs (Objectives): targets like "99.9% of requests complete in < 200ms" or "99.95% availability per month." Calculate error budgets: 100% - SLO = allowed downtime. Monitor burn rate: how fast you\'re consuming the error budget. Alert on high burn rates (e.g., consuming 1 hour of monthly budget in 5 minutes). Use multi-window alerting to reduce false positives. SLOs should be customer-facing and drive engineering priorities.',
      },
      {
        question: 'How do you implement distributed tracing in a microservice architecture?',
        answer:
          'Use OpenTelemetry as the standard instrumentation layer. Each request gets a trace ID propagated via HTTP headers (W3C Trace Context). Each service creates spans with timing, tags, and parent references. Spans are exported to a backend (Jaeger, Zipkin, Datadog) asynchronously. Auto-instrument HTTP clients, databases, and message queues. Use sampling (head-based or tail-based) to control data volume. Tail-based sampling captures all traces with errors or high latency. Correlate traces with logs and metrics via trace ID.',
      },
    ],
    awsEquivalent: 'Amazon CloudWatch',
    defaultCost: { service: 'CloudWatch', monthlyCost: 30, unit: '/month' },
  },

  'search-engine': {
    type: 'search-engine',
    name: 'Search Engine',
    icon: '🔍',
    color: '#FBBF24',
    gradient: ['#FBBF24', '#F59E0B'],
    category: 'infrastructure',
    purpose:
      'Full-text search and analytics engine based on inverted indexes. Enables fast, relevant search across large text corpora with features like fuzzy matching, faceting, highlighting, and autocomplete.',
    advantages: [
      'Sub-second full-text search across millions of documents',
      'Fuzzy matching, stemming, and relevance scoring',
      'Powerful aggregations for analytics dashboards',
      'Autocomplete and typeahead suggestions',
    ],
    disadvantages: [
      'Memory-intensive (requires substantial RAM)',
      'Index updates are not instant (near-real-time)',
      'Complex cluster management and tuning',
      'Not a primary data store — needs sync from source of truth',
    ],
    scalingMethods: [
      'Sharding indexes across cluster nodes',
      'Replicas for read throughput and fault tolerance',
      'Index lifecycle management (hot-warm-cold tiers)',
      'Separate indexing and query workloads',
    ],
    useCases: [
      'E-commerce product search and filtering',
      'Log analysis and SIEM (ELK stack)',
      'Autocomplete and suggestion engines',
      'Geospatial search (nearby locations)',
      'Content discovery and recommendation',
    ],
    interviewQuestions: [
      {
        question: 'How does an inverted index work?',
        answer:
          'An inverted index maps terms (words) to the documents that contain them. During indexing, text is tokenized, normalized (lowercased, stemmed), and each token maps to a posting list (document IDs + positions). Searching finds matching posting lists and intersects them. Term frequency (TF) and inverse document frequency (IDF) determine relevance scores. BM25 is the modern ranking algorithm combining TF-IDF with document length normalization. This structure enables O(1) term lookup and efficient boolean/phrase queries.',
      },
      {
        question: 'How would you keep Elasticsearch in sync with your primary database?',
        answer:
          'Change Data Capture (CDC): Use Debezium to stream database changes to Kafka, then a consumer updates Elasticsearch. This captures all changes (including direct DB updates) with low latency. Dual-Write: Application writes to both DB and ES — simple but risks inconsistency if one write fails. Event-Driven: Domain events published to a message queue trigger ES updates — works well with event sourcing. Periodic Full Reindex: Scheduled job rebuilds the index from the database — simple but slow and resource-intensive. CDC is the gold standard for production systems.',
      },
      {
        question: 'How would you implement autocomplete/typeahead search?',
        answer:
          'Use Elasticsearch\'s completion suggester with FST (Finite State Transducer) data structure for extremely fast prefix matching. For more flexibility, use edge n-gram tokenizer that indexes all prefixes of each word. Combine with fuzzy matching for typo tolerance. Weight suggestions by popularity, recency, or user personalization. Implement client-side debouncing (200-300ms) to reduce request volume. Cache popular prefixes in Redis. Consider a separate, smaller "suggestions index" optimized for speed. Show results in < 100ms for good UX.',
      },
    ],
    awsEquivalent: 'Amazon OpenSearch',
    defaultCost: { service: 'OpenSearch', instanceType: 't3.medium.search', monthlyCost: 75, unit: '/month' },
  },
};

export const componentCategories: { id: string; label: string; types: ComponentType[] }[] = [
  { id: 'frontend', label: 'Frontend', types: ['client', 'mobile-app', 'web-app'] },
  { id: 'networking', label: 'Networking', types: ['api-gateway', 'load-balancer'] },
  { id: 'compute', label: 'Compute', types: ['microservice', 'auth-service'] },
  { id: 'storage', label: 'Data Storage', types: ['database', 'sql-database', 'nosql-database', 'redis-cache', 'object-storage'] },
  { id: 'messaging', label: 'Messaging', types: ['message-queue'] },
  { id: 'infrastructure', label: 'Infrastructure', types: ['cdn', 'monitoring', 'search-engine'] },
];
