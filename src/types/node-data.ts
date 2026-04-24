import { Node } from 'reactflow';

export enum NodeType {
  START = 'start',
  TASK = 'task',
  APPROVAL = 'approval',
  AUTOMATED = 'automated',
  END = 'end',
}

export interface BaseNodeData {
  label: string;
  description?: string;
  status?: 'pending' | 'in_progress' | 'completed' | 'failed';
  isHighlighted?: boolean;
}

export interface StartNodeData extends BaseNodeData {
  triggerType: 'manual' | 'schedule' | 'webhook';
}

export interface TaskNodeData extends BaseNodeData {
  assigneeId: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
}

export interface ApprovalNodeData extends BaseNodeData {
  approverRole: string;
  threshold: number; // percentage of approvers needed
  autoRejectDays?: number;
}

export interface AutomatedStepData extends BaseNodeData {
  actionId: string;
  params: Record<string, any>;
  retryPolicy: {
    maxRetries: number;
    backoffMs: number;
  };
}

export interface EndNodeData extends BaseNodeData {
  outcome: 'success' | 'failure' | 'cancelled';
}

export type AnyNodeData = 
  | StartNodeData 
  | TaskNodeData 
  | ApprovalNodeData 
  | AutomatedStepData 
  | EndNodeData;

export interface WorkflowNode<T extends AnyNodeData = AnyNodeData> extends Node<T> {
  type: NodeType;
}
