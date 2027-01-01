const legacyProjectId = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const roomId = /^[\p{Letter}\p{Number}]+(?:-[\p{Letter}\p{Number}]+)*-[0-9a-f]{12}$/u;
const maxSlugLength = 60;

export function slugifyProjectName(name: string) {
  const slug = name
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{Mark}/gu, "")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-|-$/g, "");

  return Array.from(slug).slice(0, maxSlugLength).join("").replace(/-$/, "");
}

export function isProjectRoomId(id: unknown): id is string {
  return typeof id === "string" && id === id.toLowerCase() &&
    Array.from(id).length <= maxSlugLength + 13 && roomId.test(id);
}

export function parseProjectId(id: string) {
  if (legacyProjectId.test(id)) return id.toLowerCase();
  return isProjectRoomId(id) ? id : null;
}

export function projectWorkspacePath(id: string) {
  return `/editor/${encodeURIComponent(id)}`;
}
