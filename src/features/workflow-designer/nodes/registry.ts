import { NodeType } from '../../../types/node-data';
import { 
  StartNode, 
  TaskNode, 
  ApprovalNode, 
  AutomatedNode, 
  EndNode 
} from './index.tsx';

/**
 * Node Registry
 * Centralized mapping of node types to their respective React components.
 * This pattern ensures that adding a new node type only requires an update here.
 */
export const nodeTypesMap = {
  [NodeType.START]: StartNode,
  [NodeType.TASK]: TaskNode,
  [NodeType.APPROVAL]: ApprovalNode,
  [NodeType.AUTOMATED]: AutomatedNode,
  [NodeType.END]: EndNode,
};

/**
 * Default Data Registry
 * Provides initial state for newly created nodes based on their type.
 */
export const defaultNodeData = {
  [NodeType.START]: {
    label: 'Start Workflow',
    triggerType: 'manual',
  },
  [NodeType.TASK]: {
    label: 'New Task',
    assigneeId: '',
    dueDate: '',
    priority: 'medium',
  },
  [NodeType.APPROVAL]: {
    label: 'Manager Approval',
    approverRole: 'Manager',
    threshold: 100,
  },
  [NodeType.AUTOMATED]: {
    label: 'Auto Action',
    actionId: '',
    params: {},
    retryPolicy: { maxRetries: 3, backoffMs: 1000 },
  },
  [NodeType.END]: {
    label: 'End',
    outcome: 'success',
  },
};
