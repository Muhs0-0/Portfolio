import { ArrowUpRight } from "lucide-react";
import type { Product } from "../data/ventures";

interface ProductChipProps {
  product: Product;
  size?: "sm" | "md";
  /** Render as a link to the product. Turn off when the chip sits inside another link. */
  linked?: boolean;
}

/** A company's product: app icon, name and (at md size) a one-line summary. */
export default function ProductChip({ product, size = "md", linked = true }: ProductChipProps) {
  const sm = size === "sm";
  const body = (
    <>
      <img
        src={product.logo}
        alt=""
        loading="lazy"
        decoding="async"
        className={`shrink-0 border border-border object-cover ${sm ? "h-7 w-7 rounded-md" : "h-11 w-11 rounded-lg"}`}
      />
      <span className="min-w-0">
        <span className={`block font-semibold text-ink ${sm ? "text-xs" : "text-sm"}`}>{product.name}</span>
        {!sm && <span className="block text-xs text-muted">{product.summary}</span>}
      </span>
    </>
  );

  const shell = `flex w-fit items-center rounded-xl border border-border bg-bg ${sm ? "gap-2 p-1 pr-3" : "gap-3 p-2 pr-4"}`;

  if (linked && product.url) {
    return (
      <a
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`group ${shell} transition-colors hover:border-accent-border`}
      >
        {body}
        <ArrowUpRight
          size={15}
          className="ml-1 shrink-0 text-faint transition-colors group-hover:text-accent"
          aria-hidden
        />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }

  return <span className={shell}>{body}</span>;
}
