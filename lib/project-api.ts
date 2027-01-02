import { clerkClient } from "@clerk/nextjs/server";

import { isProjectRoomId } from "@/lib/project-id";

export async function readProjectOwnerId(request: Request) {
  const clerk = await clerkClient();
  const session = await clerk.authenticateRequest(request, { acceptsToken: "session_token" });
  const identity = session.toAuth();
  return identity?.isAuthenticated ? identity.userId : null;
}

async function readProjectBody(request: Request) {
  try {
    const text = await request.text();
    const body: unknown = text === "" ? {} : JSON.parse(text);

    return typeof body === "object" && body !== null && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

function parseProjectName(body: object, defaultName?: string) {
  if (!("name" in body)) return defaultName ?? null;
  if (typeof body.name !== "string") return null;

  const name = body.name.trim();
  return name && !name.includes("\0") ? name : null;
}

export async function readProjectName(request: Request) {
  const body = await readProjectBody(request);
  return body && parseProjectName(body);
}

export async function readNewProject(request: Request) {
  const body = await readProjectBody(request);
  if (!body) return null;

  const name = parseProjectName(body, "Untitled Project");
  if (!name) return null;
  if (!("id" in body)) return { name };
  return isProjectRoomId(body.id) ? { name, id: body.id } : null;
}

export function projectApiError(status: number, error: string) {
  return Response.json({ error }, { status });
}
