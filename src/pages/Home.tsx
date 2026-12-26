import { ArrowRight, Code2, Mail, Rocket, Smartphone, Sparkles, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import CtaBand from "../components/CtaBand";
import ProductChip from "../components/ProductChip";
import LogoTile from "../components/ui/LogoTile";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { buttonClass } from "../components/ui/button";
import WorkCard from "../components/WorkCard";
import { HEADLINE, NAME, PORTRAIT } from "../config/site";
import { services, type ServiceIcon } from "../data/services";
import { ventures } from "../data/ventures";
import { clientProjects } from "../data/work";
import { usePageTitle } from "../hooks/usePageTitle";

const SERVICE_ICONS: Record<ServiceIcon, LucideIcon> = {
  code: Code2,
  smartphone: Smartphone,
  sparkles: Sparkles,
  rocket: Rocket,
};

export default function Home() {
  usePageTitle();
  const featured = clientProjects.filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <Hero />

      {/* Ventures */}
      <section className="shell py-16 sm:py-24">
        <SectionHeading
          eyebrow="Ventures"
          title="Companies I lead"
          intro="As CEO or CTO, I help lead four companies, each built to solve a practical problem."
          link={{ to: "/ventures", label: "Explore ventures" }}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ventures.map((v, i) => (
            <Reveal key={v.slug} delay={i * 70} className="h-full">
              <Link
                to="/ventures"
                style={{ "--brand": v.brand } as CSSProperties}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-[var(--brand)]"
              >
                <LogoTile name={v.name} logo={v.logo} size="sm" />
                <p className="mt-5 text-xs font-semibold tracking-wide text-[color-mix(in_oklab,var(--brand)_60%,var(--ink))] uppercase">
                  {v.role}
                </p>
                <h3 className="mt-1 font-semibold text-ink">{v.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.tagline}</p>
                {v.products && v.products.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {v.products.map((p) => (
                      <ProductChip key={p.name} product={p} size="sm" linked={false} />
                    ))}
                  </div>
                )}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* What I do */}
      <section className="shell py-16 sm:py-24">
        <SectionHeading eyebrow="What I do" title="From idea to shipped product" />
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {services.map((s) => {
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <div key={s.title} className="bg-bg p-6 sm:p-8">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon size={20} aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Client work */}
      <section className="shell pb-16 sm:pb-24">
        <SectionHeading
          eyebrow="Client work"
          title="Recent projects"
          intro="A few of the websites and platforms I've built for clients."
          link={{ to: "/projects", label: "View all projects" }}
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.url} delay={i * 60} className="h-full">
              <WorkCard {...p} />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_80%_10%,var(--accent-soft),transparent),radial-gradient(40%_50%_at_0%_0%,var(--accent-soft),transparent)]"
      />
      <div className="shell grid items-center gap-12 pt-28 pb-16 sm:pt-36 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pb-12">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-bg/60 px-3 py-1 text-xs font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {HEADLINE}
          </p>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">{NAME}</h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">
            I build software products, AI systems and companies, and I&apos;m focused on{" "}
            <span className="font-medium text-ink">building the systems Africa needs.</span>
          </p>

          <ul className="mt-8 grid max-w-xl gap-2.5 sm:grid-cols-2">
            {ventures.map((v) => (
              <li
                key={v.slug}
                className="flex items-center gap-3 rounded-xl border border-border bg-bg/60 p-2 pr-4"
              >
                <LogoTile name={v.name} logo={v.logo} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">{v.role}</p>
                  <p className="truncate text-xs text-muted">{v.name}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/projects" className={buttonClass("primary", "group")}>
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/contact" className={buttonClass("secondary")}>
              <Mail size={16} />
              Get in touch
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120} className="mx-auto w-full max-w-sm lg:max-w-none">
          <figure className="relative">
            <div aria-hidden className="absolute -inset-3 -z-10 rounded-[2rem] bg-accent-soft blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-2xl shadow-black/10">
              <img
                src={PORTRAIT}
                alt={`Portrait of ${NAME}`}
                width={720}
                height={960}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/65 px-4 py-3 text-white backdrop-blur-md">
              <p className="text-sm font-semibold">{NAME}</p>
              <p className="text-xs text-white/70">Software developer &amp; founder</p>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
