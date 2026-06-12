import { create } from 'zustand';
import { Connection, addEdge, NodeChange, EdgeChange, applyNodeChanges, applyEdgeChanges } from 'reactflow';
import { ArchNode, ArchEdge, ComponentType, ArchitectureTemplate } from '@/app/types';
import { componentDatabase } from '@/app/data/components';

interface CanvasState {
  nodes: ArchNode[];
  edges: ArchEdge[];
  selectedNodeId: string | null;
  history: { nodes: ArchNode[]; edges: ArchEdge[] }[];
  historyIndex: number;

  // Setters
  setNodes: (nodes: ArchNode[]) => void;
  setEdges: (edges: ArchEdge[]) => void;
  selectNode: (nodeId: string | null) => void;

  // React Flow Handlers
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  // Action methods
  addComponentNode: (type: ComponentType, x: number, y: number, customLabel?: string) => void;
  deleteNode: (nodeId: string) => void;
  duplicateNode: (nodeId: string) => void;
  updateNodeLabel: (nodeId: string, label: string) => void;
  loadTemplate: (template: ArchitectureTemplate) => void;
  clearCanvas: () => void;

  // History methods
  saveToHistory: () => void;
  undo: () => void;
  redo: () => void;
}

const MAX_HISTORY = 30;

export const useCanvasStore = create<CanvasState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  history: [],
  historyIndex: -1,

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  selectNode: (nodeId) => set({ selectedNodeId: nodeId }),

  onNodesChange: (changes) => {
    const updatedNodes = applyNodeChanges(changes, get().nodes) as ArchNode[];
    set({ nodes: updatedNodes });
  },

  onEdgesChange: (changes) => {
    const updatedEdges = applyEdgeChanges(changes, get().edges) as ArchEdge[];
    set({ edges: updatedEdges });
  },

  onConnect: (connection) => {
    const edge: ArchEdge = {
      ...connection,
      type: 'custom',
      id: `e-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      animated: true,
      data: {
        protocol: 'HTTP/HTTPS',
        label: '',
        packetActive: false,
      },
    } as ArchEdge;
    const newEdges = addEdge(edge, get().edges) as ArchEdge[];
    set({ edges: newEdges });
    get().saveToHistory();
  },

  addComponentNode: (type, x, y, customLabel) => {
    const comp = componentDatabase[type];
    const id = `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newNode: ArchNode = {
      id,
      type: 'customNode',
      position: { x, y },
      data: {
        label: customLabel || comp.name,
        componentType: type,
        description: comp.purpose,
        failed: false,
        degraded: false,
        active: false,
        cost: {
          service: comp.defaultCost.service,
          instanceType: comp.defaultCost.instanceType || 'Default',
          monthlyCost: comp.defaultCost.monthlyCost,
          unit: comp.defaultCost.unit,
        },
      },
    };

    set((state) => ({
      nodes: [...state.nodes, newNode],
    }));
    get().saveToHistory();
  },

  deleteNode: (nodeId) => {
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== nodeId),
      edges: state.edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
      selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
    }));
    get().saveToHistory();
  },

  duplicateNode: (nodeId) => {
    const node = get().nodes.find((n) => n.id === nodeId);
    if (!node) return;

    const id = `${node.data.componentType}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newNode: ArchNode = {
      ...node,
      id,
      position: {
        x: node.position.x + 40,
        y: node.position.y + 40,
      },
      selected: false,
      data: {
        ...node.data,
        label: `${node.data.label} (Copy)`,
        failed: false,
        degraded: false,
        active: false,
      },
    };

    set((state) => ({
      nodes: [...state.nodes, newNode],
    }));
    get().saveToHistory();
  },

  updateNodeLabel: (nodeId, label) => {
    set((state) => ({
      nodes: state.nodes.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, label } } : n
      ),
    }));
    get().saveToHistory();
  },

  loadTemplate: (template) => {
    // Map templates nodes to use type 'customNode' so they utilize our custom node designs
    const nodes = template.nodes.map((n) => ({
      ...n,
      type: 'customNode',
      data: {
        ...n.data,
        failed: false,
        degraded: false,
        active: false,
        cost: n.data.cost || {
          service: componentDatabase[n.data.componentType].defaultCost.service,
          instanceType: componentDatabase[n.data.componentType].defaultCost.instanceType || 'Default',
          monthlyCost: componentDatabase[n.data.componentType].defaultCost.monthlyCost,
          unit: componentDatabase[n.data.componentType].defaultCost.unit,
        },
      },
    }));

    // Ensure edges have animated flag
    const edges = template.edges.map((e) => ({
      ...e,
      animated: e.animated !== undefined ? e.animated : true,
      data: e.data || {
        label: e.label || '',
        protocol: 'HTTP',
        packetActive: false,
      },
    }));

    set({
      nodes,
      edges,
      selectedNodeId: null,
      history: [],
      historyIndex: -1,
    });
    get().saveToHistory();
  },

  clearCanvas: () => {
    set({
      nodes: [],
      edges: [],
      selectedNodeId: null,
    });
    get().saveToHistory();
  },

  saveToHistory: () => {
    const { nodes, edges, history, historyIndex } = get();
    // Strip future states if we performed actions after an undo
    const cleanHistory = history.slice(0, historyIndex + 1);

    const newState = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    };

    const newHistory = [...cleanHistory, newState].slice(-MAX_HISTORY);

    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex <= 0) return;

    const newIndex = historyIndex - 1;
    const prevState = history[newIndex];

    set({
      nodes: JSON.parse(JSON.stringify(prevState.nodes)),
      edges: JSON.parse(JSON.stringify(prevState.edges)),
      historyIndex: newIndex,
      selectedNodeId: null,
    });
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex >= history.length - 1) return;

    const newIndex = historyIndex + 1;
    const nextState = history[newIndex];

    set({
      nodes: JSON.parse(JSON.stringify(nextState.nodes)),
      edges: JSON.parse(JSON.stringify(nextState.edges)),
      historyIndex: newIndex,
      selectedNodeId: null,
    });
  },
}));
