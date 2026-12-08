import { z } from 'zod';

export type AutonomyLevel = 'L-A' | 'L-B';

export interface McpToolDef<T extends z.ZodTypeAny> {
  name: string;
  autonomy: AutonomyLevel;
  requiredRole: 'viewer' | 'operator' | 'manager' | 'admin';
  schema: T;
}

export const OrderGetSchema = z.object({
  orderId: z.string().min(1).max(64),
});

export const RefundIssueSchema = z.object({
  orderId: z.string().min(1).max(64),
  amountCents: z.number().int().positive().max(10_000_00),
  reason: z.string().min(3).max(256),
  idempotencyKey: z.string().uuid(),
});

export const COMMERCE_TOOLS = {
  'orders.get': {
    name: 'orders.get',
    autonomy: 'L-A',
    requiredRole: 'viewer',
    schema: OrderGetSchema,
  } satisfies McpToolDef<typeof OrderGetSchema>,
  'refunds.issue': {
    name: 'refunds.issue',
    autonomy: 'L-B',
    requiredRole: 'operator',
    schema: RefundIssueSchema,
  } satisfies McpToolDef<typeof RefundIssueSchema>,
} as const;
