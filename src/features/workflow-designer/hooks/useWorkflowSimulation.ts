import { useState, useCallback } from 'react';
import { useWorkflowStore } from '../store/useWorkflowStore';
import { workflowApi, SimulationResponse } from '../../../api/workflowApi';
import { validateWorkflowGraph, GraphValidationError } from '../utils/graphUtils';
import { SimulationLog } from '../../../types/workflow';

export const useWorkflowSimulation = () => {
  const { nodes, edges, setValidationErrors, clearValidationErrors, highlightNode, resetHighlights } = useWorkflowStore();
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<SimulationLog[]>([]);
  const [errors, setErrors] = useState<GraphValidationError[]>([]);

  const runSimulation = useCallback(async () => {
    setErrors([]);
    setLogs([]);
    clearValidationErrors();
    resetHighlights();
    
    // 1. Validate Graph
    const validationErrors = validateWorkflowGraph(nodes, edges);
    const criticalErrors = validationErrors.filter(e => e.type === 'error');
    
    if (criticalErrors.length > 0) {
      setErrors(criticalErrors);
      
      // Map errors to nodes for visual feedback
      const errorsByNode: Record<string, string[]> = {};
      criticalErrors.forEach(err => {
        if (err.nodeId) {
          if (!errorsByNode[err.nodeId]) errorsByNode[err.nodeId] = [];
          errorsByNode[err.nodeId].push(err.message);
        }
      });
      setValidationErrors(errorsByNode);
      return;
    }

    setIsRunning(true);
    
    try {
      // 2. Call Mock API
      const response: SimulationResponse = await workflowApi.simulateWorkflow({ nodes, edges });
      
      if (response.success) {
        // Stream logs for better UI feedback
        for (const log of response.logs) {
          setLogs(prev => [...prev, log]);
          if (log.nodeId && log.nodeId !== 'system') {
            highlightNode(log.nodeId);
          }
          await new Promise(resolve => setTimeout(resolve, 600)); // Visual delay
        }
        resetHighlights();
      } else {
        setErrors([{ message: response.logs[0]?.message || 'Simulation failed', type: 'error' }]);
      }
    } catch (err) {
      setErrors([{ message: 'An unexpected error occurred during simulation.', type: 'error' }]);
    } finally {
      setIsRunning(false);
    }
  }, [nodes, edges, setValidationErrors, clearValidationErrors, highlightNode, resetHighlights]);

  return {
    runSimulation,
    isRunning,
    logs,
    errors,
    setLogs
  };
};
