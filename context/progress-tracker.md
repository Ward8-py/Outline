# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Editor home API wiring complete

## Current Goal

- Load owned and shared projects on the editor server and use the project API
  for create, rename, and delete.

## Completed

- [01 Design System](feature-specs/01-design-system.md)
  - Installed all seven shadcn/ui primitives and Lucide React. Applied
    Outline's dark palette and Geist typography.
  - Verified component imports, `cn()` class merging, keyboard interactions,
    and dark styling at narrow and wide viewport sizes.

- [02 Editor](feature-specs/02-editor.md)
  - Mounted the fixed-height navbar and floating Projects sidebar on the home
    route. Both tabs show empty states, with a disabled New project button
    below them.
  - Added reusable dialog content with a title, description, and footer
    actions styled with the existing color tokens.
  - Passed lint and the production build, including TypeScript. Verified both
    close controls, keyboard tab selection, and stable canvas bounds in Edge
    at 320px and 1280px.

- [03 Auth](feature-specs/03-auth.md)
  - Wrapped the root layout in ClerkProvider with the Clerk dark theme and
    Outline's CSS color variables. Added shared responsive sign-in and sign-up
    pages using Clerk's built-in forms.
  - Added default route protection in the root proxy, moved the editor shell
    to `/editor`, and added Clerk's account button to the editor navbar.
  - Matched absolute and path-only Clerk auth URLs by pathname in the proxy,
    including trailing slashes and nested auth steps.
  - Resolved relative Clerk URLs from the app root for public-route matching
    and signed-out redirects. Run `npm run test:auth` after `npm run build` to
    check the built proxy's public auth pages and protected routes.
  - Passed lint and the production build. Production HTTP checks with local
    fixture keys verified the signed-out redirect, default route protection,
    and public access to both auth pages and their nested paths.
  - Verified the running app with the Clerk development instance. Both forms
    render at narrow and wide viewport sizes, and signed-out visits to `/`
    and `/editor` reach `/sign-in`.
  - Matched Clerk text and buttons to Outline's Geist Sans token and
    monospace content to its Geist Mono token.
  - Refined both auth screens with top-aligned Outline branding, a clearer
    tagline and feature list, and a compact Clerk form.

- [04 Project Dialogs & Editor Home](feature-specs/04-project-dialogs.md)
  - Added the centered `/editor` home and wired both New Project buttons to
    the Create Project dialog with a live slug preview.
  - Added owned project actions for renaming with a prefilled, focused input
    and Enter submission, and deleting with a destructive confirmation.
    Shared projects have no management actions.
  - Improved contrast with white dialog headings and project name text, plus
    a white Create Project label on a dark cyan button.
  - Added a mobile sidebar scrim that closes the sidebar on outside taps.
  - Verified the mock flows in isolated Edge browser checks at 320px and
    1280px, including cancellation, keyboard focus, and reset on reload.
    Verified the production `/editor` redirect for signed-out requests.
  - Passed the production build and TypeScript. Editor lint passed with zero
    warnings. Repository-wide lint reported one warning in an existing Clerk
    skill template and zero errors.

- [05 Prisma Schema and Data Layer](feature-specs/05-prisma.md)
  - Added `Project` and `ProjectCollaborator` with Clerk ownership, the project
    status enum, timestamps, indexes, and cascading collaborator deletion.
  - Emitted the typed Prisma 8 contract and added the development-cached
    client in `lib/prisma.ts`.
  - Applied `20270101T2103_initial_projects` to the configured Prisma Postgres
    database. `prisma db verify` confirmed the schema matches the contract,
    and `prisma migration status` reported up to date.
  - Verified singleton reuse on reload, project defaults and timestamp updates,
    collaborator uniqueness, relation queries, and cascading deletion on an
    isolated PostgreSQL instance. The production build and all nine auth proxy
    tests passed. A clean checkout passed lint. The local workspace reported
    one existing Clerk template warning.

- [06 Project APIs](feature-specs/06-project-apis.md)
  - Added `GET` and `POST` at `/api/projects` and `PATCH` and `DELETE` at
    `/api/projects/[projectId]`. Project lists show the signed-in user's owned
    projects, newest first.
  - Project creation uses the Clerk user ID, defaults a missing name to
    `Untitled Project`, and uses the schema's UUIDv7 IDs.
  - Writes match both project ID and owner ID. The API returns JSON `401` for
    signed-out requests, `403` for non-owner writes, `400` for invalid input,
    and `404` for a missing project.
  - Passed the production build, all ten auth proxy tests, and 29 HTTP checks
    against isolated PostgreSQL with two test identities. The HTTP checks
    covered cookie and bearer sessions, list isolation, the full project
    lifecycle, and collaborator deletion. Lint passed with one existing Clerk
    template warning.

- [07 Wire Editor Home](feature-specs/07-wire-editor-home.md)
  - Load owned and shared projects on the server for `/editor` and project
    workspaces. Both sidebar lists link to accessible workspaces.
  - Use `useProjectActions` for the create, rename, and delete dialogs. A new
    project's room ID preview becomes its saved ID and workspace URL. Rename
    refreshes the editor. Deleting the active workspace returns to `/editor`.
  - Verified the migration on isolated PostgreSQL with existing UUID projects
    and collaborator links. Verified server-rendered lists and all three
    mutations in Edge with a local Clerk fixture. The production build and
    all ten auth proxy tests passed. Lint reported one existing Clerk template
    warning and zero errors.
  - Decode workspace URL segments before validating project IDs so projects
    with non-ASCII slugs open from their encoded URLs.

## In Progress

- Verification of the authenticated editor and account menu requires a signed-in
  Clerk session.

## Next Up

- Verify account creation, the signed-in redirect to `/editor`, and the account
  menu and logout with a development account.

## Architecture Decisions

- The root proxy requires a Clerk session for app routes by default. The
  configured sign-in and sign-up paths, including their nested steps, are public.
- Project API handlers verify Clerk sessions directly so signed-out API requests
  receive a JSON `401` even during browser navigation.
- The editor server sends sidebar summaries for owned projects and projects
  shared with a verified Clerk email. Workspace access uses the same lists.
- **Prisma 8 spec adjustment:** Use the Prisma 8 PostgreSQL runtime with a
  direct or pooled TCP URL. Hosted Accelerate and `@prisma/adapter-pg` are
  Prisma 7 integrations. Emit the typed contract and use Prisma 8 migration
  commands. The schema and singleton keep their specified paths.
- Collaborators use `(projectId, email)` as their primary key, which enforces
  uniqueness without a separate ID. `canvasJsonPath` is nullable until the
  first canvas snapshot is stored.

## Session Notes

- Keep the Clerk development keys in the ignored `.env.local` next to
  Outline's `package.json` so Next.js loads them.
- Future editor screens can render canvas content inside the shared editor
  shell.
- Prisma CLI commands read `DATABASE_URL` from the process, `.env.local`, or
  `.env`, in that order. Run `npm run contract:emit` after editing the schema,
  `npx prisma migration plan --name <name>` to generate a migration, and
  `npx prisma db migrate` to apply it. See the [Prisma setup guide](../prisma-8.md).
