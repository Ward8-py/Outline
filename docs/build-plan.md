# Outline build plan

## 1. Build the shared workspace

The first milestone is a working flow from a prompt to a shared diagram to a
downloadable Markdown specification. Build it in small, testable steps.

| Step | Initial tools | Verification |
| --- | --- | --- |
| Create a project | Next.js, TypeScript, Tailwind CSS, Clerk, Prisma, PostgreSQL | The owner can reopen a project. A user without access cannot open it. |
| Edit a diagram together | React Flow, Liveblocks | An invited collaborator can rename a node and the owner sees the change. |
| Generate a diagram | Trigger.dev, Gemini | A prompt produces connected nodes that both users can edit. |
| Export a specification | Gemini, Vercel Blob | The downloaded Markdown reflects the latest edit. |

Record the commit that passes the complete workflow so later changes have a
clear point of comparison.

## 2. Define the first release

Use the working app to plan a real feature. Record where the workflow falls
short and choose the smallest improvement that solves an observed problem.
Agree on the scope before implementation. Keep the new behavior and its tests
together so a reviewer can see what changed.

## 3. Revisit the stack

Evaluate each proposed replacement against a concrete goal, such as reducing
the number of accounts needed to run the project locally. Record the original
constraint, alternatives, tradeoffs, and a before-and-after check in an
architecture decision record. Document migration steps alongside each change.
Keep existing tools where a replacement offers no clear benefit.
