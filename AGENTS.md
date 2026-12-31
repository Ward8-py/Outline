# Working on Outline

Outline is a visual workspace for developers to design software systems and
turn their decisions into specifications a coding agent can use. The project
is in planning. The license and first release scope are still open. Follow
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
- Run the checks defined by the project. Until the app exists, review
  documentation for accuracy and run `git diff --cached --check` after staging.
  Record any checks you could not run and why.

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
