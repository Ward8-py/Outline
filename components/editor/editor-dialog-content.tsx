import type { ReactNode } from "react";

import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface EditorDialogContentProps {
  title: string;
  description: string;
  footer: ReactNode;
  children?: ReactNode;
}

export function EditorDialogContent({
  title,
  description,
  footer,
  children,
}: EditorDialogContentProps) {
  return (
    <DialogContent className="rounded-3xl border border-surface-border bg-elevated text-copy-primary ring-0">
      <DialogHeader>
        <DialogTitle className="text-base font-semibold">{title}</DialogTitle>
        <DialogDescription className="text-copy-muted">{description}</DialogDescription>
      </DialogHeader>
      {children}
      <DialogFooter>{footer}</DialogFooter>
    </DialogContent>
  );
}
