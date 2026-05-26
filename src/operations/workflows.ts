import type { AcmeClient } from "../client.js";
import type {
  Workflow,
  WorkflowCreate,
  WorkflowList,
  WorkflowRun,
  ListWorkflowsParams,
} from "../types/workflows.js";

export function workflowsOps(client: AcmeClient) {
  return {
    async list(params: ListWorkflowsParams = {}): Promise<WorkflowList> {
      const qs = new URLSearchParams();
      if (params.cursor) qs.set("cursor", params.cursor);
      if (params.limit) qs.set("limit", String(params.limit));
      const path = `/workflows${qs.toString() ? `?${qs}` : ""}`;
      return client.request<WorkflowList>("GET", path);
    },

    async get(workflowId: string): Promise<Workflow> {
      return client.request<Workflow>("GET", `/workflows/${encodeURIComponent(workflowId)}`);
    },

    async create(body: WorkflowCreate): Promise<Workflow> {
      return client.request<Workflow>("POST", "/workflows", body);
    },

    async triggerRun(workflowId: string, input: Record<string, unknown> = {}): Promise<WorkflowRun> {
      return client.request<WorkflowRun>(
        "POST",
        `/workflows/${encodeURIComponent(workflowId)}/runs`,
        { input },
      );
    },
  };
}
