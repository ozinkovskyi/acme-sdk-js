# @acme/sdk

Official JavaScript/TypeScript client SDK for the [Acme Workflow](https://github.com/ozinkovskyi/acme-docs) platform.

## Installation

```bash
npm install @acme/sdk
# or
pnpm add @acme/sdk
```

## Quickstart

```typescript
import { AcmeClient } from "@acme/sdk";

const acme = new AcmeClient({
  apiKey: process.env.ACME_API_KEY!,
  // baseUrl defaults to https://api.acmeworkflow.example/v1
});

const workflows = await acme.workflows.list({ limit: 50 });
console.log(workflows.items);

const run = await acme.workflows.triggerRun("wf_abc123", { userId: "user_xyz" });
console.log(run.id, run.status);
```

## Type safety

All operations are typed against the api-gateway's [`openapi.yaml`](https://github.com/ozinkovskyi/acme-api-gateway/blob/main/openapi.yaml). When the gateway ships a new minor version, this SDK regenerates types and releases a matching minor.

## Docs

- [Getting started](./docs/getting-started.md)
- [Migration v1 → v2](./docs/migration-v1-to-v2.md)

Sibling: [acme-sdk-python](https://github.com/ozinkovskyi/acme-sdk-python) — same surface, Python.
