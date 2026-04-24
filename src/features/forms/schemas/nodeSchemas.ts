import { z } from 'zod';

const BaseNodeSchema = z.object({
  label: z.string().min(1, 'Label is required'),
  description: z.string().optional(),
});

export const StartNodeSchema = BaseNodeSchema.extend({
  triggerType: z.enum(['manual', 'schedule', 'webhook']),
  metadata: z.array(z.object({
    key: z.string(),
    value: z.string(),
  })).default([]),
});

export const TaskNodeSchema = BaseNodeSchema.extend({
  assigneeId: z.string().min(1, 'Assignee is required'),
  dueDate: z.string().min(1, 'Due date is required'),
  priority: z.enum(['low', 'medium', 'high']),
});

export const ApprovalNodeSchema = BaseNodeSchema.extend({
  approverRole: z.string().min(1, 'Approver role is required'),
  threshold: z.coerce.number().min(1).max(100),
  autoRejectDays: z.coerce.number().optional(),
});

export const AutomatedNodeSchema = BaseNodeSchema.extend({
  actionId: z.string().min(1, 'Action is required'),
  params: z.array(z.object({
    key: z.string(),
    value: z.string(),
  })).default([]),
  retryPolicy: z.object({
    maxRetries: z.coerce.number().min(0),
    backoffMs: z.coerce.number().min(0),
  }),
});

export const EndNodeSchema = BaseNodeSchema.extend({
  outcome: z.enum(['success', 'failure', 'cancelled']),
  summaryFlag: z.boolean().default(false),
  endMessage: z.string().optional(),
});

export type StartNodeValues = z.infer<typeof StartNodeSchema>;
export type TaskNodeValues = z.infer<typeof TaskNodeSchema>;
export type ApprovalNodeValues = z.infer<typeof ApprovalNodeSchema>;
export type AutomatedNodeValues = z.infer<typeof AutomatedNodeSchema>;
export type EndNodeValues = z.infer<typeof EndNodeSchema>;
