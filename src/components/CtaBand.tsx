import { ArrowRight, Mail } from "lucide-react";
import { Link } from "react-router";
import { EMAIL } from "../config/site";
import { HAS_WHATSAPP, whatsappUrl } from "../lib/whatsapp";
import WhatsappIcon from "./icons/WhatsappIcon";
import Reveal from "./ui/Reveal";
import { buttonClass } from "./ui/button";

interface CtaBandProps {
  title?: string;
  text?: string;
}

export default function CtaBand({
  title = "Have a project or an idea in mind?",
  text = "Websites, mobile apps, AI-integrated systems: tell me what you want to build and I'll help you ship it.",
}: CtaBandProps) {
  return (
    <section className="shell py-16 sm:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,var(--accent-soft),transparent)]"
          />
          <h2 className="relative text-2xl font-semibold tracking-tight text-balance text-ink sm:text-3xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-balance text-muted sm:text-base">
            {text}
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {HAS_WHATSAPP ? (
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("primary", "w-full sm:w-auto")}
              >
                <WhatsappIcon size={16} />
                Chat on WhatsApp
              </a>
            ) : (
              <Link to="/contact" className={buttonClass("primary", "group w-full sm:w-auto")}>
                Let&apos;s talk
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
            <a href={`mailto:${EMAIL}`} className={buttonClass("secondary", "w-full sm:w-auto")}>
              <Mail size={16} />
              Email me
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
