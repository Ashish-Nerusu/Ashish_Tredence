import { Node, Edge } from 'reactflow';
import { SimulationLog } from '../types/workflow';

export interface ActionParameter {
  key: string;
  description: string;
  required: boolean;
}

export interface ActionDefinition {
  id: string;
  name: string;
  description: string;
  parameters: ActionParameter[];
}

export interface SimulationRequest {
  nodes: Node[];
  edges: Edge[];
}

export interface SimulationResponse {
  success: boolean;
  logs: SimulationLog[];
  executionTimeMs: number;
}

const MOCK_ACTIONS: ActionDefinition[] = [
  { 
    id: 'send_email', 
    name: 'Send Email', 
    description: 'Sends an automated email via SMTP service.',
    parameters: [
      { key: 'to', description: 'Recipient email address', required: true },
      { key: 'subject', description: 'Email subject line', required: true },
      { key: 'body', description: 'Main email content (HTML supported)', required: false },
    ]
  },
  { 
    id: 'generate_doc', 
    name: 'Generate Document', 
    description: 'Creates a PDF or DOCX from a predefined template.',
    parameters: [
      { key: 'template_id', description: 'ID of the template to use', required: true },
      { key: 'recipient_name', description: 'Name to be used in placeholders', required: true },
      { key: 'format', description: 'Output format (pdf/docx)', required: true },
    ]
  },
  { 
    id: 'slack_notify', 
    name: 'Slack Notification', 
    description: 'Posts a message to a specific Slack channel.',
    parameters: [
      { key: 'channel_id', description: 'Slack channel ID (e.g. #general)', required: true },
      { key: 'message', description: 'Message text or block kit JSON', required: true },
    ]
  },
];

/**
 * workflowApi - API Abstraction Layer
 * 
 * This layer encapsulates all network logic, providing a clean interface for the UI.
 * It simulates real-world async behavior using Promises and timeouts.
 */
export const workflowApi = {
  /**
   * GET /actions
   * Fetches available automation tasks for the Automated Step nodes.
   */
  getActions: async (): Promise<ActionDefinition[]> => {
    console.log('[API] GET /actions');
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate network latency
    return MOCK_ACTIONS;
  },

  /**
   * POST /simulate
   * Simulates the execution of a workflow and returns step-by-step logs.
   */
  simulateWorkflow: async (data: SimulationRequest): Promise<SimulationResponse> => {
    console.log('[API] POST /simulate', data);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate processing time

    const logs: SimulationLog[] = [];
    const { nodes, edges } = data;

    // Basic simulation logic: Traverse the graph from 'start' node
    const startNode = nodes.find((n) => n.type === 'start');
    
    if (!startNode) {
      return {
        success: false,
        executionTimeMs: 0,
        logs: [{
          timestamp: new Date().toISOString(),
          nodeId: 'system',
          message: 'Error: No Start Node found in workflow.',
          type: 'error'
        }]
      };
    }

    // Simple BFS simulation
    let currentId: string | undefined = startNode.id;
    const visited = new Set<string>();

    while (currentId) {
      const node = nodes.find((n) => n.id === currentId);
      if (!node || visited.has(currentId)) break;

      visited.add(currentId);
      logs.push({
        timestamp: new Date().toISOString(),
        nodeId: node.id,
        message: `Executing ${node.type} node: ${node.data.label}`,
        type: 'info'
      });

      // Find next edge
      const edge = edges.find((e) => e.source === currentId);
      currentId = edge?.target;

      if (node.type === 'end') {
        logs.push({
          timestamp: new Date().toISOString(),
          nodeId: node.id,
          message: 'Workflow completed successfully.',
          type: 'success'
        });
        break;
      }
    }

    return {
      success: true,
      logs,
      executionTimeMs: logs.length * 100, // Mock time
    };
  },
};
