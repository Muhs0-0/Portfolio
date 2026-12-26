import type { Venture } from "../../data/ventures";

const SIZES = {
  sm: { square: "h-10 w-10", wide: "h-10 px-2", img: "h-6" },
  md: { square: "h-14 w-14", wide: "h-14 px-3", img: "h-8" },
  lg: { square: "h-24 w-24", wide: "h-20 px-5", img: "h-11" },
};

interface LogoTileProps {
  name: string;
  logo: Venture["logo"];
  size?: keyof typeof SIZES;
}

/**
 * A company logo on a fixed-colour tile (white, or black for light-on-dark logos),
 * so logos read the same in light and dark themes.
 */
export default function LogoTile({ name, logo, size = "md" }: LogoTileProps) {
  const s = SIZES[size];
  const tile = logo.tone === "dark" ? "border-white/10 bg-black" : "border-border bg-white";

  if (logo.shape === "square") {
    return (
      <span className={`block shrink-0 overflow-hidden rounded-xl border ${tile} ${s.square}`}>
        <img
          src={logo.src}
          alt={`${name} logo`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </span>
    );
  }

  return (
    <span className={`flex w-fit shrink-0 items-center rounded-xl border ${tile} ${s.wide}`}>
      <img
        src={logo.src}
        alt={`${name} logo`}
        loading="lazy"
        decoding="async"
        className={`${s.img} w-auto object-contain`}
      />
    </span>
  );
}
