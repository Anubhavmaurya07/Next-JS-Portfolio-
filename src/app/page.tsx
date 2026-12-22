import Link from "next/link";

import HomeHero from "@/components/home/HomeHero";
import Stats from "@/components/Stats";
import Reveal from "@/components/motion/Reveal";
import { clientWork } from "@/lib/clientWork";
import { projects } from "@/lib/projects";

// The home page: who Anubhav is, four plain figures, then a lead into the
// freelance page and the product case studies.
const freelancePicks = clientWork.slice(0, 5);

export default function Home() {
  return (
    <main>
      <section id="top" aria-label="Introduction" className="proof proof--joined">
        <HomeHero />
      </section>

      <section aria-label="In numbers" className="container pt-[var(--space-xl)]">
        <Reveal stagger={0.05}>
          <Stats />
        </Reveal>
      </section>

      <section id="selected-work" aria-labelledby="selected-work-title" className="container pb-[var(--space-3xl)] pt-[var(--section-gap-s)] lg:pt-[var(--section-gap)]">
        <Reveal stagger={0.05}>
          <div data-reveal className="mb-[var(--space-2xl)] max-w-[44rem]">
            <h2 id="selected-work-title" className="font-display text-section leading-[1.05] text-ink">
              Selected work
            </h2>
            <p className="mt-[var(--space-md)] text-lead text-ink-2">
              Websites for businesses in India and the Gulf, and the systems a travel company runs on every day.
            </p>
          </div>

          <div className="grid gap-y-[var(--space-2xl)] lg:grid-cols-2 lg:gap-x-[var(--space-3xl)]">
            <div data-reveal>
              <h3 className="font-display text-title leading-[1.2] text-ink">Freelance client work</h3>
              <ul className="set mt-[var(--space-md)]">
                {freelancePicks.map((w) => (
                  <li key={w.slug} className="flex items-baseline justify-between gap-[var(--space-md)] py-[var(--space-sm)]">
                    <span className="text-ink">{w.title}</span>
                    <span className="label shrink-0 text-right">{w.kind}</span>
                  </li>
                ))}
              </ul>
              <Link href="/freelance#work" className="link mt-[var(--space-lg)] inline-flex text-ink">
                See all client work
              </Link>
            </div>

            <div data-reveal>
              <h3 className="font-display text-title leading-[1.2] text-ink">Full-time products</h3>
              <ul className="set mt-[var(--space-md)]">
                {projects.map((p) => (
                  <li key={p.slug} className="flex items-baseline justify-between gap-[var(--space-md)] py-[var(--space-sm)]">
                    <span className="text-ink">{p.title}</span>
                    <span className="label shrink-0 text-right">{p.category}</span>
                  </li>
                ))}
              </ul>
              <Link href="/projects" className="link mt-[var(--space-lg)] inline-flex text-ink">
                Read the case studies
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
