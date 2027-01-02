import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { EditorShell } from "@/components/editor/editor-shell";
import { parseProjectId } from "@/lib/project-id";
import { readEditorProjects } from "@/lib/projects";

async function ProjectWorkspace({ params }: PageProps<"/editor/[projectId]">) {
  const { userId } = await auth.protect();
  const { projectId: routeProjectId } = await params;
  let decodedProjectId: string;

  try {
    decodedProjectId = decodeURIComponent(routeProjectId);
  } catch {
    notFound();
  }

  const projectId = parseProjectId(decodedProjectId);
  if (!projectId) notFound();

  const projects = await readEditorProjects(userId);
  const activeProject = projects.ownedProjects.find(({ id }) => id === projectId)
    ?? projects.sharedProjects.find(({ id }) => id === projectId);
  if (!activeProject) notFound();

  return (
    <EditorShell {...projects} activeProjectId={projectId}>
      <h1 className="break-words px-6 py-4 text-xl font-semibold">{activeProject.name}</h1>
    </EditorShell>
  );
}

export default function ProjectWorkspacePage(props: PageProps<"/editor/[projectId]">) {
  return (
    <Suspense>
      <ProjectWorkspace {...props} />
    </Suspense>
  );
}
