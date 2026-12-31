# Working on Outline

Outline is a visual workspace for developers to design software systems and
turn their decisions into specifications a coding agent can use. The license
and first release scope are still open. Follow
the [build plan](docs/build-plan.md) for the initial stack and order of work.

## Before every task

1. Read this file and any instructions in the directories you will change.
   Check `git status --short --branch` and inspect the relevant files.
   Preserve work already in progress.
2. State the intended outcome, the scope of the change, and how you will
   verify it. Use the existing issue or spec when one is available.
3. If you have an idea beyond the requested work, explain the user benefit,
   the tradeoff, and the smallest way to try it. Keep it separate from the
   current change until the maintainer agrees. Continue the agreed work.
4. Update this file when an agreed decision changes how future tasks should
   be done. Keep one shared guide and put task history in Git and issues.

## Implementation and review

- Work in small changes with observable acceptance criteria. For a feature,
  describe one successful user flow and a relevant failure case.
- Use original code, copy, and design. Credit references in the README and
  check licenses before incorporating third-party material.
- Keep secrets, raw debug logs, private prompts, and local editor or agent
  caches out of commits. Use placeholders in configuration examples.
- Add tests for changed behavior. For a bug, reproduce it first and include
  a regression test where practical. For UI work, check the affected flow
  with a keyboard and at narrow and wide viewport sizes.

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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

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
