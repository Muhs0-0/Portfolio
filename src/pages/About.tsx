import { TrendingUp } from "lucide-react";
import type { CSSProperties } from "react";
import CtaBand from "../components/CtaBand";
import LogoTile from "../components/ui/LogoTile";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import { MISSION, NAME, PORTRAIT } from "../config/site";
import { improvingItems } from "../data/improving";
import { skillCategories } from "../data/skills";
import { ventures } from "../data/ventures";
import { usePageTitle } from "../hooks/usePageTitle";

const PRINCIPLES = [
  {
    title: "Ship, then sharpen",
    text: "Real feedback beats long plans. I get a working version in front of people fast, then keep improving it.",
  },
  {
    title: "Solve practical problems",
    text: "Every product starts from something people actually struggle with: lost debt books, missed customer messages, finding the right co-builder.",
  },
  {
    title: "Own the whole stack",
    text: "From database and API to interface and deployment, I understand and take responsibility for every layer.",
  },
];

export default function About() {
  usePageTitle("About");

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(60%_100%_at_20%_0%,var(--accent-soft),transparent)]"
        />
        <div className="shell grid gap-12 pt-32 pb-16 sm:pt-40 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:pb-24">
          <Reveal className="mx-auto w-full max-w-xs lg:mx-0 lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-border bg-white">
              <img
                src={PORTRAIT}
                alt={`Portrait of ${NAME}`}
                width={720}
                height={960}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-sm font-medium text-accent">About</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Hi, I&apos;m {NAME.split(" ")[0]}.
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-pretty text-muted sm:text-lg">
              <p>
                I&apos;m a self-taught software developer and founder. I co-founded QAF and lead it as CEO, where
                we&apos;re building our first product, QAF Inventory. I&apos;m also CTO of Ubora AI, Amaan
                Solution and COVA Connect.
              </p>
              <p>
                I build software products and AI-powered systems that solve practical problems:
                bookkeeping that shows shop owners their real profit, an AI agent that answers
                customers on WhatsApp around the clock, one partner that runs systems, finance and
                marketing for growing businesses, and a platform that helps people find the right
                people to build with.
              </p>
              <p>
                Alongside my ventures, I design and build websites and platforms for businesses,
                creators and nonprofits across East Africa, and I document the journey along the way.
              </p>
            </div>
            <p className="mt-8 border-l-2 border-accent pl-4 text-lg font-medium text-ink">
              {MISSION}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Roles */}
      <section className="border-y border-border bg-surface/50">
        <div className="shell py-16 sm:py-24">
          <SectionHeading eyebrow="Roles" title="What I'm working on now" />
          <ul className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-bg">
            {ventures.map((v) => (
              <li
                key={v.slug}
                style={{ "--brand": v.brand } as CSSProperties}
                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6"
              >
                <LogoTile name={v.name} logo={v.logo} size="sm" />
                <div className="flex-1">
                  <p className="font-semibold text-ink">
                    {v.role} <span className="font-normal text-faint">at</span> {v.name}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{v.tagline}</p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" aria-hidden />
                  {v.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Principles */}
      <section className="shell py-16 sm:py-24">
        <SectionHeading eyebrow="Approach" title="How I work" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <p className="font-mono text-sm text-accent">0{i + 1}</p>
              <h3 className="mt-3 font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="shell pb-16 sm:pb-24">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills & technologies"
          intro="What I use day to day to design, build and ship products."
        />
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.title} delay={i * 60}>
              <h3 className="text-xs font-semibold tracking-wide text-faint uppercase">{category.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li key={item} className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 rounded-2xl border border-dashed border-border-strong p-6 sm:p-8">
            <h3 className="font-semibold text-ink">Currently improving</h3>
            <p className="mt-1 text-sm text-muted">What I&apos;m actively getting better at right now, as a leader and as an engineer.</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {improvingItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 rounded-lg bg-surface px-3 py-1.5 text-sm text-muted"
                >
                  <TrendingUp size={14} className="text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
