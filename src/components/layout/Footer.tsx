import { Mail } from "lucide-react";
import type { ComponentType } from "react";
import { Link } from "react-router";
import { EMAIL, GITHUB_URL, HEADLINE, LINKEDIN_URL, MISSION, NAME, TIKTOK_URL } from "../../config/site";
import { HAS_WHATSAPP, whatsappUrl } from "../../lib/whatsapp";
import GithubIcon from "../icons/GithubIcon";
import LinkedinIcon from "../icons/LinkedinIcon";
import TikTokIcon from "../icons/TikTokIcon";
import WhatsappIcon from "../icons/WhatsappIcon";
import Monogram from "./Monogram";
import { NAV_LINKS } from "./navLinks";

interface SocialLink {
  label: string;
  href: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

const SOCIALS: SocialLink[] = [
  ...(HAS_WHATSAPP ? [{ label: "WhatsApp", href: whatsappUrl(), icon: WhatsappIcon }] : []),
  { label: "Email", href: `mailto:${EMAIL}`, icon: Mail },
  { label: "GitHub", href: GITHUB_URL, icon: GithubIcon },
  { label: "LinkedIn", href: LINKEDIN_URL, icon: LinkedinIcon },
  { label: "TikTok", href: TIKTOK_URL, icon: TikTokIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex w-fit items-center gap-2.5 text-sm font-semibold text-ink">
            <Monogram />
            {NAME}
          </Link>
          <p className="mt-4 text-sm text-muted">{HEADLINE}</p>
          <p className="mt-1 text-sm text-faint italic">&ldquo;{MISSION}&rdquo;</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-xs font-semibold tracking-wide text-faint uppercase">Pages</h2>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-muted transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold tracking-wide text-faint uppercase">Connect</h2>
          <ul className="mt-4 space-y-2.5">
            {SOCIALS.map(({ label, href, icon: Icon }) => {
              const external = href.startsWith("http");
              return (
                <li key={label}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                  >
                    <Icon size={15} />
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="shell py-6 text-xs text-faint">
          &copy; {year} {NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
