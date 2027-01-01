import { UserButton } from "@clerk/nextjs";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import type { Ref } from "react";

import { Button } from "@/components/ui/button";

interface EditorNavbarProps {
  isSidebarOpen: boolean;
  sidebarId: string;
  onToggleSidebar: () => void;
  toggleRef: Ref<HTMLButtonElement>;
}

export function EditorNavbar({
  isSidebarOpen,
  sidebarId,
  onToggleSidebar,
  toggleRef,
}: EditorNavbarProps) {
  const SidebarIcon = isSidebarOpen ? PanelLeftClose : PanelLeftOpen;

  return (
    <header className="grid h-14 shrink-0 grid-cols-3 items-center border-b border-surface-border bg-surface px-3">
      <div>
        <Button
          ref={toggleRef}
          type="button"
          variant="ghost"
          size="icon"
          className="rounded-xl text-copy-secondary"
          aria-label={isSidebarOpen ? "Close projects" : "Open projects"}
          aria-expanded={isSidebarOpen}
          aria-controls={sidebarId}
          onClick={onToggleSidebar}
        >
          <SidebarIcon className="size-5" aria-hidden="true" />
        </Button>
      </div>
      <div className="text-center text-sm font-medium">Outline</div>
      <div className="flex justify-end">
        <UserButton />
      </div>
    </header>
  );
}
