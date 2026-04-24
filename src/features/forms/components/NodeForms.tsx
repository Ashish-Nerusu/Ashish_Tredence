import React, { useEffect, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import {
  FormField,
  Input,
  Select,
  Checkbox,
  KeyValueField,
} from "./FormControls";
import { workflowApi, ActionDefinition } from "../../../api/workflowApi";
import {
  StartNodeValues,
  TaskNodeValues,
  ApprovalNodeValues,
  AutomatedNodeValues,
  EndNodeValues,
} from "../schemas/nodeSchemas";

export const StartNodeForm: React.FC = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<StartNodeValues>();
  return (
    <div className="space-y-4">
      <FormField label="Title" error={errors.label?.message}>
        <Input {...register("label")} />
      </FormField>
      <FormField label="Trigger Type">
        <Select {...register("triggerType")}>
          <option value="manual">Manual</option>
          <option value="schedule">Schedule</option>
          <option value="webhook">Webhook</option>
        </Select>
      </FormField>
      <KeyValueField name="metadata" label="Metadata (Key-Value)" />
    </div>
  );
};

export const TaskNodeForm: React.FC = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<TaskNodeValues>();
  return (
    <div className="space-y-4">
      <FormField label="Title" error={errors.label?.message}>
        <Input {...register("label")} />
      </FormField>
      <FormField label="Assignee" error={errors.assigneeId?.message}>
        <Input {...register("assigneeId")} placeholder="Search employee..." />
      </FormField>
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Due Date" error={errors.dueDate?.message}>
          <Input type="date" {...register("dueDate")} />
        </FormField>
        <FormField label="Priority">
          <Select {...register("priority")}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
        </FormField>
      </div>
      <FormField label="Description">
        <textarea
          {...register("description")}
          className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 h-24"
        />
      </FormField>
    </div>
  );
};

export const ApprovalNodeForm: React.FC = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ApprovalNodeValues>();
  return (
    <div className="space-y-4">
      <FormField label="Title" error={errors.label?.message}>
        <Input {...register("label")} />
      </FormField>
      <FormField label="Approver Role" error={errors.approverRole?.message}>
        <Select {...register("approverRole")}>
          <option value="Manager">Line Manager</option>
          <option value="HR_BP">HR Business Partner</option>
          <option value="Department_Head">Department Head</option>
        </Select>
      </FormField>
      <FormField
        label="Approval Threshold (%)"
        error={errors.threshold?.message}
      >
        <Input type="number" {...register("threshold")} min="1" max="100" />
      </FormField>
    </div>
  );
};

export const AutomatedNodeForm: React.FC = () => {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<AutomatedNodeValues>();
  const [actions, setActions] = useState<ActionDefinition[]>([]);
  const params = useWatch({ control, name: "params" }) || [];
  const selectedActionId = useWatch({ control, name: "actionId" });
  const selectedAction = actions.find((a) => a.id === selectedActionId);

  useEffect(() => {
    workflowApi.getActions().then(setActions);
  }, []);

  // When action changes, ensure we don't have stale params
  // But we might want to keep common ones? For now, just let user fill them.

  return (
    <div className="space-y-4">
      <FormField label="Title" error={errors.label?.message}>
        <Input {...register("label")} />
      </FormField>

      <FormField label="Service Action" error={errors.actionId?.message}>
        <Select {...register("actionId")}>
          <option value="">Select an automated action...</option>
          {actions.map((action) => (
            <option key={action.id} value={action.id}>
              {action.name}
            </option>
          ))}
        </Select>
      </FormField>

      {selectedAction && (
        <div className="p-4 bg-blue-50/50 rounded-lg border border-blue-100 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
              Action Parameters
            </p>
            <span className="text-[9px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded">
              {selectedAction.id}
            </span>
          </div>
          
          <div className="text-[11px] text-slate-500 leading-relaxed italic">
            {selectedAction.description}
          </div>

          <div className="space-y-3 pt-2">
            {selectedAction.parameters.map((param) => {
              const paramValue = params.find(p => p.key === param.key)?.value || '';
              
              return (
                <div key={param.key} className="space-y-1">
                  <label className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                    {param.key}
                    {param.required && <span className="text-red-500">*</span>}
                  </label>
                  <Input 
                    placeholder={param.description}
                    value={paramValue}
                    onChange={(e) => {
                      const newParams = [...params];
                      const idx = newParams.findIndex(p => p.key === param.key);
                      if (idx >= 0) {
                        newParams[idx] = { key: param.key, value: e.target.value };
                      } else {
                        newParams.push({ key: param.key, value: e.target.value });
                      }
                      setValue('params', newParams);
                    }}
                  />
                  {param.required && !paramValue && (
                    <span className="text-[9px] text-red-500">This parameter is required</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="p-3 bg-slate-50 rounded-lg space-y-3 border border-slate-100">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          Retry Strategy
        </p>
        <div className="grid grid-cols-2 gap-3">
          <FormField label="Max Retries">
            <Input type="number" {...register("retryPolicy.maxRetries")} />
          </FormField>
          <FormField label="Backoff (ms)">
            <Input type="number" {...register("retryPolicy.backoffMs")} />
          </FormField>
        </div>
      </div>
    </div>
  );
};

export const EndNodeForm: React.FC = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<EndNodeValues>();
  return (
    <div className="space-y-4">
      <FormField label="Title" error={errors.label?.message}>
        <Input {...register("label")} />
      </FormField>
      <FormField label="End Message">
        <textarea
          {...register("endMessage")}
          className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 h-24"
        />
      </FormField>
      <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-md border border-slate-100">
        <Checkbox {...register("summaryFlag")} />
        <span className="text-xs font-medium text-slate-600">
          Show summary to user
        </span>
      </div>
    </div>
  );
};
