import { prisma } from "@/lib/prisma";
import { projectApiError, readNewProject, readProjectOwnerId } from "@/lib/project-api";
import { readOwnedProjects } from "@/lib/projects";

export async function GET(request: Request) {
  const ownerId = await readProjectOwnerId(request);
  if (!ownerId) return projectApiError(401, "Unauthorized");

  return Response.json(await readOwnedProjects(ownerId));
}

export async function POST(request: Request) {
  const ownerId = await readProjectOwnerId(request);
  if (!ownerId) return projectApiError(401, "Unauthorized");

  const input = await readNewProject(request);
  if (!input) return projectApiError(400, "Expected a valid project name and optional room ID");

  try {
    const project = await prisma.orm.public.Project.create({ ...input, ownerId });
    return Response.json(project, { status: 201 });
  } catch (error) {
    if (input.id && await prisma.orm.public.Project.where({ id: input.id }).select("id").first()) {
      return projectApiError(409, "This room ID is already in use. Try creating the project again.");
    }
    throw error;
  }
}
