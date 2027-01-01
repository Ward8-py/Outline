import { useRef, useState, useTransition } from "react";

export interface Project {
  id: string;
  name: string;
  ownership: "owned" | "shared";
}

type ProjectDialog =
  | { kind: "create" }
  | { kind: "rename" | "delete"; project: Project };

const mockProjects: Project[] = [
  { id: "order-pipeline", name: "Order Pipeline", ownership: "owned" },
  { id: "event-platform", name: "Event Platform", ownership: "shared" },
];

export function useProjectDialogs() {
  const [projects, setProjects] = useState(mockProjects);
  const [dialog, setDialog] = useState<ProjectDialog | null>(null);
  const [name, setName] = useState("");
  const [isPending, startTransition] = useTransition();
  const triggerRef = useRef<HTMLButtonElement>(null);

  const trimmedName = name.trim();
  const slug = trimmedName
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{Mark}/gu, "")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-|-$/g, "");
  const canSubmit =
    dialog !== null &&
    (dialog.kind === "delete" ||
      (trimmedName.length > 0 && (dialog.kind !== "create" || slug.length > 0)));

  function openDialog(nextDialog: ProjectDialog, trigger: HTMLButtonElement) {
    if (nextDialog.kind !== "create" && nextDialog.project.ownership !== "owned") {
      return;
    }

    triggerRef.current = trigger;
    setName(nextDialog.kind === "rename" ? nextDialog.project.name : "");
    setDialog(nextDialog);
  }

  function closeDialog() {
    if (!isPending) setDialog(null);
  }

  function submitDialog() {
    if (!dialog || !canSubmit || isPending) return;

    startTransition(() => {
      switch (dialog.kind) {
        case "create": {
          const project: Project = {
            id: crypto.randomUUID(),
            name: trimmedName,
            ownership: "owned",
          };
          setProjects((current) => [...current, project]);
          break;
        }
        case "rename":
          setProjects((current) =>
            current.map((project) =>
              project.id === dialog.project.id ? { ...project, name: trimmedName } : project,
            ),
          );
          break;
        case "delete":
          setProjects((current) =>
            current.filter((project) => project.id !== dialog.project.id),
          );
          break;
      }

      setDialog(null);
    });
  }

  return {
    projects,
    dialog,
    name,
    setName,
    slug,
    isPending,
    canSubmit,
    triggerRef,
    openDialog,
    closeDialog,
    submitDialog,
  };
}
