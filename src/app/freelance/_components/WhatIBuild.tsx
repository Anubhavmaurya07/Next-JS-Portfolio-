import Link from "next/link";
import { contactHref, services } from "@/lib/services";
import SectionHead from "./SectionHead";

/** The five services as a ruled list: title, one line, and a link to the form with the service chosen. */
export default function WhatIBuild() {
  return (
    <div className="grid gap-y-[var(--space-xl)] lg:grid-cols-[4fr_8fr] lg:gap-x-[var(--space-2xl)]">
      <SectionHead
        className="mb-0 lg:sticky lg:top-[var(--space-xl)] lg:self-start"
        title="What I build"
        lead="Five kinds of work I'm hired for. Each one starts with a free call."
      />
      <ul className="set">
        {services.map((s) => (
          <li
            key={s.num}
            className="grid gap-x-[var(--space-md)] gap-y-[var(--space-sm)] py-[var(--space-lg)] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline"
          >
            <div>
              <h3 className="font-display text-title leading-tight text-ink">{s.title}</h3>
              <p className="mt-[var(--space-2xs)] max-w-[58ch] text-ink-2">{s.short}</p>
            </div>
            <Link
              href={contactHref(s.service)}
              className="link justify-self-start text-sm font-medium text-ink"
            >
              Ask about this
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
