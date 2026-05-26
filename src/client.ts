import { workflowsOps } from "./operations/workflows.js";
import { billingOps } from "./operations/billing.js";
import { usersOps } from "./operations/users.js";

export interface ClientOptions {
  apiKey: string;
  baseUrl?: string;
  timeoutMs?: number;
  /** Custom fetch impl — for tests or polyfilled environments. */
  fetchImpl?: typeof fetch;
}

const DEFAULT_BASE_URL = "https://api.acmeworkflow.example/v1";

export class AcmeClient {
  readonly baseUrl: string;
  readonly apiKey: string;
  readonly timeoutMs: number;
  readonly fetchImpl: typeof fetch;

  workflows: ReturnType<typeof workflowsOps>;
  billing: ReturnType<typeof billingOps>;
  users: ReturnType<typeof usersOps>;

  constructor(opts: ClientOptions) {
    if (!opts.apiKey) throw new Error("AcmeClient: apiKey is required");
    this.apiKey = opts.apiKey;
    this.baseUrl = opts.baseUrl ?? DEFAULT_BASE_URL;
    this.timeoutMs = opts.timeoutMs ?? 30_000;
    this.fetchImpl = opts.fetchImpl ?? globalThis.fetch;

    this.workflows = workflowsOps(this);
    this.billing = billingOps(this);
    this.users = usersOps(this);
  }

  async request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), this.timeoutMs);
    try {
      const res = await this.fetchImpl(`${this.baseUrl}${path}`, {
        method,
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${this.apiKey}`,
          "user-agent": "@acme/sdk/2.3.1",
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: ctrl.signal,
      });
      if (!res.ok) {
        const text = await res.text();
        throw new AcmeApiError(res.status, text);
      }
      return (await res.json()) as T;
    } finally {
      clearTimeout(timer);
    }
  }
}

export class AcmeApiError extends Error {
  constructor(public statusCode: number, public responseBody: string) {
    super(`Acme API error ${statusCode}: ${responseBody}`);
    this.name = "AcmeApiError";
  }
}
