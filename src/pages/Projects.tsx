import { Link } from "react-router";
import CtaBand from "../components/CtaBand";
import PageHeader from "../components/ui/PageHeader";
import Reveal from "../components/ui/Reveal";
import WorkCard from "../components/WorkCard";
import { clientProjects } from "../data/work";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Projects() {
  usePageTitle("Projects");

  return (
    <>
      <PageHeader
        eyebrow="Client work"
        title="Projects"
        intro="A selection of websites and platforms I've built for businesses, creators and organizations."
      />

      <section className="shell pb-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {clientProjects.map((p, i) => (
            <Reveal key={p.url} delay={(i % 4) * 50} className="h-full">
              <WorkCard {...p} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">
          Plus more client work that isn&apos;t listed here.{" "}
          <Link to="/contact" className="font-medium text-ink underline-offset-4 hover:text-accent hover:underline">
            Ask me about it
          </Link>
          .
        </p>
      </section>

      <CtaBand title="Need a website or platform built?" />
    </>
  );
}
