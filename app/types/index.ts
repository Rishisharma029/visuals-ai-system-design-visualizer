import { Node, Edge } from 'reactflow';

/* ── Component Types ── */
export type ComponentType =
  | 'client'
  | 'mobile-app'
  | 'web-app'
  | 'api-gateway'
  | 'load-balancer'
  | 'microservice'
  | 'auth-service'
  | 'database'
  | 'sql-database'
  | 'nosql-database'
  | 'redis-cache'
  | 'message-queue'
  | 'cdn'
  | 'object-storage'
  | 'monitoring'
  | 'search-engine';

export type ComponentCategory =
  | 'frontend'
  | 'networking'
  | 'compute'
  | 'storage'
  | 'messaging'
  | 'infrastructure';

/* ── React Flow Node / Edge ── */
export interface ArchNodeData {
  label: string;
  componentType: ComponentType;
  description?: string;
  icon?: string;
  failed?: boolean;
  degraded?: boolean;
  active?: boolean;
  cost?: NodeCost;
}

export type ArchNode = Node<ArchNodeData>;

export type ArchEdge = Edge & {
  animated?: boolean;
  data?: {
    label?: string;
    protocol?: string;
    packetActive?: boolean;
  };
};

/* ── Component Knowledge Base ── */
export interface ComponentInfo {
  type: ComponentType;
  name: string;
  icon: string;
  color: string;
  gradient: [string, string];
  category: ComponentCategory;
  purpose: string;
  advantages: string[];
  disadvantages: string[];
  scalingMethods: string[];
  useCases: string[];
  interviewQuestions: { question: string; answer: string }[];
  awsEquivalent?: string;
  defaultCost: NodeCost;
}

export interface NodeCost {
  service: string;
  instanceType?: string;
  monthlyCost: number;
  unit: string;
}

/* ── Architecture Template ── */
export interface ArchitectureTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  nodes: ArchNode[];
  edges: ArchEdge[];
  explanation: string;
}

/* ── Analysis ── */
export interface AnalysisResult {
  issues: AnalysisIssue[];
  score: ScalabilityScore;
  suggestions: string[];
}

export interface AnalysisIssue {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  affectedNodes: string[];
  recommendation: string;
}

export interface ScalabilityScore {
  overall: number;
  faultTolerance: number;
  availability: number;
  redundancy: number;
  scalability: number;
  performance: number;
  security: number;
}

/* ── Failure Simulation ── */
export interface FailureScenario {
  nodeId: string;
  nodeType: ComponentType;
  impacts: FailureImpact[];
}

export interface FailureImpact {
  metric: string;
  before: string;
  after: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
}

/* ── Cost Estimation ── */
export interface CostEstimate {
  components: ComponentCostItem[];
  totalMonthly: number;
  totalYearly: number;
}

export interface ComponentCostItem {
  nodeId: string;
  nodeName: string;
  service: string;
  instanceType: string;
  monthlyCost: number;
}

/* ── Interview Mode ── */
export interface InterviewChallenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number;
  hints: string[];
  referenceArchitectureId: string;
  evaluationCriteria: string[];
}

/* ── Comparison ── */
export interface ComparisonResult {
  matchScore: number;
  missingComponents: { type: ComponentType; name: string; reason: string }[];
  extraComponents: { type: ComponentType; name: string; assessment: string }[];
  commonComponents: { type: ComponentType; name: string }[];
  missingConnections: string[];
  feedback: string;
}

/* ── AI Chat ── */
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

/* ── Public Library ── */
export interface LibraryArchitecture {
  id: string;
  name: string;
  author: string;
  description: string;
  tags: string[];
  likes: number;
  forks: number;
  createdAt: string;
  template: ArchitectureTemplate;
}

/* ── Simulation ── */
export interface SimulationState {
  isRunning: boolean;
  speed: 'slow' | 'normal' | 'fast';
  currentPath: string[];
  activePackets: SimulationPacket[];
  requestLabel: string;
}

export interface SimulationPacket {
  id: string;
  fromNode: string;
  toNode: string;
  progress: number;
  color: string;
  label: string;
}

/* ── Diagram (persistence) ── */
export interface Diagram {
  id: string;
  name: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
  createdAt: string;
  updatedAt: string;
}
