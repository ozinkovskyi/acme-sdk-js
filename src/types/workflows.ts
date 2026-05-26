// Types mirror acme-api-gateway/openapi.yaml#components/schemas.
// Regenerated when the gateway ships a new version.

export type WorkflowStatus = "draft" | "active" | "paused" | "archived";
export type RunStatus = "queued" | "running" | "succeeded" | "failed" | "cancelled";
export type StepType = "http" | "transform" | "branch" | "delay";

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  status: WorkflowStatus;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowCreate {
  name: string;
  description?: string;
  steps?: Step[];
}

export interface WorkflowList {
  items: Workflow[];
  nextCursor: string | null;
}

export interface WorkflowRun {
  id: string;
  workflowId: string;
  status: RunStatus;
  startedAt: string;
  finishedAt: string | null;
}

export interface Step {
  type: StepType;
  config: Record<string, unknown>;
}

export interface ListWorkflowsParams {
  cursor?: string;
  limit?: number;
}
