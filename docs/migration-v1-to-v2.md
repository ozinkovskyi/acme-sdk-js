# Migration: v1 → v2

The v2 SDK targets api-gateway v1.x. v1 of the SDK targeted the legacy `/api/*` endpoints which are now removed.

## Breaking changes

### 1. Import shape

**v1:**
```javascript
const acme = require("acme-sdk");
const client = new acme.Client({ ... });
```

**v2:**
```javascript
import { AcmeClient } from "@acme/sdk";
const client = new AcmeClient({ ... });
```

ESM-only. If you need CommonJS, use a bundler (esbuild, tsup, etc).

### 2. Renamed operations

| v1 | v2 |
|---|---|
| `client.workflow.list()` | `client.workflows.list()` |
| `client.workflow.runs.create()` | `client.workflows.triggerRun()` |
| `client.user.get()` | `client.users.getMe()` |
| `client.subscription.current()` | `client.billing.getMySubscription()` |

### 3. Removed: callback-style API

v1 supported both promise + callback styles. v2 is promise-only.

```typescript
// Old (no longer supported):
client.workflow.list((err, result) => {...});

// New:
const result = await client.workflows.list();
```

### 4. Error type

`AcmeApiError` replaces the loose `Error` thrown by v1. The status code is now first-class:

```typescript
// v1:
err.response?.statusCode

// v2:
err.statusCode   // typed as `number`
```

## What didn't change

- API endpoint paths (gateway is stable).
- Authentication (still `Authorization: Bearer <apikey>`).
- Pagination shape (`cursor` + `nextCursor`).

## Migration checklist

- [ ] Switch from `acme-sdk` to `@acme/sdk` in package.json.
- [ ] Update imports.
- [ ] Rename method calls.
- [ ] Update error handling to use `AcmeApiError`.
- [ ] Replace any callback usages with `await`.
- [ ] Run your tests against the v2 SDK before deploying.
