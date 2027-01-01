# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Authentication

## Current Goal

- Protect the editor and other app routes with Clerk and add the sign-in,
  sign-up, and account flows.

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

## In Progress

- Verification of the authenticated editor and account menu requires a signed-in
  Clerk session.

## Next Up

- Verify account creation, the signed-in redirect to `/editor`, and the account
  menu and logout with a development account.

## Open Questions

- Project creation behavior is deferred. Show New project as a disabled
  placeholder until a later feature defines that flow.

## Architecture Decisions

- The root proxy requires a Clerk session for app routes by default. The
  configured sign-in and sign-up paths, including their nested steps, are public.

## Session Notes

- Keep the Clerk development keys in the ignored `.env.local` next to
  Outline's `package.json` so Next.js loads them.
- Future editor screens can render canvas content inside the shared editor
  shell.
