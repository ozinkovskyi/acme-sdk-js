# Getting started

## Install

```bash
npm install @acme/sdk
```

Requires Node 18+ (uses `fetch` and `AbortController` natively).

## Authenticate

You need an API key from the [Acme dashboard](https://app.acmeworkflow.example/settings/api-keys). Treat it as a secret — never commit to source control.

```typescript
import { AcmeClient } from "@acme/sdk";

const acme = new AcmeClient({
  apiKey: process.env.ACME_API_KEY!,
});
```

## Common operations

### List workflows

```typescript
const { items, nextCursor } = await acme.workflows.list({ limit: 50 });
```

Cursor pagination — the `nextCursor` from one call becomes the `cursor` argument of the next.

### Trigger a run

```typescript
const run = await acme.workflows.triggerRun("wf_abc123", {
  userId: "user_xyz",
  metadata: { source: "api" },
});
console.log(run.status); // "queued"
```

Triggers are async — the `triggerRun` call returns once the run is queued, not when it completes. Poll `acme.workflows.getRun(run.id)` or subscribe to the GraphQL `workflowRunUpdated` subscription to track progress.

### Error handling

All errors throw `AcmeApiError` with `statusCode` and `responseBody`:

```typescript
import { AcmeApiError } from "@acme/sdk";

try {
  await acme.workflows.get("wf_does_not_exist");
} catch (err) {
  if (err instanceof AcmeApiError && err.statusCode === 404) {
    // handle not-found
  }
  throw err;
}
```

## Customization

### Timeout

```typescript
const acme = new AcmeClient({ apiKey: "...", timeoutMs: 5000 });
```

### Custom fetch

For tests or proxied environments:

```typescript
const acme = new AcmeClient({
  apiKey: "...",
  fetchImpl: myCustomFetch,
});
```

### Custom base URL

For staging / on-prem:

```typescript
const acme = new AcmeClient({
  apiKey: "...",
  baseUrl: "https://api.staging.acmeworkflow.example/v1",
});
```

## Retry policy

The SDK does not retry by default. To enable retries, wrap calls in your own retry library (e.g. `p-retry`). Auto-retry on 5xx is on the roadmap for v2.4.
