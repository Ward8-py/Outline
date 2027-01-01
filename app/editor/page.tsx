import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";

import { EditorShell } from "@/components/editor/editor-shell";
import { readEditorProjects } from "@/lib/projects";

async function ProtectedEditor() {
  const { userId } = await auth.protect();
  const projects = await readEditorProjects(userId);
  return <EditorShell {...projects} />;
}

export default function EditorPage() {
  return (
    <Suspense>
      <ProtectedEditor />
    </Suspense>
  );
}
