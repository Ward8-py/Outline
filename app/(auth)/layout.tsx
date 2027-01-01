import { PanelsTopLeft } from "lucide-react";
import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="grid min-h-dvh bg-base lg:grid-cols-2">
      <section className="hidden items-center justify-center border-r border-surface-border bg-surface px-12 py-8 lg:flex">
        <div className="w-full max-w-xs">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <PanelsTopLeft className="size-5 text-brand" aria-hidden="true" />
            Outline
          </div>
          <p className="mt-5 text-xl font-semibold tracking-tight">
            Design systems together.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-copy-secondary">
            <li>Sketch architecture on a shared canvas.</li>
            <li>Explore system designs with AI.</li>
            <li>Turn your design into a technical spec.</li>
          </ul>
        </div>
      </section>
      <div className="flex min-w-0 items-center justify-center px-4 py-8 sm:px-8">
        {children}
      </div>
    </main>
  );
}
