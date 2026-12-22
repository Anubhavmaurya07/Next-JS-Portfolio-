"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BsGithub } from "react-icons/bs";

import RiseHeading from "@/components/motion/RiseHeading";
import { gsap, Flip, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/projects";
import { samples } from "@/lib/samples";
import { clientWork } from "@/lib/clientWork";

/** The small accent dash used for list points across the site. */
const Dash = () => <span aria-hidden="true" className="dash" />;

const sampleNames = new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" }).format(samples.map((s) => s.name));

export default function Projects() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const chosen = useRef(false);

  // The marker glides to the chosen case and the case's head rises in.
  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        Flip.from(state, { targets: "[data-case-indicator]", duration: 0.3, ease: "power3.out" });
        gsap.from(`[data-case="${projects[active].slug}"] [data-rise]`, {
          y: 8,
          opacity: 0,
          duration: 0.3,
          stagger: 0.03,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { dependencies: [active], scope: root },
  );

  // After a choice, bring the case's head into view when it is off screen:
  // below the index on a phone, or scrolled past in a long case on desktop.
  useEffect(() => {
    if (!chosen.current) return;
    const head = document.getElementById(`case-${projects[active].slug}`);
    if (!head) return;
    const top = head.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.5) {
      const smooth = window.matchMedia(MOTION_OK).matches;
      head.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" });
    }
  }, [active]);

  const choose = (i: number) => {
    chosen.current = true;
    if (i === active) return;
    const indicator = root.current?.querySelector("[data-case-indicator]");
    if (indicator) flipState.current = Flip.getState(indicator);
    setActive(i);
  };

  return (
    <main ref={root} className="container pb-[var(--space-3xl)]">
      <div className="pb-[var(--space-2xl)] pt-[var(--space-xl)]">
        <RiseHeading as="h1" className="font-display text-display leading-[1.02] text-ink">
          Work
        </RiseHeading>
        <p className="mt-[var(--space-md)] max-w-[42rem] text-lead text-ink-2">
          Software I designed and built end to end: the accounting, sales, staff and booking systems a travel company
          runs on every day, and Pixora, a backend of my own.
        </p>
      </div>

      <section aria-label="Case studies" className="case-grid grid gap-y-[var(--space-2xl)] lg:grid-cols-[4fr_8fr] lg:gap-x-[var(--space-3xl)]">
        <nav aria-label="Choose a case study" className="case-index lg:sticky lg:top-[var(--space-xl)] lg:self-start">
          <p className="label mb-[var(--space-xs)]">Case studies</p>
          <ol className="set">
            {projects.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.slug}>
                  <button
                    type="button"
                    data-case-pick
                    aria-current={on ? "true" : undefined}
                    aria-controls={`case-${p.slug}`}
                    onClick={() => choose(i)}
                    className="group/pick relative grid w-full grid-cols-[2.25rem_minmax(0,1fr)] gap-x-[var(--space-xs)] py-[var(--space-md)] pl-[var(--space-md)] text-left"
                  >
                    {on ? (
                      <span
                        aria-hidden="true"
                        data-case-indicator
                        data-flip-id="case-indicator"
                        className="absolute inset-y-0 left-0 w-[2px] bg-ink"
                      />
                    ) : null}
                    <span className="label num pt-[0.35em]">{p.num}</span>
                    <span className="min-w-0">
                      <span
                        data-pick-title
                        className={cn(
                          "block font-display text-title leading-[1.2] transition-colors duration-short",
                          on ? "text-ink" : "text-ink-2 group-hover/pick:text-ink",
                        )}
                      >
                        {p.title}
                      </span>
                      <span className="mt-[var(--space-3xs)] block text-sm text-muted">{p.category}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="min-w-0">
          {projects.map((p, i) => (
            <article
              key={p.slug}
              id={`case-${p.slug}`}
              data-case={p.slug}
              data-state={i === active ? "active" : "inactive"}
              aria-labelledby={`case-${p.slug}-title`}
              className="case-panel scroll-mt-[var(--space-lg)] data-[state=inactive]:hidden"
            >
              <h2 id={`case-${p.slug}-title`} data-rise className="font-display text-section leading-[1.05] text-ink">
                {p.title}
              </h2>
              <p
                data-rise
                className="mt-[var(--space-sm)] flex items-baseline justify-between gap-[var(--space-md)] border-b border-ink pb-[var(--space-xs)] text-sm text-ink-2"
              >
                <span>{p.category}</span>
                <span className="num">{p.year}</span>
              </p>
              <p data-rise className="mt-[var(--space-lg)] max-w-[44rem] text-lead text-ink-2">
                {p.description}
              </p>

              <p className="label mt-[var(--space-xl)]">What I built</p>
              <ul className="mt-[var(--space-sm)] flex max-w-[68ch] flex-col gap-[var(--space-sm)]">
                {p.highlights.map((point) => (
                  <li key={point} className="flex gap-[var(--space-sm)] leading-relaxed text-ink-2">
                    <Dash />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <dl className="mt-[var(--space-xl)] grid gap-x-[var(--space-md)] gap-y-[var(--space-3xs)] border-t border-rule pt-[var(--space-md)] sm:grid-cols-[7rem_minmax(0,1fr)]">
                <dt className="label">Built with</dt>
                <dd className="text-ink">{p.stack.map((s) => s.name).join(", ")}</dd>
              </dl>

              <div className="mt-[var(--space-lg)] flex flex-wrap items-center gap-x-[var(--space-xl)] gap-y-[var(--space-sm)]">
                {p.live ? (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-[var(--space-2xs)] text-ink">
                    Visit the live site<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
                {p.github ? (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-[var(--space-2xs)] text-ink">
                    <BsGithub aria-hidden="true" /> Source on GitHub
                  </a>
                ) : null}
                {!p.live && !p.github ? (
                  <p className="max-w-[44rem] text-sm text-muted">
                    A commercial project, so the source and deployment are private. Happy to walk through the architecture on request.
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="freelance-pointers" className="pt-[var(--section-gap-s)] lg:pt-[var(--section-gap)]">
        <div className="mb-[var(--space-2xl)] max-w-[44rem]">
          <h2 id="freelance-pointers" className="font-display text-section leading-[1.05] text-ink">
            Freelance work
          </h2>
          <p className="mt-[var(--space-md)] text-lead text-ink-2">
            Websites and online stores built for paying clients, and sample sites you can open and try.
          </p>
        </div>
        <div className="grid border-t border-ink md:grid-cols-2">
          <div id="client-work" className="scroll-mt-[var(--space-lg)] border-b border-rule py-[var(--space-xl)] md:border-b-0 md:border-r md:pr-[var(--space-xl)]">
            <h3 className="font-display text-title leading-[1.2] text-ink">Client work</h3>
            <p className="mt-[var(--space-xs)] max-w-[34rem] text-ink-2">
              {clientWork.length} recent freelance jobs, newest first, with what I did and what each was built with.
            </p>
            <Link href="/freelance#work" className="link mt-[var(--space-md)] inline-flex text-ink">
              See the client work
            </Link>
          </div>
          <div id="samples" className="scroll-mt-[var(--space-lg)] py-[var(--space-xl)] md:pl-[var(--space-xl)]">
            <h3 className="font-display text-title leading-[1.2] text-ink">Sample websites</h3>
            <p className="mt-[var(--space-xs)] max-w-[34rem] text-ink-2">Working sites for made-up businesses: {sampleNames}.</p>
            <Link href="/freelance#samples" className="link mt-[var(--space-md)] inline-flex text-ink">
              Open the samples
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
