"use client";

import { useRef } from "react";
import Proof from "@/components/studio/Proof";
import Reveal from "@/components/motion/Reveal";
import { gsap, Flip, useGSAP, MOTION_OK } from "@/components/motion/gsap";
import { clientWork, statusLabel } from "@/lib/clientWork";

/**
 * Client work as "an index that opens": one native <details> row per job, in
 * data order (newest first), under an ink rule. A row opens to its case:
 * highlights, stack, the screenshot or a labelled stand-in, and the live link.
 * Everything is in the server HTML and opens without JS.
 *
 * With motion allowed, opening a row lifts its case in, the rows below glide
 * to their new places (Flip) instead of jumping, and the crop marks close in
 * on the picture. Row height itself is never animated.
 */
export default function ClientWorkIndex() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const rows = gsap.utils.toArray<HTMLDetailsElement>("details", root.current);
        const onToggleClick = contextSafe!((e: Event) => {
          const row = (e.currentTarget as HTMLElement).parentElement as HTMLDetailsElement;
          const below = rows.slice(rows.indexOf(row) + 1);
          const state = Flip.getState(below);
          const opening = !row.open;
          // The native toggle is the click's default action; animate after it.
          requestAnimationFrame(() => {
            Flip.from(state, { duration: 0.35, ease: "power2.out" });
            if (!opening) return;
            gsap.from(row.querySelector("[data-case]"), { opacity: 0, y: 8, duration: 0.3, ease: "power2.out" });
            const crop = row.querySelector("[data-case] .crop");
            if (crop) {
              gsap.fromTo(crop, { "--crop-s": 1.1, "--crop-o": 0 }, { "--crop-s": 1, "--crop-o": 1, duration: 0.3, delay: 0.1, ease: "power2.out" });
            }
          });
        });
        const summaries = rows.map((r) => r.querySelector("summary")!);
        summaries.forEach((s) => s.addEventListener("click", onToggleClick));
        return () => summaries.forEach((s) => s.removeEventListener("click", onToggleClick));
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <Reveal className="set" stagger={0.05}>
        {clientWork.map((w) => {
          const status = statusLabel(w);
          return (
            <details key={w.slug} data-slug={w.slug} data-reveal className="group/row">
              <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] gap-x-[var(--space-lg)] gap-y-[var(--space-xs)] py-[var(--space-lg)] lg:grid-cols-[minmax(0,1fr)_13rem_7rem_1rem] lg:items-baseline [&::-webkit-details-marker]:hidden">
                <h3 className="col-start-1 row-start-1 font-display text-title leading-tight text-ink underline decoration-transparent decoration-1 underline-offset-[6px] transition-[text-decoration-color] duration-short group-hover/row:decoration-accent">
                  {w.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="relative col-start-2 row-start-1 h-3 w-3 self-center justify-self-end lg:col-start-4"
                >
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink" />
                  <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink transition-transform duration-short ease-out group-open/row:scale-y-0" />
                </span>
                <span className="col-span-2 col-start-1 row-start-2 max-w-[62ch] text-ink-2 lg:col-span-1">{w.description}</span>
                <span className="col-start-1 row-start-3 flex flex-col gap-y-[var(--space-2xs)] text-sm text-ink-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
                  <span>{w.kind}</span>
                  {status ? (
                    <span data-status className="label">
                      {status}
                    </span>
                  ) : null}
                </span>
                <span className="num col-start-2 row-start-3 text-right text-sm text-muted lg:col-start-3 lg:row-start-1 lg:text-left">
                  {w.year}
                </span>
              </summary>

              <div
                data-case
                className="grid gap-[var(--space-xl)] pb-[var(--space-2xl)] pt-[var(--space-xs)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-[var(--space-2xl)]"
              >
                <div>
                  <ul className="flex flex-col gap-[var(--space-sm)]">
                    {w.highlights.map((h) => (
                      <li key={h} className="flex gap-[var(--space-sm)] leading-relaxed text-ink-2">
                        <span aria-hidden="true" className="dash" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-[var(--space-lg)] text-sm text-muted">Built with {w.stack.join(", ")}</p>
                  {w.live ? (
                    <a
                      href={w.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link mt-[var(--space-md)] inline-flex items-center gap-[var(--space-xs)] font-medium text-ink"
                    >
                      Visit the site
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>

                {w.image ? (
                  <Proof
                    src={w.image.src}
                    alt={w.image.alt}
                    width={w.image.width}
                    height={w.image.height}
                    sizes="(min-width: 960px) 46vw, 100vw"
                  />
                ) : (
                  <div
                    data-slot
                    className="crop grid aspect-[16/10] place-items-center rounded-card border border-rule bg-paper-2"
                  >
                    <span className="label">Screenshot coming</span>
                  </div>
                )}
              </div>
            </details>
          );
        })}
      </Reveal>
    </div>
  );
}
