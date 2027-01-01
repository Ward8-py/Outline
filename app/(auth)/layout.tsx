import type { Metadata } from "next";
import { PanelsTopLeft } from "lucide-react";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Outline",
  description: "Design systems together on a shared architecture canvas.",
};

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="grid min-h-dvh bg-base lg:grid-cols-[46%_1fr]">
      <section className="hidden border-r border-surface-border bg-surface px-12 py-8 lg:grid lg:grid-rows-[auto_1fr] xl:px-16 xl:py-10">
        <div className="mx-auto flex w-full max-w-md items-center gap-3 text-sm font-semibold">
          <span className="grid size-9 place-items-center rounded-xl bg-accent-dim text-brand">
            <PanelsTopLeft className="size-4" aria-hidden="true" />
          </span>
          Outline
        </div>
        <div className="mx-auto w-full max-w-md self-center py-10">
          <p className="max-w-[15ch] text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-balance xl:text-[2.75rem]">
            Design systems together.
          </p>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-copy-secondary">
            Describe a system in plain English, then shape it with your team on
            a shared canvas.
          </p>
          <ul className="mt-8 divide-y divide-surface-border border-y border-surface-border text-sm leading-relaxed">
            <li className="py-3">
              <p className="font-medium">Explore with AI</p>
              <p className="text-copy-secondary">Turn a prompt into a first architecture diagram.</p>
            </li>
            <li className="py-3">
              <p className="font-medium">Collaborate live</p>
              <p className="text-copy-secondary">Refine nodes and connections on the same canvas.</p>
            </li>
            <li className="py-3">
              <p className="font-medium">Write the spec</p>
              <p className="text-copy-secondary">Turn the finished design into a Markdown spec.</p>
            </li>
          </ul>
        </div>
      </section>
      <div className="flex min-w-0 items-center justify-center px-4 py-6 sm:px-8 sm:py-10">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </main>
  );
}
