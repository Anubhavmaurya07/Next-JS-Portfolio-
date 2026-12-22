import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { companiesWorkedWith, countriesInUse, shippedSystems, yearsOfExperience } from "@/lib/site";
import SectionHead from "./SectionHead";

/** One factual paragraph and the four figures already on the home page: no new numbers. */
export default function Trust() {
  const figures = [
    { value: `${yearsOfExperience()}+`, label: "Years of experience" },
    { value: `${shippedSystems}`, label: "Systems shipped" },
    { value: `${companiesWorkedWith}`, label: "Companies built for" },
    { value: `${countriesInUse}`, label: "Countries in use" },
  ];
  return (
    <Reveal className="grid gap-y-[var(--space-xl)] lg:grid-cols-[4fr_8fr] lg:gap-x-[var(--space-2xl)]">
      <SectionHead reveal className="mb-0" title="Work that runs every day" />
      <div data-reveal>
        <p className="max-w-[52ch] text-lead text-ink">
          I built the accounting system, sales CRM and booking engine a travel company runs on every day, across five
          branches in three countries.
        </p>
        <Link href="/projects" className="link mt-[var(--space-md)] inline-flex font-medium text-ink">
          See how they were built
        </Link>
        <dl className="mt-[var(--space-2xl)] grid grid-cols-2 border-t border-ink lg:grid-cols-4">
          {figures.map((f) => (
            <div key={f.label} className="flex flex-col-reverse gap-[var(--space-2xs)] border-b border-rule py-[var(--space-lg)] pr-[var(--space-md)] lg:border-b-0">
              <dt className="label">{f.label}</dt>
              <dd className="num font-display text-section leading-none text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}
