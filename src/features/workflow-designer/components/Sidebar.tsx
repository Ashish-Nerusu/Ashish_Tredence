import React from "react";
import {
  Plus,
  Play,
  Square,
  Save,
  Download,
  Upload,
  Undo2,
  Redo2,
  FileJson,
} from "lucide-react";
import { useWorkflowStore } from "../store/useWorkflowStore";

export const Sidebar: React.FC = () => {
  const { nodes, edges, importWorkflow, undo, redo, past, future } =
    useWorkflowStore();

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  const nodeTemplates = [
    { type: "start", label: "Start Node", icon: Play },
    { type: "task", label: "User Task", icon: Plus },
    { type: "approval", label: "Approval", icon: Plus },
    { type: "automated", label: "Automation", icon: Save },
    { type: "end", label: "End Node", icon: Square },
  ];

  const exportWorkflow = () => {
    const data = { nodes, edges, version: "1.0" };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `workflow-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = JSON.parse(e.target?.result as string);
        if (content.nodes && content.edges) {
          importWorkflow(content);
        } else {
          alert("Invalid workflow file format");
        }
      } catch (err) {
        alert("Failed to parse workflow file");
      }
    };
    reader.readAsText(file);
    // Reset input
    event.target.value = "";
  };

  const loadOnboardingTemplate = () => {
    const template = {
      nodes: [
        {
          id: "start-1",
          type: "start",
          position: { x: 250, y: 0 },
          data: { label: "New Hire Onboarding" },
        },
        {
          id: "task-1",
          type: "task",
          position: { x: 250, y: 100 },
          data: { label: "Collect Documents", assigneeId: "HR_TEAM" },
        },
        {
          id: "approval-1",
          type: "approval",
          position: { x: 250, y: 200 },
          data: { label: "Manager Review", approverRole: "Manager" },
        },
        {
          id: "automated-1",
          type: "automated",
          position: { x: 250, y: 300 },
          data: { label: "Send Welcome Email", actionId: "send_email" },
        },
        {
          id: "end-1",
          type: "end",
          position: { x: 250, y: 400 },
          data: { label: "Complete" },
        },
      ],
      edges: [
        { id: "e1-2", source: "start-1", target: "task-1" },
        { id: "e2-3", source: "task-1", target: "approval-1" },
        { id: "e3-4", source: "approval-1", target: "automated-1" },
        { id: "e4-5", source: "automated-1", target: "end-1" },
      ],
    };
    importWorkflow(template);
  };

  return (
    <aside className="w-64 border-r bg-slate-50 p-4 flex flex-col gap-6 shadow-sm z-10">
      {/* History Controls */}
      <div className="space-y-2">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          History
        </div>
        <div className="flex gap-2">
          <button
            onClick={undo}
            disabled={past.length === 0}
            className="flex-1 flex items-center justify-center gap-2 p-2 bg-white border rounded-md hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-xs font-medium"
          >
            <Undo2 size={14} /> Undo
          </button>
          <button
            onClick={redo}
            disabled={future.length === 0}
            className="flex-1 flex items-center justify-center gap-2 p-2 bg-white border rounded-md hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-xs font-medium"
          >
            <Redo2 size={14} /> Redo
          </button>
        </div>
      </div>

      {/* Node Templates */}
      <div className="space-y-3">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Nodes
        </div>
        <div className="grid grid-cols-1 gap-2">
          {nodeTemplates.map((node) => (
            <div
              key={node.type}
              className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg cursor-grab hover:border-blue-400 hover:shadow-sm transition-all group"
              onDragStart={(event) => onDragStart(event, node.type)}
              draggable
            >
              <div className="p-1.5 bg-slate-100 rounded text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                <node.icon size={16} />
              </div>
              <span className="text-xs font-semibold text-slate-700">
                {node.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Presets */}
      <div className="space-y-2">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Templates
        </div>
        <button
          onClick={loadOnboardingTemplate}
          className="w-full flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg hover:border-emerald-400 transition-all text-left group"
        >
          <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded">
            <FileJson size={16} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-700">
              Onboarding Flow
            </p>
            <p className="text-[9px] text-slate-400">Predefined HR process</p>
          </div>
        </button>
      </div>

      {/* Export/Import */}
      <div className="mt-auto space-y-2 pt-4 border-t border-slate-200">
        <button
          onClick={exportWorkflow}
          className="w-full flex items-center gap-2 px-3 py-2 bg-slate-800 text-white rounded-md hover:bg-slate-700 transition-all text-xs font-medium shadow-sm"
        >
          <Download size={14} /> Export JSON
        </button>
        <label className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 cursor-pointer transition-all text-xs font-medium">
          <Upload size={14} /> Import JSON
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </label>
      </div>
    </aside>
  );
};
