import type { ComponentProps, ReactNode } from "react";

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
  onCloseAutoFocus?: ComponentProps<typeof DialogContent>["onCloseAutoFocus"];
}

export function EditorDialogContent({
  title,
  description,
  footer,
  children,
  onCloseAutoFocus,
}: EditorDialogContentProps) {
  return (
    <DialogContent
      className="rounded-3xl border border-surface-border bg-elevated text-copy-primary ring-0"
      onCloseAutoFocus={onCloseAutoFocus}
    >
      <DialogHeader>
        <DialogTitle className="text-[1rem] font-semibold text-copy-primary">
          {title}
        </DialogTitle>
        <DialogDescription className="text-copy-muted">{description}</DialogDescription>
      </DialogHeader>
      {children}
      <DialogFooter>{footer}</DialogFooter>
    </DialogContent>
  );
}
