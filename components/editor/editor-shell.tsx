"use client";

import { useId, useRef, useState, type ReactNode } from "react";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";

interface EditorShellProps {
  children?: ReactNode;
}

export function EditorShell({ children }: EditorShellProps) {
  const sidebarId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  function closeSidebar() {
    setSidebarOpen(false);
    toggleRef.current?.focus();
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
        <ProjectSidebar id={sidebarId} isOpen={isSidebarOpen} onClose={closeSidebar} />
        <main className="min-w-0 flex-1 bg-base">{children}</main>
      </div>
    </div>
  );
}
