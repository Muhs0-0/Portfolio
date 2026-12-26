import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}

export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(60%_100%_at_20%_0%,var(--accent-soft),transparent)]"
      />
      <div className="shell pt-32 pb-12 sm:pt-40 sm:pb-16">
        <Reveal>
          <p className="text-sm font-medium text-accent">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
              {intro}
            </p>
          )}
        </Reveal>
      </div>
    </header>
  );
}
