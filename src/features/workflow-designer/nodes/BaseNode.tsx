import React, { memo } from "react";
import { Handle, Position } from "reactflow";
import { LucideIcon, AlertCircle } from "lucide-react";

interface BaseNodeProps {
  icon: LucideIcon;
  children?: React.ReactNode;
  selected?: boolean;
  headerColor?: string;
  data: {
    label: string;
    hasError?: boolean;
    errorMessage?: string;
    isHighlighted?: boolean;
    status?: "pending" | "in_progress" | "completed" | "failed";
  };
}

export const BaseNode: React.FC<BaseNodeProps> = memo(
  ({ icon: Icon, children, selected, data, headerColor }) => {
    const { label, hasError, isHighlighted } = data;

    return (
      <div
        className={`
      min-w-[180px] bg-white rounded-lg shadow-lg border-2 transition-all duration-200
      ${selected ? "border-blue-500 ring-4 ring-blue-500/10" : "border-slate-200"}
      ${hasError ? "border-red-500 bg-red-50/30" : ""}
      ${isHighlighted ? "ring-4 ring-yellow-400 border-yellow-400 scale-105 shadow-xl" : ""}
    `}
      >
        {/* Port Handles */}
        <Handle
          type="target"
          position={Position.Top}
          className={`w-3 h-3 border-2 ${hasError ? "bg-red-500 border-red-200" : "bg-white border-slate-300"}`}
        />

        {/* Node Header */}
        <div
          className={`
        flex items-center gap-2 p-3 border-b rounded-t-lg
        ${headerColor || (hasError ? "bg-red-50 border-red-100" : "bg-slate-50 border-slate-100")}
      `}
        >
          <div
            className={`p-1.5 rounded text-white ${hasError ? "bg-red-500" : "bg-blue-500"}`}
          >
            <Icon size={14} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-700 truncate">{label}</p>
          </div>
          {hasError && (
            <div
              className="text-red-500 animate-pulse"
              title={data?.errorMessage}
            >
              <AlertCircle size={14} />
            </div>
          )}
        </div>

        {/* Node Content */}
        <div className="p-3">
          {children || (
            <p className="text-[10px] text-slate-400 italic">
              No configuration
            </p>
          )}
        </div>

        {/* Error Message Tooltip-like (only if hovered or selected) */}
        {hasError && selected && (
          <div className="absolute -bottom-10 left-0 right-0 bg-red-600 text-white text-[10px] py-1 px-2 rounded shadow-lg animate-in fade-in slide-in-from-top-1 z-50 text-center font-medium">
            {data?.errorMessage}
          </div>
        )}

        <Handle
          type="source"
          position={Position.Bottom}
          className={`w-3 h-3 border-2 ${hasError ? "bg-red-500 border-red-200" : "bg-white border-slate-300"}`}
        />
      </div>
    );
  },
);
