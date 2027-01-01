<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Application Building Context

Read the following files in order before implementing or making any architectural decision:

1. `context/project-overview.md` — product definition, goals, features, and scope
2. `context/architecture-context.md` — system structure, boundaries, storage model, and invariants
3. `context/ui-context.md` — theme, colors, typography, canvas design, and component conventions
4. `context/code-standards.md` — implementation rules and conventions
5. `context/ai-workflow-rules.md` — development workflow, scoping rules, and delivery approach
6. `context/progress-tracker.md` — current phase, completed work, open questions, and next steps

Update `context/progress-tracker.md` after each meaningful implementation change.

If implementation changes the architecture, scope, or standards documented in the context files, update the relevant file before continuing.

## Learn as we build

- Before each implementation, explain the problem in plain language, why it
  matters to Outline, and how the change fits into the existing system.
- As you work, introduce one concept at a time. Explain important decisions
  when you make them, including the tradeoff behind the chosen approach.
  Define unfamiliar terms the first time you use them.
- Trace one concrete example through the actual files and functions. Show
  what triggers the behavior, where data or state changes, and what the
  user sees. For a bug, explain the cause and how the fix prevents it.
- After each unit, point to the key code, explain what the checks prove,
  and give one quick experiment the maintainer can try with an expected
  result. Run verification yourself.
- Keep small changes brief. For larger features, explain each step as it
  happens instead of saving the entire walkthrough for the end.

## When to commit

- At the end of each task, check whether one working change is complete.
  Several prompts may contribute to a single commit. Finish debugging and
  related adjustments together.
- Before starting another feature, a refactor, or a migration, or ending a
  session, check for completed work that is ready to commit.
- For code changes, run `npm run lint`, `npm run build`, and relevant tests.
  For documentation, check accuracy and links. Review the staged diff for
  unrelated changes and secrets, then run `git diff --cached --check`.
- When the change is complete and checks pass, commit it locally without
  waiting for another prompt. Report the commit subject and short hash.
  If work is incomplete or checks fail, leave it uncommitted and explain
  what remains. Never include unrelated work or push without authorization.

## Git and GitHub

- Keep each commit focused on one reviewable outcome. Include related tests
  and documentation with the change. Stage specific paths and inspect
  `git diff --cached` before committing.
- Write Conventional Commit subjects in the imperative, such as
  `feat(canvas): connect two services` or `fix(export): preserve decision IDs`.
  Describe the change and its rationale. Keep learning notes and lesson
  references out of commit messages.
- Use short-lived branches for features and fixes. In a pull request,
  describe the user impact, link the relevant issue, list verification
  results, and show before-and-after screenshots for visual changes.
- Keep commits local unless publishing is authorized. Before the first
  public push, confirm the repository name, license, and author email.
- At handoff, summarize what changed, what passed, what remains open,
  and the commit ID when a commit was made.
