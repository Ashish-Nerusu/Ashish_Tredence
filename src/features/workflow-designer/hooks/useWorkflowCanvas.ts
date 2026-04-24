import { useCallback } from 'react';
import { useReactFlow, Node, XYPosition } from 'reactflow';
import { useWorkflowStore } from '../store/useWorkflowStore';
import { NodeType } from '../../../types/node-data';
import { defaultNodeData } from '../nodes/registry';

let id = 0;
const getId = () => `node_${id++}`;

export const useWorkflowCanvas = (wrapperRef: React.RefObject<HTMLDivElement>) => {
  const { project } = useReactFlow();
  const { addNode, selectNode } = useWorkflowStore();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!wrapperRef.current) return;

      const type = event.dataTransfer.getData('application/reactflow') as NodeType;

      // check if the dropped element is valid
      if (typeof type === 'undefined' || !type) {
        return;
      }

      // Get the position of the drop relative to the container
      const reactFlowBounds = wrapperRef.current.getBoundingClientRect();
      const position: XYPosition = project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const newNode: Node = {
        id: getId(),
        type,
        position,
        data: defaultNodeData[type] || { label: 'New Node' },
      };

      addNode(newNode);
    },
    [project, addNode]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    selectNode(node.id);
  }, [selectNode]);

  const onPaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  return {
    onDragOver,
    onDrop,
    onNodeClick,
    onPaneClick,
  };
};
