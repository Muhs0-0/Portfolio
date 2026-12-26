import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useEffect, useState, type ComponentType } from "react";
import GithubIcon from "../components/icons/GithubIcon";
import LinkedinIcon from "../components/icons/LinkedinIcon";
import TikTokIcon from "../components/icons/TikTokIcon";
import WhatsappIcon from "../components/icons/WhatsappIcon";
import PageHeader from "../components/ui/PageHeader";
import Reveal from "../components/ui/Reveal";
import { buttonClass } from "../components/ui/button";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, TIKTOK_URL } from "../config/site";
import { usePageTitle } from "../hooks/usePageTitle";
import { HAS_WHATSAPP, whatsappDisplay, whatsappUrl } from "../lib/whatsapp";

interface Social {
  label: string;
  handle: string;
  href: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

const SOCIALS: Social[] = [
  { label: "LinkedIn", handle: "Muhsin Hassan", href: LINKEDIN_URL, icon: LinkedinIcon },
  { label: "GitHub", handle: "@Muhs0-0", href: GITHUB_URL, icon: GithubIcon },
  { label: "TikTok", handle: "@muhs0_1", href: TIKTOK_URL, icon: TikTokIcon },
];

const TOPICS = [
  "A website or web app for your business or organization",
  "A mobile app, published to the App Store and Google Play",
  "An AI-integrated system, like a chat assistant or automation",
  "A technical partner or co-founder for a new product",
  "Partnering with, investing in or joining one of my companies",
];

export default function Contact() {
  usePageTitle("Contact");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; the mailto button still works.
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something together"
        intro={`Need a website, an app or an AI-powered system? Have an idea you want to turn into a real product? I'm also open to collaborations and co-founder opportunities. The fastest way to reach me is ${
          HAS_WHATSAPP ? "WhatsApp" : "email"
        }.`}
      />

      <section className="shell grid gap-6 pb-16 sm:pb-24 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="h-full">
          <div className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 sm:p-10">
            {HAS_WHATSAPP && (
              <div className="mb-8 border-b border-border pb-8">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#25d366]/15 text-[#128c7e] dark:text-[#25d366]">
                    <WhatsappIcon size={22} />
                  </span>
                  <div>
                    <h2 className="text-sm font-medium text-faint">WhatsApp · fastest reply</h2>
                    <p className="text-xl font-semibold text-ink sm:text-2xl">{whatsappDisplay()}</p>
                  </div>
                </div>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("primary", "mt-6 w-full sm:w-auto")}
                >
                  <WhatsappIcon size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            )}

            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <Mail size={22} aria-hidden />
              </span>
              <div className="min-w-0">
                <h2 className="text-sm font-medium text-faint">Email</h2>
                <p className="text-xl font-semibold break-all text-ink sm:text-2xl">{EMAIL}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={`mailto:${EMAIL}`} className={buttonClass(HAS_WHATSAPP ? "secondary" : "primary")}>
                <Mail size={16} />
                Send an email
              </a>
              <button type="button" onClick={copyEmail} className={buttonClass("secondary")}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy address"}
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </p>

            <div className="mt-10 border-t border-border pt-8">
              <h2 className="text-sm font-semibold text-ink">Good reasons to reach out</h2>
              <ul className="mt-4 space-y-3">
                {TOPICS.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="h-full">
          <ul className="flex h-full flex-col gap-4">
            {SOCIALS.map(({ label, handle, href, icon: Icon }) => (
              <li key={label} className="flex-1">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent-border"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-bg text-ink">
                    <Icon size={20} />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-ink">{label}</span>
                    <span className="block text-sm text-muted">{handle}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-faint transition-colors group-hover:text-accent"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
