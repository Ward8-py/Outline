import { Pencil, Plus, Trash2, X } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projectWorkspacePath } from "@/lib/project-id";
import type { ProjectSummary } from "@/lib/projects";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  ownedProjects: ProjectSummary[];
  sharedProjects: ProjectSummary[];
  activeProjectId?: string;
  onCreate: (trigger: HTMLButtonElement) => void;
  onRename: (project: ProjectSummary, trigger: HTMLButtonElement) => void;
  onDelete: (project: ProjectSummary, trigger: HTMLButtonElement) => void;
}

export function ProjectSidebar({
  id,
  isOpen,
  onClose,
  ownedProjects,
  sharedProjects,
  activeProjectId,
  onCreate,
  onRename,
  onDelete,
}: ProjectSidebarProps) {
  return (
    <aside
      id={id}
      aria-labelledby={`${id}-heading`}
      inert={!isOpen}
      className={cn(
        "absolute inset-y-3 left-3 z-10 flex w-72 max-w-[calc(100%-1.5rem)] flex-col overflow-y-auto rounded-2xl border border-surface-border bg-surface/95 shadow-lg transition-transform duration-200 motion-reduce:transition-none",
        isOpen ? "translate-x-0" : "-translate-x-[calc(100%+2rem)]",
      )}
    >
      <header className="flex items-center justify-between gap-2 px-4 py-3">
        <h2 id={`${id}-heading`} className="text-sm font-semibold">
          Projects
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="rounded-xl text-copy-secondary"
          aria-label="Close projects sidebar"
          onClick={onClose}
        >
          <X className="size-5" aria-hidden="true" />
        </Button>
      </header>

      <Tabs defaultValue="mine" className="flex-1 px-4">
        <TabsList aria-label="Project lists" className="w-full rounded-xl">
          <TabsTrigger value="mine" className="rounded-xl">
            My projects
          </TabsTrigger>
          <TabsTrigger value="shared" className="rounded-xl">
            Shared
          </TabsTrigger>
        </TabsList>
        <TabsContent value="mine">
          <ProjectList
            projects={ownedProjects}
            activeProjectId={activeProjectId}
            emptyMessage="No projects yet."
            onRename={onRename}
            onDelete={onDelete}
          />
        </TabsContent>
        <TabsContent value="shared">
          <ProjectList
            projects={sharedProjects}
            activeProjectId={activeProjectId}
            emptyMessage="No shared projects yet."
          />
        </TabsContent>
      </Tabs>

      <div className="border-t border-surface-border p-4">
        <Button
          type="button"
          className="w-full rounded-xl"
          onClick={(event) => onCreate(event.currentTarget)}
        >
          <Plus className="size-5" aria-hidden="true" />
          New project
        </Button>
      </div>
    </aside>
  );
}

interface ProjectListProps extends Pick<ProjectSidebarProps, "activeProjectId"> {
  projects: ProjectSummary[];
  emptyMessage: string;
  onRename?: ProjectSidebarProps["onRename"];
  onDelete?: ProjectSidebarProps["onDelete"];
}

function ProjectList({ projects, activeProjectId, emptyMessage, onRename, onDelete }: ProjectListProps) {
  if (!projects.length) {
    return <p className="px-2 py-8 text-center text-copy-muted">{emptyMessage}</p>;
  }

  return (
    <ul className="space-y-1 py-2">
      {projects.map((project) => (
        <li key={project.id} className="flex min-h-10 items-center gap-1 rounded-xl bg-elevated px-2">
          <Link
            href={projectWorkspacePath(project.id)}
            aria-current={project.id === activeProjectId ? "page" : undefined}
            className="min-w-0 flex-1 truncate rounded-sm py-2 hover:text-brand aria-[current=page]:text-brand"
            title={project.name}
          >
            {project.name}
          </Link>
          {onRename && onDelete && (
            <>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-xl text-copy-secondary"
                aria-label={`Rename ${project.name}`}
                title="Rename project"
                onClick={(event) => onRename(project, event.currentTarget)}
              >
                <Pencil aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-xl text-copy-secondary"
                aria-label={`Delete ${project.name}`}
                title="Delete project"
                onClick={(event) => onDelete(project, event.currentTarget)}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
