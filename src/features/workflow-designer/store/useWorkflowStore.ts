import { create } from 'zustand';
import {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from 'reactflow';


interface HistoryState {
  nodes: Node[];
  edges: Edge[];
}

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  selectedNodeId: string | null;
  validationErrors: Record<string, string[]>;
  
  // History for Undo/Redo
  past: HistoryState[];
  future: HistoryState[];
  
  // Actions
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
  
  addNode: (node: Node) => void;
  updateNodeData: (nodeId: string, data: any) => void;
  selectNode: (nodeId: string | null) => void;
  
  // Validation
  setValidationErrors: (errors: Record<string, string[]>) => void;
  clearValidationErrors: () => void;
  
  // Simulation actions
  highlightNode: (nodeId: string) => void;
  resetHighlights: () => void;

  // Undo/Redo
  undo: () => void;
  redo: () => void;
  saveHistory: () => void;

  // Persistence
  importWorkflow: (data: { nodes: Node[]; edges: Edge[] }) => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodeId: null,
  validationErrors: {},
  past: [],
  future: [],

  saveHistory: () => {
    const { nodes, edges, past } = get();
    // Only save if different from last state
    const lastState = past[past.length - 1];
    if (lastState && JSON.stringify(lastState.nodes) === JSON.stringify(nodes) && JSON.stringify(lastState.edges) === JSON.stringify(edges)) {
      return;
    }
    set({
      past: [...past.slice(-20), { nodes, edges }], // Keep last 20 states
      future: [],
    });
  },

  undo: () => {
    const { past, nodes, edges, future } = get();
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);

    set({
      nodes: previous.nodes,
      edges: previous.edges,
      past: newPast,
      future: [{ nodes, edges }, ...future],
      selectedNodeId: null,
    });
  },

  redo: () => {
    const { future, nodes, edges, past } = get();
    if (future.length === 0) return;

    const next = future[0];
    const newFuture = future.slice(1);

    set({
      nodes: next.nodes,
      edges: next.edges,
      past: [...past, { nodes, edges }],
      future: newFuture,
      selectedNodeId: null,
    });
  },

  onNodesChange: (changes: NodeChange[]) => {
    const currentNodes = get().nodes;
    const nextNodes = applyNodeChanges(changes, currentNodes);
    
    // Only save history for significant changes (not just selection)
    const hasMovingOrAdding = changes.some(c => c.type === 'position' || c.type === 'add' || c.type === 'remove');
    if (hasMovingOrAdding) get().saveHistory();

    set({ nodes: nextNodes });
  },

  onEdgesChange: (changes: EdgeChange[]) => {
    get().saveHistory();
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },

  onConnect: (connection: Connection) => {
    get().saveHistory();
    set({
      edges: addEdge(connection, get().edges),
    });
  },

  setNodes: (nodes: Node[]) => {
    get().saveHistory();
    set({ nodes });
  },

  setEdges: (edges: Edge[]) => {
    get().saveHistory();
    set({ edges });
  },

  addNode: (node: Node) => {
    get().saveHistory();
    set({
      nodes: [...get().nodes, node],
    });
  },

  updateNodeData: (nodeId: string, data: any) => {
    // We don't save history on every keystroke, but maybe on blur or debounced?
    // For now, let's just update
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, ...data } };
        }
        return node;
      }),
    });
  },

  selectNode: (nodeId: string | null) => set({ selectedNodeId: nodeId }),

  setValidationErrors: (errorsByNode: Record<string, string[]>) => {
    set({ 
      validationErrors: errorsByNode,
      nodes: get().nodes.map(node => ({
        ...node,
        data: {
          ...node.data,
          hasError: !!errorsByNode[node.id],
          errorMessage: errorsByNode[node.id]?.[0]
        }
      }))
    });
  },

  clearValidationErrors: () => {
    set({ 
      validationErrors: {},
      nodes: get().nodes.map(node => ({
        ...node,
        data: { ...node.data, hasError: false, errorMessage: undefined }
      }))
    });
  },

  highlightNode: (nodeId: string) => {
    set({
      nodes: get().nodes.map((node) => ({
        ...node,
        data: { ...node.data, isHighlighted: node.id === nodeId },
      })),
    });
  },

  resetHighlights: () => {
    set({
      nodes: get().nodes.map((node) => ({
        ...node,
        data: { ...node.data, isHighlighted: false },
      })),
    });
  },

  importWorkflow: (data: { nodes: Node[]; edges: Edge[] }) => {
    get().saveHistory();
    set({
      nodes: data.nodes,
      edges: data.edges,
      selectedNodeId: null,
      validationErrors: {},
    });
  },
}));
