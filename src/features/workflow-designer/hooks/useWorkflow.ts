import { useCallback } from 'react';
import { 
  OnNodesChange, 
  OnEdgesChange, 
  OnConnect, 
  Connection
} from 'reactflow';
import { useWorkflowStore } from '../store/useWorkflowStore';

/**
 * useNodes - Encapsulates all node-related logic
 */
export const useNodes = () => {
  const { nodes, setNodes, onNodesChange: storeOnNodesChange, selectNode } = useWorkflowStore();

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => {
      storeOnNodesChange(changes);
    },
    [storeOnNodesChange]
  );

  return {
    nodes,
    setNodes,
    onNodesChange,
    selectNode
  };
};

/**
 * useEdges - Encapsulates all edge-related logic
 */
export const useEdges = () => {
  const { edges, setEdges, onEdgesChange: storeOnEdgesChange, onConnect: storeOnConnect } = useWorkflowStore();

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => {
      storeOnEdgesChange(changes);
    },
    [storeOnEdgesChange]
  );

  const onConnect: OnConnect = useCallback(
    (connection: Connection) => {
      storeOnConnect(connection);
    },
    [storeOnConnect]
  );

  return {
    edges,
    setEdges,
    onEdgesChange,
    onConnect
  };
};

/**
 * useWorkflow - Orchestrates the entire workflow state and canvas operations
 */
export const useWorkflow = () => {
  const nodeHelpers = useNodes();
  const edgeHelpers = useEdges();
  const { selectedNodeId, selectNode, addNode } = useWorkflowStore();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent, reactFlowInstance: any) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { label: `${type.charAt(0).toUpperCase() + type.slice(1)} Node` },
      };

      addNode(newNode);
    },
    [addNode]
  );

  return {
    ...nodeHelpers,
    ...edgeHelpers,
    selectedNodeId,
    selectNode,
    onDragOver,
    onDrop
  };
};
