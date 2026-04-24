import React from "react";
import { useWorkflowStore } from "../store/useWorkflowStore";
import { X, Settings } from "lucide-react";
import { DynamicFormRenderer } from "../../forms/DynamicFormRenderer";

export const PropertiesPanel: React.FC = () => {
  const { selectedNodeId, selectNode } = useWorkflowStore();

  if (!selectedNodeId) {
    return (
      <aside className="w-80 border-l bg-white p-6 flex items-center justify-center text-slate-400 italic">
        Select a node to edit properties
      </aside>
    );
  }

  return (
    <aside className="w-80 border-l bg-white flex flex-col shadow-[-4px_0_15px_rgba(0,0,0,0.05)] z-10">
      <div className="p-4 border-b flex items-center justify-between bg-slate-50">
        <div className="flex items-center gap-2 font-semibold">
          <div className="p-1.5 bg-blue-500 rounded text-white">
            <Settings size={16} />
          </div>
          <span className="text-slate-700">Node Settings</span>
        </div>
        <button
          onClick={() => selectNode(null)}
          className="p-1.5 hover:bg-slate-200 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <DynamicFormRenderer />
      </div>

      <div className="p-4 border-t bg-slate-50 text-[10px] text-slate-400 text-center uppercase tracking-widest">
        Changes are saved automatically
      </div>
    </aside>
  );
};
