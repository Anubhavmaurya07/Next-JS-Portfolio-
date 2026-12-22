import Reveal from "@/components/motion/Reveal";
import { freelanceSteps } from "@/lib/services";
import SectionHead from "./SectionHead";

/** The four stages of working together, numbered in Hedvig over an ink rule (globals.css `.steps`). */
export default function HowItWorks() {
  return (
    <Reveal>
      <SectionHead
        reveal
        title="How it works"
        lead="From the first message to handover, you know the price and what happens next."
      />
      <ol className="steps grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
        {freelanceSteps.map((s) => (
          <li
            key={s.title}
            data-reveal
            className="border-b border-rule py-[var(--space-xl)] sm:pr-[var(--space-xl)] lg:border-b-0 lg:border-l lg:pl-[var(--space-lg)] lg:first:border-l-0 lg:first:pl-0"
          >
            <span className="block font-display text-title leading-tight text-ink">{s.title}</span>
            <span className="mt-[var(--space-xs)] block max-w-[34ch] text-ink-2">{s.detail}</span>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
