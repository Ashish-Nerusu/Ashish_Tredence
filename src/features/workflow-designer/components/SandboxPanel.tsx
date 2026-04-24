import React from 'react';
import { Play, Terminal, AlertCircle, Clock, Trash2 } from 'lucide-react';
import { useWorkflowSimulation } from '../hooks/useWorkflowSimulation';

export const SandboxPanel: React.FC = () => {
  const { runSimulation, isRunning, logs, errors, setLogs } = useWorkflowSimulation();

  return (
    <div className="h-full flex flex-col bg-slate-900 text-slate-300 font-mono text-sm">
      {/* Header */}
      <div className="p-3 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-blue-400" />
          <span className="font-semibold text-slate-200">Execution Sandbox</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setLogs([])}
            className="p-1.5 hover:bg-slate-800 rounded-md text-slate-500 hover:text-slate-300 transition-colors"
            title="Clear Logs"
          >
            <Trash2 size={16} />
          </button>
          <button
            onClick={runSimulation}
            disabled={isRunning}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-md font-medium transition-all ${
              isRunning 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20'
            }`}
          >
            <Play size={14} fill="currentColor" />
            {isRunning ? 'Running...' : 'Run Simulation'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {errors.length > 0 && (
          <div className="space-y-2">
            {errors.map((err, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-red-900/20 border border-red-900/50 rounded-lg text-red-400 animate-in fade-in slide-in-from-top-1">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <p className="font-bold text-xs uppercase tracking-wider">Validation Error</p>
                  <p className="text-sm">{err.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {!errors.length && logs.length === 0 && !isRunning && (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-3 py-10">
            <div className="p-4 bg-slate-800/50 rounded-full">
              <Play size={32} className="opacity-20" />
            </div>
            <p className="text-center max-w-[200px]">
              Click "Run Simulation" to test your workflow logic.
            </p>
          </div>
        )}

        {/* Timeline View */}
        <div className="relative space-y-0 pl-4 border-l-2 border-slate-800">
          {logs.map((log, index) => (
            <div 
              key={index} 
              className={`relative pb-6 animate-in fade-in slide-in-from-left-2 duration-500`}
            >
              {/* Timeline dot */}
              <div className={`absolute -left-[25px] top-1 w-4 h-4 rounded-full border-2 border-slate-900 z-10 ${
                log.type === 'success' ? 'bg-emerald-500' : 
                log.type === 'error' ? 'bg-red-500' : 
                'bg-blue-500'
              }`} />

              <div className={`p-3 rounded-lg border transition-all ${
                log.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20' : 
                log.type === 'error' ? 'bg-red-500/10 border-red-500/20' : 
                'bg-slate-800/50 border-slate-700/50'
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${
                    log.type === 'success' ? 'text-emerald-400' : 
                    log.type === 'error' ? 'text-red-400' : 
                    'text-blue-400'
                  }`}>
                    {log.type === 'info' ? 'Step Executed' : log.type}
                  </span>
                  <span className="text-[10px] text-slate-500 tabular-nums">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
                
                <p className={`text-sm leading-relaxed ${
                  log.type === 'success' ? 'text-emerald-200' : 
                  log.type === 'error' ? 'text-red-200' : 
                  'text-slate-200'
                }`}>
                  {log.message}
                </p>

                {log.nodeId && log.nodeId !== 'system' && (
                  <div className="mt-2 pt-2 border-t border-slate-700/30 flex items-center gap-2">
                    <span className="text-[9px] text-slate-500 px-1.5 py-0.5 bg-slate-800 rounded">
                      ID: {log.nodeId}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isRunning && (
            <div className="relative pb-6">
              <div className="absolute -left-[25px] top-1 w-4 h-4 rounded-full border-2 border-slate-900 bg-blue-500 animate-ping z-10" />
              <div className="p-3 rounded-lg border border-blue-500/20 bg-blue-500/5 animate-pulse">
                <div className="flex items-center gap-3">
                  <Clock size={14} className="text-blue-400 animate-spin" />
                  <span className="text-sm text-blue-300">Processing next step...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
