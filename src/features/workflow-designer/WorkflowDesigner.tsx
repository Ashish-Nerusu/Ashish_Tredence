import React, { useRef, useCallback } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  ReactFlowInstance
} from 'reactflow';
import 'reactflow/dist/style.css';

import { Sidebar } from './components/Sidebar';
import { PropertiesPanel } from './components/PropertiesPanel';
import { SandboxPanel } from './components/SandboxPanel';
import { useWorkflow } from './hooks/useWorkflow';
import { nodeTypesMap } from './nodes/registry';

export const WorkflowDesigner: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<ReactFlowInstance | null>(null);

  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onDragOver,
    onDrop,
    selectNode
  } = useWorkflow();

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      if (reactFlowInstance) {
        onDrop(event, reactFlowInstance);
      }
    },
    [onDrop, reactFlowInstance]
  );

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 relative bg-white shadow-inner" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={handleDrop}
            onDragOver={onDragOver}
            onNodeClick={(_, node) => selectNode(node.id)}
            onPaneClick={() => selectNode(null)}
            nodeTypes={nodeTypesMap}
            fitView
            className="bg-slate-50/50"
          >
            <Background color="#cbd5e1" gap={20} size={1} />
            <Controls className="bg-white border-slate-200 shadow-sm" />
          </ReactFlow>
        </main>

        <PropertiesPanel />
      </div>

      <div className="h-64 border-t bg-white">
        <SandboxPanel />
      </div>
    </div>
  );
};
