import { useId, type FormEvent } from "react";

import { EditorDialogContent } from "@/components/editor/editor-dialog-content";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { useProjectActions } from "@/hooks/use-project-actions";

interface ProjectDialogsProps {
  controller: ReturnType<typeof useProjectActions>;
  restoreFocus: () => void;
}

export function ProjectDialogs({ controller, restoreFocus }: ProjectDialogsProps) {
  const formId = useId();
  const nameId = useId();
  const { dialog, name, setName, roomId, error, canSubmit, isPending, closeDialog, submitDialog } =
    controller;
  const errorMessage = error && <p role="alert" className="text-sm text-destructive">{error}</p>;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitDialog();
  }

  const cancel = (
    <DialogClose asChild>
      <Button type="button" variant="outline" className="rounded-xl" disabled={isPending}>
        Cancel
      </Button>
    </DialogClose>
  );

  function handleCloseAutoFocus(event: Event) {
    event.preventDefault();
    restoreFocus();
  }

  return (
    <Dialog open={dialog !== null} onOpenChange={(open) => !open && closeDialog()}>
      {dialog?.kind === "delete" && (
        <EditorDialogContent
          title="Delete Project"
          description={`Delete “${dialog.project.name}”? This action cannot be undone.`}
          onCloseAutoFocus={handleCloseAutoFocus}
          footer={
            <>
              {cancel}
              <Button
                type="button"
                variant="destructive"
                className="rounded-xl"
                disabled={isPending}
                onClick={submitDialog}
              >
                Delete Project
              </Button>
            </>
          }
        >
          {errorMessage}
        </EditorDialogContent>
      )}

      {dialog && dialog.kind !== "delete" && (
        <EditorDialogContent
          title={dialog.kind === "create" ? "Create Project" : "Rename Project"}
          description={
            dialog.kind === "create"
              ? "Give your architecture workspace a name."
              : `Change the name of “${dialog.project.name}”.`
          }
          onCloseAutoFocus={handleCloseAutoFocus}
          footer={
            <>
              {cancel}
              <Button
                type="submit"
                form={formId}
                variant={dialog.kind === "create" ? "ghost" : "default"}
                className={
                  dialog.kind === "create"
                    ? "rounded-xl border-brand/50 bg-accent-dim text-copy-primary hover:bg-brand/20 disabled:opacity-70 dark:hover:bg-brand/20"
                    : "rounded-xl"
                }
                disabled={!canSubmit || isPending}
              >
                {dialog.kind === "create" ? "Create Project" : "Rename Project"}
              </Button>
            </>
          }
        >
          <form id={formId} className="grid gap-2" onSubmit={handleSubmit}>
            <label htmlFor={nameId} className="font-medium">
              Project name
            </label>
            <Input
              id={nameId}
              type="text"
              className="rounded-xl text-copy-primary"
              value={name}
              onChange={(event) => setName(event.target.value)}
              disabled={isPending}
              required
            />
            {dialog.kind === "create" && (
              <p className="break-all text-xs text-copy-muted">
                Room ID preview{" "}
                <output htmlFor={nameId} aria-label="Room ID preview" className="font-mono text-copy-secondary">
                  {roomId || "—"}
                </output>
              </p>
            )}
            {errorMessage}
          </form>
        </EditorDialogContent>
      )}
    </Dialog>
  );
}
