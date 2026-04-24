import React from "react";
import { Handle, Position, NodeProps } from "reactflow";
import { Play, User, CheckCircle, Cpu, Flag } from "lucide-react";
import { BaseNode } from "./BaseNode";
import {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedStepData,
  EndNodeData,
} from "../../../types/node-data";

export const StartNode: React.FC<NodeProps<StartNodeData>> = (props) => (
  <BaseNode {...props} icon={Play} headerColor="bg-emerald-50 text-emerald-700">
    <div className="text-sm font-medium">
      Trigger: {props.data.triggerType || "Manual"}
    </div>
    <Handle
      type="source"
      position={Position.Right}
      className="w-3 h-3 bg-emerald-500 border-2 border-white"
    />
  </BaseNode>
);

export const TaskNode: React.FC<NodeProps<TaskNodeData>> = (props) => (
  <BaseNode {...props} icon={User} headerColor="bg-blue-50 text-blue-700">
    <div className="space-y-1">
      <div className="text-sm font-medium">{props.data.label}</div>
      <div className="text-[11px] text-slate-500">
        Assignee: {props.data.assigneeId || "Unassigned"}
      </div>
    </div>
    <Handle
      type="target"
      position={Position.Left}
      className="w-2 h-2 bg-slate-400"
    />
    <Handle
      type="source"
      position={Position.Right}
      className="w-2 h-2 bg-slate-400"
    />
  </BaseNode>
);

export const ApprovalNode: React.FC<NodeProps<ApprovalNodeData>> = (props) => (
  <BaseNode
    {...props}
    icon={CheckCircle}
    headerColor="bg-amber-50 text-amber-700"
  >
    <div className="space-y-1">
      <div className="text-sm font-medium">
        Role: {props.data.approverRole || "Manager"}
      </div>
      <div className="text-[11px] text-slate-500">
        Threshold: {props.data.threshold || 100}%
      </div>
    </div>
    <Handle
      type="target"
      position={Position.Left}
      className="w-2 h-2 bg-slate-400"
    />
    <Handle
      type="source"
      position={Position.Right}
      className="w-2 h-2 bg-slate-400"
    />
  </BaseNode>
);

export const AutomatedNode: React.FC<NodeProps<AutomatedStepData>> = (
  props,
) => (
  <BaseNode {...props} icon={Cpu} headerColor="bg-purple-50 text-purple-700">
    <div className="space-y-1">
      <div className="text-sm font-medium">
        Action: {props.data.actionId || "None"}
      </div>
      <div className="text-[11px] text-slate-500 italic">
        Retries: {props.data.retryPolicy?.maxRetries || 0}
      </div>
    </div>
    <Handle
      type="target"
      position={Position.Left}
      className="w-2 h-2 bg-slate-400"
    />
    <Handle
      type="source"
      position={Position.Right}
      className="w-2 h-2 bg-slate-400"
    />
  </BaseNode>
);

export const EndNode: React.FC<NodeProps<EndNodeData>> = (props) => (
  <BaseNode {...props} icon={Flag} headerColor="bg-slate-50 text-slate-700">
    <div className="text-sm font-medium italic text-slate-400">
      Workflow termination
    </div>
    <Handle
      type="target"
      position={Position.Left}
      className="w-3 h-3 bg-slate-500 border-2 border-white"
    />
  </BaseNode>
);
