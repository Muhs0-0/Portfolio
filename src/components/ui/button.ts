const BASE =
  "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors";

const SIZES = {
  md: "px-5 py-3",
  sm: "px-4 py-2",
} as const;

const VARIANTS = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong",
  secondary:
    "border border-border-strong text-ink hover:border-accent-border hover:text-accent",
} as const;

/**
 * Class names for a link or button styled as a button.
 * `extra` is for layout (width, margin); don't pass display or padding there, use `size`.
 */
export function buttonClass(
  variant: keyof typeof VARIANTS = "primary",
  extra = "",
  size: keyof typeof SIZES = "md",
) {
  return `${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${extra}`.trim();
}
