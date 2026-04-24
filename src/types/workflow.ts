export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface NodeData {
  label: string;
  description?: string;
  assignee?: string;
  status?: 'pending' | 'in_progress' | 'completed' | 'failed';
  config?: Record<string, any>;
}

export interface WorkflowNode {
  id: string;
  type: NodeType;
  position: { x: number; y: number };
  data: NodeData;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  condition?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt: string;
  updatedAt: string;
}

export interface SimulationState {
  activeNodeId: string | null;
  logs: SimulationLog[];
  variables: Record<string, any>;
  status: 'idle' | 'running' | 'paused' | 'completed' | 'error';
}

export interface SimulationLog {
  timestamp: string;
  nodeId: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}
