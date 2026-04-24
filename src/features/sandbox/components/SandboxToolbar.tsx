import React from 'react';
import { Play, RotateCcw, Activity } from 'lucide-react';

export const SandboxToolbar: React.FC = () => {
  return (
    <div className="bg-white border rounded-lg shadow-lg flex items-center p-1 gap-1">
      <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-green-600 hover:bg-green-50 rounded-md transition-colors">
        <Play size={16} fill="currentColor" />
        Simulate
      </button>
      <div className="w-px h-6 bg-slate-200 mx-1" />
      <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-md transition-colors" title="Reset Simulation">
        <RotateCcw size={18} />
      </button>
      <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-md transition-colors" title="View Logs">
        <Activity size={18} />
      </button>
    </div>
  );
};
