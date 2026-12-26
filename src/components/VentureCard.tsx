import { ArrowUpRight, Check } from "lucide-react";
import type { CSSProperties } from "react";
import type { Venture } from "../data/ventures";
import { hostname } from "../lib/url";
import ProductChip from "./ProductChip";
import LogoTile from "./ui/LogoTile";

/** Full-width venture card used on the Ventures page. */
export default function VentureCard({ venture, flip = false }: { venture: Venture; flip?: boolean }) {
  const { name, role, tagline, description, status, brand, logo, highlights, products, url, image } = venture;
  const brandStyle = { "--brand": brand } as CSSProperties;

  return (
    <article
      id={venture.slug}
      style={brandStyle}
      className="grid overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-2"
    >
      <div className={`flex flex-col p-6 sm:p-10 ${flip ? "lg:order-2" : ""}`}>
        <div className="flex items-center gap-4">
          <LogoTile name={name} logo={logo} />
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{name}</h2>
            <p className="text-sm text-muted">{tagline}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-bg">{role}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1 text-xs font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" aria-hidden />
            {status}
          </span>
        </div>

        {products && products.length > 0 && (
          <div className="mt-6">
            <p className="text-xs font-semibold tracking-wide text-faint uppercase">
              {products.length === 1 ? "First product" : "Products"}
            </p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {products.map((p) => (
                <li key={p.name}>
                  <ProductChip product={p} />
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-6 leading-relaxed text-muted">{description}</p>

        <ul className="mt-6 space-y-2.5">
          {highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-sm text-ink">
              <Check size={16} className="mt-0.5 shrink-0 text-[color-mix(in_oklab,var(--brand)_75%,var(--ink))]" aria-hidden />
              {h}
            </li>
          ))}
        </ul>

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            Visit {hostname(url)}
            <ArrowUpRight size={15} aria-hidden />
          </a>
        )}
      </div>

      <div
        className={`relative min-h-64 border-t border-border bg-[color-mix(in_oklab,var(--brand)_10%,var(--surface))] lg:border-t-0 ${
          flip ? "lg:order-1 lg:border-r" : "lg:border-l"
        }`}
      >
        {image ? (
          // The full screenshot in a small browser frame, so nothing gets cropped.
          <div className="flex h-full items-center justify-center p-6 sm:p-10">
            <div className="w-full overflow-hidden rounded-xl border border-border bg-bg shadow-xl shadow-black/10">
              <div aria-hidden className="flex gap-1.5 border-b border-border px-3 py-2.5">
                <span className="h-2 w-2 rounded-full bg-border-strong" />
                <span className="h-2 w-2 rounded-full bg-border-strong" />
                <span className="h-2 w-2 rounded-full bg-border-strong" />
              </div>
              <img
                src={image}
                alt={`${name} website`}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <div
              aria-hidden
              className="absolute h-56 w-56 rounded-full bg-[var(--brand)] opacity-15 blur-3xl"
            />
            <div className="relative">
              <LogoTile name={name} logo={logo} size="lg" />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
