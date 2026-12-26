import CtaBand from "../components/CtaBand";
import PageHeader from "../components/ui/PageHeader";
import Reveal from "../components/ui/Reveal";
import VentureCard from "../components/VentureCard";
import { ventures } from "../data/ventures";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Ventures() {
  usePageTitle("Ventures");

  return (
    <>
      <PageHeader
        eyebrow="Ventures"
        title="Companies I lead"
        intro="I'm co-founder and CEO of QAF and CTO of Ubora AI, Amaan Solution and COVA Connect, building products that solve practical problems for businesses and people across Africa."
      />

      <section className="shell space-y-6 pb-8">
        {ventures.map((venture, i) => (
          <Reveal key={venture.slug}>
            <VentureCard venture={venture} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </section>

      <CtaBand
        title="Want to partner, invest or join?"
        text="I'm always happy to talk with people who want to build, back or work with these companies."
      />
    </>
  );
}
