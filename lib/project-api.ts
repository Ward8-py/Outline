import { clerkClient } from "@clerk/nextjs/server";

export async function readProjectOwnerId(request: Request) {
  const clerk = await clerkClient();
  const session = await clerk.authenticateRequest(request, { acceptsToken: "session_token" });
  const identity = session.toAuth();
  return identity?.isAuthenticated ? identity.userId : null;
}

export async function readProjectName(request: Request, defaultName?: string) {
  try {
    const text = await request.text();
    const body: unknown = text === "" ? {} : JSON.parse(text);

    if (typeof body !== "object" || body === null || Array.isArray(body)) return null;
    if (!("name" in body)) return defaultName ?? null;
    if (typeof body.name !== "string") return null;

    const name = body.name.trim();
    return name && !name.includes("\0") ? name : null;
  } catch {
    return null;
  }
}

export function projectApiError(status: number, error: string) {
  return Response.json({ error }, { status });
}
