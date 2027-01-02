# Prisma 8 in Outline

Outline uses PostgreSQL 15 or newer. Set `DATABASE_URL` in the process
environment or in an ignored `.env.local` or `.env` file. Use a direct or
pooled PostgreSQL TCP URL for the app and a direct connection when applying
migrations. The Prisma CLI checks the process environment first, then
`.env.local`, then `.env`.

## Set up the database

After installing dependencies and setting `DATABASE_URL`, apply the checked-in
migrations and verify the schema:

```bash
npx prisma db migrate
npx prisma db verify
```

## Change the schema

1. Edit the models in [prisma/models](prisma/models/).
2. Run `npm run contract:emit` to regenerate the contract and TypeScript declarations.
3. Run `npx prisma migration plan --name <name>` to generate the migration.
4. Review the migration in `migrations/app/`, then run `npx prisma db migrate`.
5. Commit the schema, emitted contract, and migration files together.

## Query projects

Import the shared PostgreSQL client from [`lib/prisma.ts`](lib/prisma.ts) in
server code. Use the signed-in Clerk user's ID when querying owned projects.

```typescript
import { prisma } from "@/lib/prisma";

const projects = await prisma.orm.public.Project.where({ ownerId }).all();
```

[`prisma.config.ts`](prisma.config.ts) points the CLI to the schema and to the
generated contract files under `src/prisma/`.
