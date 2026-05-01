# @egt/api-types

Shared types, Zod schemas, and a typed HTTP client for the EGT Service API.

This package is the contract between `egt-api` (backend) and `egt-web` (frontend). The backend team owns the package; the frontend consumes it.

## Install

The package is published to GitHub Packages. Consumers need an `.npmrc` with:

```
@egt:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Then:

```bash
npm install @egt/api-types
```

## Use

### Validate a request body on the server

```ts
import { CreateCustomerRequestSchema } from "@egt/api-types";

const body = CreateCustomerRequestSchema.parse(await request.json());
```

### Call the API from the browser

```ts
import { createApiClient } from "@egt/api-types";

const api = createApiClient({
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL!,
  getAccessToken: () => authStore.token,
  onUnauthorized: () => authStore.refresh(),
});

const { data, error } = await api.customers.list();
```

## Publish (backend team only)

```bash
npm version patch   # or minor / major
npm publish
```

CI should publish on tags pushed to `main`.

## Local development (without GitHub Packages)

Turbopack on Windows doesn't follow npm's `file:` symlink for sibling packages, so for local dev across `egt-api`, `egt-web`, and this package we use a tarball.

After making changes here:

```bash
# from egt-api-types/
npm run pack:local         # builds + creates egt-api-types-X.Y.Z.tgz

# in egt-api/ AND egt-web/
npm install ../egt-api-types/egt-api-types-0.1.0.tgz
```

Once GitHub Packages is set up, consumers can switch to:

```bash
npm install @egt/api-types
```

## What lives here

- `enums.ts` — Zod enums mirroring Prisma enums (hand-maintained).
- `schemas/` — request/response schemas per resource.
- `client.ts` — `createApiClient(opts)`: typed methods for every endpoint, with token attachment and 401-retry built in.

## What does NOT live here

- Prisma models or generated types.
- Server-only logic (auth, validation libraries, db calls).
