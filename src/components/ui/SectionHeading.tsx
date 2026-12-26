import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  link?: { to: string; label: string };
}

export default function SectionHeading({ eyebrow, title, intro, link }: SectionHeadingProps) {
  return (
    <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium text-accent">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance text-ink sm:text-3xl">
          {title}
        </h2>
        {intro && (
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{intro}</p>
        )}
      </div>
      {link && (
        <Link
          to={link.to}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
        >
          {link.label}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </Reveal>
  );
}
