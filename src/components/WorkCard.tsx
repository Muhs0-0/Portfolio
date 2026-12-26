import { ArrowUpRight } from "lucide-react";
import type { ClientProject } from "../data/work";
import { hostname } from "../lib/url";

/** Compact card for a client project; designed to sit in a dense grid. */
export default function WorkCard({ name, category, location, summary, url, image }: ClientProject) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent-border"
    >
      <div className="aspect-[16/10] overflow-hidden border-b border-border bg-surface-hover">
        {image ? (
          <img
            src={image}
            alt={`Screenshot of the ${name} website`}
            width={1200}
            height={750}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="grid h-full place-items-center text-xs text-faint">{hostname(url)}</div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <h3 className="flex items-start justify-between gap-2 text-sm font-semibold text-ink">
          {name}
          <ArrowUpRight
            size={14}
            className="mt-0.5 shrink-0 text-faint transition-colors group-hover:text-accent"
            aria-hidden
          />
        </h3>
        <p className="mt-0.5 text-xs text-faint">
          {category}
          {location && ` · ${location}`}
        </p>
        <p className="mt-2 hidden text-xs leading-relaxed text-muted sm:block">{summary}</p>
      </div>
      <span className="sr-only">(opens {hostname(url)} in a new tab)</span>
    </a>
  );
}
