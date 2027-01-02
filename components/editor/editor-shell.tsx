"use client";

import { Plus } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectDialogs } from "@/components/editor/project-dialogs";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { Button } from "@/components/ui/button";
import { useProjectActions } from "@/hooks/use-project-actions";
import type { ProjectSummary } from "@/lib/projects";

interface EditorShellProps {
  children?: ReactNode;
  ownedProjects: ProjectSummary[];
  sharedProjects: ProjectSummary[];
  activeProjectId?: string;
}

export function EditorShell({ children, ownedProjects, sharedProjects, activeProjectId }: EditorShellProps) {
  const sidebarId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const projectActions = useProjectActions(activeProjectId);

  function closeSidebar() {
    setSidebarOpen(false);
    toggleRef.current?.focus();
  }

  function openCreateDialog(trigger: HTMLButtonElement) {
    projectActions.openDialog({ kind: "create" }, trigger);
  }

  function restoreDialogFocus() {
    const trigger = projectActions.triggerRef.current;
    if (trigger?.isConnected) {
      trigger.focus();
    } else {
      toggleRef.current?.focus();
    }
  }

  return (
    <div className="flex h-dvh flex-col">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        sidebarId={sidebarId}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
        toggleRef={toggleRef}
      />
      <div className="relative isolate flex min-h-0 flex-1 overflow-clip">
        {isSidebarOpen && (
          <button
            type="button"
            tabIndex={-1}
            aria-label="Dismiss projects sidebar"
            className="absolute inset-0 z-0 bg-base/75 md:hidden"
            onClick={closeSidebar}
          />
        )}
        <ProjectSidebar
          id={sidebarId}
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
          ownedProjects={ownedProjects}
          sharedProjects={sharedProjects}
          activeProjectId={activeProjectId}
          onCreate={openCreateDialog}
          onRename={(project, trigger) =>
            projectActions.openDialog({ kind: "rename", project }, trigger)
          }
          onDelete={(project, trigger) =>
            projectActions.openDialog({ kind: "delete", project }, trigger)
          }
        />
        <main className="min-w-0 flex-1 bg-base">
          {children ?? (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
              <h1 className="text-xl font-semibold sm:text-2xl">
                Create a project or open an existing one
              </h1>
              <p className="text-sm text-copy-muted">
                Start a new architecture workspace, or choose a project from the sidebar.
              </p>
              <Button
                type="button"
                className="mt-2 rounded-xl"
                onClick={(event) => openCreateDialog(event.currentTarget)}
              >
                <Plus className="size-5" aria-hidden="true" />
                New Project
              </Button>
            </div>
          )}
        </main>
      </div>
      <ProjectDialogs controller={projectActions} restoreFocus={restoreDialogFocus} />
    </div>
  );
}
