import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import FreelanceHero from "./_components/FreelanceHero";
import SectionHead from "./_components/SectionHead";
import ClientWorkIndex from "./_components/ClientWorkIndex";
import SampleProofs from "./_components/SampleProofs";
import WhatIBuild from "./_components/WhatIBuild";
import Pricing from "./_components/Pricing";
import HowItWorks from "./_components/HowItWorks";
import Trust from "./_components/Trust";
import HireAsk from "./_components/HireAsk";

export const metadata: Metadata = pageMetadata({
  title: "Freelance web, app and software developer",
  description:
    "Websites, mobile apps and custom software for businesses in India and abroad, built by Anubhav Maurya in Mumbai. Real client work, sample sites, prices and how to start.",
  path: "/freelance",
});

// The page to send clients: the hero, client work, sample sites, what I
// build, prices, how it works, why trust me, and the final ask.
export default function FreelancePage() {
  return (
    <main>
      <section id="top" aria-label="Introduction" className="proof proof--joined">
        <FreelanceHero />
      </section>
      <section id="work" className="container pt-[var(--section-gap-s)] lg:pt-[var(--section-gap)]">
        <SectionHead
          title="Client work"
          lead="Recent freelance jobs, newest first. Open a row for what I did and what it was built with."
        />
        <ClientWorkIndex />
      </section>
      <section id="samples" className="overflow-x-clip pt-[var(--section-gap-s)] lg:pt-[var(--section-gap)]">
        <SampleProofs />
      </section>
      <section id="build" className="container pt-[var(--section-gap-s)] lg:pt-[var(--section-gap)]">
        <WhatIBuild />
      </section>
      <section id="packages" className="container pt-[var(--section-gap-s)] lg:pt-[var(--section-gap)]">
        <Pricing />
      </section>
      <section id="how" className="container pt-[var(--section-gap-s)] lg:pt-[var(--section-gap)]">
        <HowItWorks />
      </section>
      <section id="trust" className="container pt-[var(--section-gap-s)] lg:pt-[var(--section-gap)]">
        <Trust />
      </section>
      <section id="hire" aria-label="Hire me" className="proof proof--mid mt-[var(--section-gap-s)] lg:mt-[var(--section-gap)]">
        <HireAsk />
      </section>
    </main>
  );
}
