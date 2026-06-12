'use client';

import React, { useState } from 'react';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { ComponentType } from '@/app/types';
import { Search, GripVertical, ChevronDown, ChevronRight } from 'lucide-react';

interface PaletteItem {
  name: string;
  type: ComponentType;
  icon: string;
  awsEquivalent: string;
  purpose: string;
  gradient: [string, string];
}

interface PaletteCategory {
  id: string;
  label: string;
  items: PaletteItem[];
}

const paletteCategories: PaletteCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend Clients',
    items: [
      { name: 'Browser Client', type: 'client', icon: '🖥️', awsEquivalent: 'S3 + CloudFront', purpose: 'Standard web browser access client', gradient: ['#3B82F6', '#1D4ED8'] },
      { name: 'Mobile App', type: 'mobile-app', icon: '📱', awsEquivalent: 'Amplify Mobile', purpose: 'Native iOS/Android application client', gradient: ['#8B5CF6', '#6D28D9'] },
      { name: 'Admin Panel', type: 'web-app', icon: '🌐', awsEquivalent: 'Amplify Hosting', purpose: 'Administrative dashboard interface', gradient: ['#06B6D4', '#0891B2'] },
      { name: 'PWA Client', type: 'client', icon: '📲', awsEquivalent: 'S3 + CloudFront', purpose: 'Progressive Web App with offline caching', gradient: ['#10B981', '#059669'] },
    ],
  },
  {
    id: 'networking',
    label: 'Networking & Routing',
    items: [
      { name: 'API Gateway', type: 'api-gateway', icon: '🚪', awsEquivalent: 'API Gateway', purpose: 'API routing, auth, and rate limiting gate', gradient: ['#F59E0B', '#D97706'] },
      { name: 'Load Balancer', type: 'load-balancer', icon: '⚖️', awsEquivalent: 'ALB / NLB', purpose: 'Distributes traffic across compute nodes', gradient: ['#10B981', '#059669'] },
      { name: 'CDN Edge', type: 'cdn', icon: '🌍', awsEquivalent: 'CloudFront CDN', purpose: 'Global low-latency content caching network', gradient: ['#14B8A6', '#0D9488'] },
      { name: 'Reverse Proxy', type: 'load-balancer', icon: '🔄', awsEquivalent: 'Nginx / ALB', purpose: 'SSL termination and header processing proxy', gradient: ['#6366F1', '#4F46E5'] },
    ],
  },
  {
    id: 'compute',
    label: 'Compute Services',
    items: [
      { name: 'Microservice', type: 'microservice', icon: '⚙️', awsEquivalent: 'ECS Fargate', purpose: 'Independently scaled server domain container', gradient: ['#6366F1', '#4F46E5'] },
      { name: 'Auth Service', type: 'auth-service', icon: '🔐', awsEquivalent: 'Cognito / IAM', purpose: 'Manages user registration, tokens, and MFA', gradient: ['#EF4444', '#DC2626'] },
      { name: 'Payment Service', type: 'microservice', icon: '💳', awsEquivalent: 'ECS / Stripe Integration', purpose: 'Handles secure checkouts and billing requests', gradient: ['#10B981', '#059669'] },
      { name: 'Chat Service', type: 'microservice', icon: '💬', awsEquivalent: 'ECS WebSockets', purpose: 'Handles real-time message routing and sessions', gradient: ['#06B6D4', '#0891B2'] },
      { name: 'Notification Service', type: 'microservice', icon: '🔔', awsEquivalent: 'SNS / Pinpoint', purpose: 'Dispatches push notifications, SMS, and emails', gradient: ['#F59E0B', '#D97706'] },
      { name: 'Recommendation Engine', type: 'microservice', icon: '🧠', awsEquivalent: 'SageMaker', purpose: 'Computes suggestions and personalize feeds', gradient: ['#EC4899', '#DB2777'] },
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Caches',
    items: [
      { name: 'PostgreSQL DB', type: 'sql-database', icon: '📊', awsEquivalent: 'RDS PostgreSQL', purpose: 'ACID transactional relational database', gradient: ['#3B82F6', '#1D4ED8'] },
      { name: 'MySQL DB', type: 'sql-database', icon: '🐬', awsEquivalent: 'RDS MySQL', purpose: 'ACID relational database engine', gradient: ['#0EA5E9', '#0284C7'] },
      { name: 'MongoDB', type: 'nosql-database', icon: '🍃', awsEquivalent: 'DocumentDB', purpose: 'Flexible schema document storage', gradient: ['#10B981', '#059669'] },
      { name: 'Redis Cache', type: 'redis-cache', icon: '⚡', awsEquivalent: 'ElastiCache Redis', purpose: 'Ultra-fast in-memory key-value data cache', gradient: ['#DC2626', '#B91C1C'] },
      { name: 'Cassandra DB', type: 'nosql-database', icon: '👁️', awsEquivalent: 'Keyspaces', purpose: 'Highly scalable wide-column document database', gradient: ['#06B6D4', '#0891B2'] },
      { name: 'Elasticsearch', type: 'search-engine', icon: '🔍', awsEquivalent: 'OpenSearch', purpose: 'Full-text query and analytical search index', gradient: ['#FBBF24', '#F59E0B'] },
    ],
  },
  {
    id: 'messaging',
    label: 'Messaging & Queues',
    items: [
      { name: 'Apache Kafka', type: 'message-queue', icon: '🚀', awsEquivalent: 'Managed Kafka (MSK)', purpose: 'Distributed high-throughput event logging stream', gradient: ['#A855F7', '#9333EA'] },
      { name: 'RabbitMQ', type: 'message-queue', icon: '🐰', awsEquivalent: 'Amazon MQ', purpose: 'Advanced AMQP task queue and exchange broker', gradient: ['#F59E0B', '#D97706'] },
      { name: 'AWS SQS', type: 'message-queue', icon: '📦', awsEquivalent: 'Amazon SQS', purpose: 'Fully managed queue for async decoupling', gradient: ['#EC4899', '#DB2777'] },
      { name: 'Pub/Sub Broker', type: 'message-queue', icon: '📢', awsEquivalent: 'SNS Topic', purpose: 'Fan-out messaging for microservice events', gradient: ['#3B82F6', '#1D4ED8'] },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud Infrastructure',
    items: [
      { name: 'AWS Lambda', type: 'microservice', icon: 'λ', awsEquivalent: 'Lambda Function', purpose: 'Serverless event-driven execution function', gradient: ['#F59E0B', '#D97706'] },
      { name: 'EC2 Instance', type: 'microservice', icon: '🖥️', awsEquivalent: 'EC2 Instance', purpose: 'Standard virtual machine compute node', gradient: ['#64748B', '#334155'] },
      { name: 'S3 Storage', type: 'object-storage', icon: '🪣', awsEquivalent: 'Amazon S3', purpose: 'Infinite static asset and backup blob bucket', gradient: ['#EF4444', '#DC2626'] },
      { name: 'Kubernetes Cluster', type: 'microservice', icon: '☸️', awsEquivalent: 'EKS Cluster', purpose: 'Container management and orchestration system', gradient: ['#3B82F6', '#1D4ED8'] },
    ],
  },
  {
    id: 'monitoring',
    label: 'Monitoring & Observability',
    items: [
      { name: 'Prometheus', type: 'monitoring', icon: '🔥', awsEquivalent: 'Managed Prometheus', purpose: 'Time-series monitoring metrics scraper', gradient: ['#E11D48', '#BE123C'] },
      { name: 'Grafana', type: 'monitoring', icon: '📊', awsEquivalent: 'Managed Grafana', purpose: 'Obsesrvability dashboards and alerting panel', gradient: ['#F59E0B', '#D97706'] },
      { name: 'Jaeger Tracing', type: 'monitoring', icon: '🕸️', awsEquivalent: 'AWS X-Ray', purpose: 'End-to-end distributed transaction tracer', gradient: ['#10B981', '#059669'] },
    ],
  },
  {
    id: 'storage',
    label: 'Storage & Search',
    items: [
      { name: 'Object Storage', type: 'object-storage', icon: '💾', awsEquivalent: 'Amazon S3', purpose: 'General unstructured blob storage', gradient: ['#F43F5E', '#E11D48'] },
      { name: 'Search Engine', type: 'search-engine', icon: '🔍', awsEquivalent: 'OpenSearch Service', purpose: 'Inverted-index text search and analytics', gradient: ['#FBBF24', '#F59E0B'] },
    ],
  },
];

export const Sidebar = () => {
  const { nodes } = useCanvasStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedCategories, setCollapsedCategories] = useState<{ [key: string]: boolean }>({});

  const onDragStart = (event: React.DragEvent, item: PaletteItem) => {
    event.dataTransfer.setData('application/reactflow', item.type);
    event.dataTransfer.setData('application/reactflow-label', item.name);
    event.dataTransfer.effectAllowed = 'move';
  };

  const toggleCategory = (id: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Filter categories and items based on search query
  const filteredCategories = paletteCategories
    .map((category) => {
      const filteredItems = category.items.filter((item) => {
        const query = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(query) ||
          item.awsEquivalent.toLowerCase().includes(query) ||
          item.purpose.toLowerCase().includes(query)
        );
      });
      return {
        ...category,
        items: filteredItems,
      };
    })
    .filter((cat) => cat.items.length > 0);

  return (
    <aside className="w-64 xl:w-72 border-r border-white/[0.06] bg-[#07090f] flex flex-col shrink-0 overflow-hidden select-none">
      {/* Search Header */}
      <div className="p-4 border-b border-white/[0.04] space-y-3">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          Component Palette
        </p>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-600 pointer-events-none" />
          <input
            type="text"
            placeholder="Search 30+ components..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-white/[0.03] border border-white/[0.06] rounded-lg text-[12px] text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/40 focus:bg-white/[0.05] transition-all"
          />
        </div>
      </div>

      {/* Accordion List */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2.5 scrollbar-thin">
        {filteredCategories.length === 0 ? (
          <p className="text-center text-xs text-slate-600 py-8">No matching components found</p>
        ) : (
          filteredCategories.map((category) => {
            const isCollapsed = !!collapsedCategories[category.id];
            return (
              <div key={category.id} className="border border-white/[0.03] bg-white/[0.01] rounded-xl overflow-hidden">
                {/* Accordion Toggle Header */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full px-3 py-2 flex items-center justify-between hover:bg-white/[0.02] transition cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {category.label}
                    </span>
                    <span className="px-1.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-[8px] text-slate-500 font-semibold">
                      {category.items.length}
                    </span>
                  </div>
                  {isCollapsed ? (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                  )}
                </button>

                {/* Items Grid/List */}
                {!isCollapsed && (
                  <div className="p-1.5 pt-0 divide-y divide-white/[0.03] space-y-1">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        draggable
                        onDragStart={(e) => onDragStart(e, item)}
                        className="
                          group flex items-center gap-2.5 p-2 rounded-lg 
                          hover:bg-white/[0.03] border border-transparent hover:border-white/[0.06]
                          transition-all duration-150 cursor-grab active:cursor-grabbing
                          active:scale-[0.98] active:opacity-75
                        "
                        title={`${item.name}: ${item.purpose}`}
                      >
                        {/* Grip */}
                        <GripVertical className="h-3.5 w-3.5 text-slate-700 group-hover:text-slate-500 transition-colors shrink-0" />

                        {/* Icon */}
                        <div
                          className="flex items-center justify-center w-7 h-7 rounded-md text-sm shrink-0 shadow-md select-none"
                          style={{
                            background: `linear-gradient(135deg, ${item.gradient[0]}, ${item.gradient[1]})`,
                          }}
                        >
                          {item.icon}
                        </div>

                        {/* Label & Details */}
                        <div className="flex-1 min-w-0">
                          <p className="text-[12px] font-semibold text-slate-300 group-hover:text-white transition-colors truncate leading-tight">
                            {item.name}
                          </p>
                          <p className="text-[9px] text-slate-500 truncate mt-0.5">
                            {item.awsEquivalent}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer statistics */}
      <div className="px-4 py-3 border-t border-white/[0.04] bg-black/25 flex items-center justify-between text-[10px] text-slate-500">
        <span>Drag components to canvas</span>
        <span className="font-semibold text-slate-400">Total: {nodes.length} nodes</span>
      </div>
    </aside>
  );
};

export default Sidebar;
