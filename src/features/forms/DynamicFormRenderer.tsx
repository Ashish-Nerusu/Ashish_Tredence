import React, { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { NodeType } from "../../types/node-data";
import { useWorkflowStore } from "../workflow-designer/store/useWorkflowStore";
import {
  StartNodeSchema,
  TaskNodeSchema,
  ApprovalNodeSchema,
  AutomatedNodeSchema,
  EndNodeSchema,
} from "./schemas/nodeSchemas";
import {
  StartNodeForm,
  TaskNodeForm,
  ApprovalNodeForm,
  AutomatedNodeForm,
  EndNodeForm,
} from "./components/NodeForms";

const formSchemaMap = {
  [NodeType.START]: StartNodeSchema,
  [NodeType.TASK]: TaskNodeSchema,
  [NodeType.APPROVAL]: ApprovalNodeSchema,
  [NodeType.AUTOMATED]: AutomatedNodeSchema,
  [NodeType.END]: EndNodeSchema,
};

const formComponentMap = {
  [NodeType.START]: StartNodeForm,
  [NodeType.TASK]: TaskNodeForm,
  [NodeType.APPROVAL]: ApprovalNodeForm,
  [NodeType.AUTOMATED]: AutomatedNodeForm,
  [NodeType.END]: EndNodeForm,
};

export const DynamicFormRenderer: React.FC = () => {
  const { selectedNodeId, nodes, updateNodeData } = useWorkflowStore();
  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode || !selectedNode.type) return null;

  const schema = formSchemaMap[selectedNode.type as NodeType];
  const FormComponent = formComponentMap[selectedNode.type as NodeType];

  const methods = useForm({
    resolver: zodResolver(schema),
    defaultValues: selectedNode.data,
    mode: "onChange",
  });

  const { watch, reset } = methods;

  // Reset form when selection changes
  useEffect(() => {
    reset(selectedNode.data);
  }, [selectedNodeId, reset]);

  // Sync form changes to global state immediately
  useEffect(() => {
    const subscription = watch((value) => {
      if (selectedNodeId) {
        updateNodeData(selectedNodeId, value);
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, selectedNodeId, updateNodeData]);

  return (
    <FormProvider {...methods}>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
        <FormComponent />
      </form>
    </FormProvider>
  );
};
