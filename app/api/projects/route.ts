import { prisma } from "@/lib/prisma";
import { projectApiError, readProjectName, readProjectOwnerId } from "@/lib/project-api";

export async function GET(request: Request) {
  const ownerId = await readProjectOwnerId(request);
  if (!ownerId) return projectApiError(401, "Unauthorized");

  const projects = await prisma.orm.public.Project
    .where({ ownerId })
    .orderBy([(project) => project.createdAt.desc(), (project) => project.id.desc()])
    .all();

  return Response.json(projects);
}

export async function POST(request: Request) {
  const ownerId = await readProjectOwnerId(request);
  if (!ownerId) return projectApiError(401, "Unauthorized");

  const name = await readProjectName(request, "Untitled Project");
  if (name === null) return projectApiError(400, "Expected a non-empty project name in a JSON object");

  const project = await prisma.orm.public.Project.create({ name, ownerId });
  return Response.json(project, { status: 201 });
}
