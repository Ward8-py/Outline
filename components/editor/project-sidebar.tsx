import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectSidebar({ id, isOpen, onClose }: ProjectSidebarProps) {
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
        <TabsContent value="mine" className="px-2 py-8 text-center text-copy-muted">
          No projects yet.
        </TabsContent>
        <TabsContent value="shared" className="px-2 py-8 text-center text-copy-muted">
          No shared projects yet.
        </TabsContent>
      </Tabs>

      <div className="border-t border-surface-border p-4">
        <Button type="button" className="w-full rounded-xl" disabled>
          <Plus className="size-5" aria-hidden="true" />
          New project
        </Button>
      </div>
    </aside>
  );
}
