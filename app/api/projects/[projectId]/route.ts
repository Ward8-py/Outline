import { prisma } from "@/lib/prisma";
import { projectApiError, readProjectName, readProjectOwnerId } from "@/lib/project-api";
import { parseProjectId } from "@/lib/project-id";

async function projectMutationError(id: string) {
  const project = await prisma.orm.public.Project.where({ id }).select("id").first();
  return project ? projectApiError(403, "Forbidden") : projectApiError(404, "Project not found");
}

export async function PATCH(request: Request, context: RouteContext<"/api/projects/[projectId]">) {
  const ownerId = await readProjectOwnerId(request);
  if (!ownerId) return projectApiError(401, "Unauthorized");

  const id = parseProjectId((await context.params).projectId);
  if (!id) return projectApiError(400, "Invalid project ID");

  const name = await readProjectName(request);
  if (name === null) return projectApiError(400, "Expected a non-empty project name in a JSON object");

  const [project] = await prisma.orm.public.Project.where({ id, ownerId }).updateAll({ name });
  return project ? Response.json(project) : projectMutationError(id);
}

export async function DELETE(request: Request, context: RouteContext<"/api/projects/[projectId]">) {
  const ownerId = await readProjectOwnerId(request);
  if (!ownerId) return projectApiError(401, "Unauthorized");

  const id = parseProjectId((await context.params).projectId);
  if (!id) return projectApiError(400, "Invalid project ID");

  const deleted = await prisma.orm.public.Project.where({ id, ownerId }).deleteAndCount();
  return deleted ? new Response(null, { status: 204 }) : projectMutationError(id);
}
