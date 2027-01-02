"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";

import { projectWorkspacePath, slugifyProjectName } from "@/lib/project-id";
import type { ProjectSummary } from "@/lib/projects";

type ProjectDialog =
  | { kind: "create" }
  | { kind: "rename" | "delete"; project: ProjectSummary };

function createRoomSuffix() {
  return crypto.randomUUID().replaceAll("-", "").slice(0, 12);
}

export function useProjectActions(activeProjectId?: string) {
  const router = useRouter();
  const [dialog, setDialog] = useState<ProjectDialog | null>(null);
  const [name, setName] = useState("");
  const [suffix, setSuffix] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const submissionInFlight = useRef(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const trimmedName = name.trim();
  const slug = dialog?.kind === "create" ? slugifyProjectName(trimmedName) : "";
  const roomId = slug ? `${slug}-${suffix}` : "";
  const canSubmit = dialog !== null && (
    dialog.kind === "delete" ||
    (trimmedName.length > 0 && (dialog.kind !== "create" || roomId.length > 0))
  );

  function openDialog(nextDialog: ProjectDialog, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    if (nextDialog.kind === "create") setSuffix(createRoomSuffix());
    setError(null);
    setName(nextDialog.kind === "rename" ? nextDialog.project.name : "");
    setDialog(nextDialog);
  }

  function closeDialog() {
    if (!isPending && !submissionInFlight.current) setDialog(null);
  }

  function submitDialog() {
    if (!dialog || !canSubmit || isPending || submissionInFlight.current) return;

    const url = dialog.kind === "create"
      ? "/api/projects"
      : `/api/projects/${encodeURIComponent(dialog.project.id)}`;
    const method = dialog.kind === "create" ? "POST" : dialog.kind === "rename" ? "PATCH" : "DELETE";
    const input = dialog.kind === "create" ? { id: roomId, name: trimmedName } : { name: trimmedName };

    submissionInFlight.current = true;
    setError(null);
    startTransition(async () => {
      try {
        const response = await fetch(url, {
          method,
          ...(method === "DELETE" ? {} : {
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(input),
          }),
        });

        if (!response.ok) {
          const result: unknown = await response.json().catch(() => null);
          if (dialog.kind === "create" && response.status === 409) {
            setSuffix(createRoomSuffix());
          }
          if (typeof result === "object" && result !== null && "error" in result && typeof result.error === "string") {
            setError(result.error);
            return;
          }
          throw new Error("Project request failed");
        }

        if (dialog.kind === "delete") triggerRef.current = null;
        setDialog(null);
        if (dialog.kind === "create") {
          router.push(projectWorkspacePath(roomId));
        } else if (dialog.kind === "delete" && dialog.project.id === activeProjectId) {
          router.replace("/editor");
        } else {
          router.refresh();
        }
      } catch {
        setError("Could not save your change. Try again.");
      } finally {
        submissionInFlight.current = false;
      }
    });
  }

  return {
    dialog,
    name,
    setName,
    roomId,
    error,
    isPending,
    canSubmit,
    triggerRef,
    openDialog,
    closeDialog,
    submitDialog,
  };
}
