import { Node, Edge } from 'reactflow';

export interface GraphValidationError {
  message: string;
  type: 'error' | 'warning';
  nodeId?: string; // Specific node the error relates to
}

export const validateWorkflowGraph = (nodes: Node[], edges: Edge[]): GraphValidationError[] => {
  const errors: GraphValidationError[] = [];

  if (nodes.length === 0) return errors;

  // 1. Start Node Checks
  const startNodes = nodes.filter(n => n.type === 'start');
  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have a Start node.', type: 'error' });
  } else if (startNodes.length > 1) {
    startNodes.forEach(node => {
      errors.push({ message: 'Only one Start node is allowed.', type: 'error', nodeId: node.id });
    });
  } else {
    // Start node must be "first" (no incoming edges)
    const hasIncomingToStart = edges.some(e => e.target === startNodes[0].id);
    if (hasIncomingToStart) {
      errors.push({ message: 'Start node cannot have incoming connections.', type: 'error', nodeId: startNodes[0].id });
    }
  }

  // 2. End Node Check
  const endNodes = nodes.filter(n => n.type === 'end');
  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have at least one End node.', type: 'error' });
  }

  // 3. Connectivity Check (BFS from Start)
  if (startNodes.length === 1) {
    const reachable = new Set<string>();
    const queue = [startNodes[0].id];
    const adj = buildAdjacencyList(edges);

    while (queue.length > 0) {
      const curr = queue.shift()!;
      if (reachable.has(curr)) continue;
      reachable.add(curr);
      (adj.get(curr) || []).forEach(neighbor => queue.push(neighbor));
    }

    nodes.forEach(node => {
      if (!reachable.has(node.id)) {
        errors.push({ message: `Node "${node.data.label}" is unreachable from Start.`, type: 'error', nodeId: node.id });
      }
    });
  }

  // 4. Cycle Detection (DFS)
  const cycleNodeIds = getCycleNodes(nodes, edges);
  if (cycleNodeIds.size > 0) {
    cycleNodeIds.forEach(nodeId => {
      errors.push({ message: 'Node is part of a cycle (infinite loop).', type: 'error', nodeId });
    });
  }

  return errors;
};

/**
 * Returns a set of node IDs that are part of any cycle
 */
const getCycleNodes = (nodes: Node[], edges: Edge[]): Set<string> => {
  const adj = buildAdjacencyList(edges);
  const cycleNodes = new Set<string>();
  
  const visited = new Set<string>();
  const recStack = new Set<string>();
  const currentPath: string[] = [];

  const dfs = (nodeId: string): boolean => {
    visited.add(nodeId);
    recStack.add(nodeId);
    currentPath.push(nodeId);

    const neighbors = adj.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (recStack.has(neighbor)) {
        // Cycle detected! Add all nodes in the current path that are part of the cycle
        const cycleStartIndex = currentPath.indexOf(neighbor);
        if (cycleStartIndex !== -1) {
          for (let i = cycleStartIndex; i < currentPath.length; i++) {
            cycleNodes.add(currentPath[i]);
          }
        }
        return true;
      }
    }

    recStack.delete(nodeId);
    currentPath.pop();
    return false;
  };

  for (const node of nodes) {
    if (!visited.has(node.id)) {
      dfs(node.id);
    }
  }

  return cycleNodes;
};

/**
 * Builds an adjacency list for efficient graph traversal
 */
export const buildAdjacencyList = (edges: Edge[]) => {
  const adj = new Map<string, string[]>();
  edges.forEach(edge => {
    if (!adj.has(edge.source)) adj.set(edge.source, []);
    adj.get(edge.source)!.push(edge.target);
  });
  return adj;
};

/**
 * Topologically sort nodes based on edges
 */
export const getExecutionOrder = (nodes: Node[], edges: Edge[]) => {
  const startNode = nodes.find(n => n.type === 'start');
  if (!startNode) return [];

  const adj = buildAdjacencyList(edges);
  const queue: string[] = [startNode.id];
  const visited = new Set<string>();
  const order: string[] = [];

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    if (visited.has(currentId)) continue;

    visited.add(currentId);
    order.push(currentId);

    const neighbors = adj.get(currentId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        queue.push(neighbor);
      }
    }
  }

  return order;
};
