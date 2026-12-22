"use client";

import { useRef } from "react";
import Proof from "@/components/studio/Proof";
import { gsap, useGSAP, SCROLL_OK } from "@/components/motion/gsap";
import { samples } from "@/lib/samples";
import SectionHead from "./SectionHead";

/**
 * The three sample sites as crop-marked proofs, each one click from its live
 * demo. Phones get a stack and wide screens without scroll motion get three
 * across (globals.css `.samples-*`). With motion allowed on a wide screen the
 * panel pins and the page's scroll slides the proofs across; each redline
 * draws out to its real size as its proof crosses the middle of the screen.
 */
export default function SampleProofs() {
  const root = useRef<HTMLDivElement>(null);
  const restoredHash = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(SCROLL_OK, () => {
        const panel = root.current;
        const track = panel?.querySelector<HTMLElement>("[data-track]");
        if (!panel || !track) return;

        // Slide until the last proof's right edge meets the container's.
        const distance = () => {
          const cs = getComputedStyle(panel);
          const inner = panel.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
          return Math.max(0, track.scrollWidth - inner);
        };

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            pin: true,
            start: "top top",
            end: () => "+=" + distance(),
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        // The pin adds scroll length above everything after it. A link that
        // opened the page on a later section (#hire, say) was scrolled there
        // before the pin existed, so take the reader back to it once.
        if (!restoredHash.current) {
          restoredHash.current = true;
          // A hand-typed hash such as #100% is not valid percent-encoding.
          let id = window.location.hash.slice(1);
          try {
            id = decodeURIComponent(id);
          } catch {}
          const target = id ? document.getElementById(id) : null;
          if (target && panel.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING) {
            requestAnimationFrame(() => target.scrollIntoView());
          }
        }

        // Tabbing into a proof that the slide has moved off screen: scroll
        // the page to where that proof's left edge meets the container's,
        // so the focused link is always in view. Proofs already on screen
        // (a click, say) are left alone.
        const onFocus = (e: FocusEvent) => {
          const card = (e.target as HTMLElement).closest<HTMLElement>("[data-sample]");
          const st = slide.scrollTrigger;
          if (!card || !st) return;
          const r = card.getBoundingClientRect();
          if (r.left >= 0 && r.right <= window.innerWidth) return;
          const d = distance();
          if (d <= 0) return;
          const progress = gsap.utils.clamp(0, 1, (r.left - track.getBoundingClientRect().left) / d);
          window.scrollTo({ top: st.start + progress * (st.end - st.start), behavior: "auto" });
        };
        track.addEventListener("focusin", onFocus);

        gsap.utils.toArray<HTMLElement>("[data-sample]", panel).forEach((card) => {
          // A proof that already starts left of the middle never crosses it,
          // so its line draws as the section scrolls into view instead.
          const startsLeft = card.getBoundingClientRect().left < window.innerWidth / 2;
          gsap.from(card.querySelectorAll(".redline__line"), {
            scaleX: 0,
            transformOrigin: (i: number) => (i === 0 ? "right center" : "left center"),
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: startsLeft
              ? { trigger: card, start: "top 80%", toggleActions: "play none none reverse" }
              : { trigger: card, containerAnimation: slide, start: "left center", toggleActions: "play none none reverse" },
          });
        });

        return () => track.removeEventListener("focusin", onFocus);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} data-pin className="samples-panel container">
      <SectionHead
        className="samples-head"
        title="Sample websites"
        lead="Sites I built for made-up businesses, so you can see what yours could look like. Each one works: open it and try it."
      />
      <div data-track className="samples-track">
        {samples.map((s) => (
          <article key={s.slug} data-sample>
            <Proof
              src={s.image.src}
              alt={s.image.alt}
              width={s.image.width}
              height={s.image.height}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="mt-[var(--space-md)] flex items-baseline justify-between gap-[var(--space-md)]">
              <h3 className="font-display text-title leading-tight text-ink">{s.name}</h3>
              <span className="label">{s.kind}</span>
            </div>
            <p className="mt-[var(--space-xs)] max-w-[56ch] text-ink-2">{s.description}</p>
            <a
              href={`/samples/${s.slug}`}
              target="_blank"
              rel="noopener"
              className="link mt-[var(--space-sm)] inline-flex items-center gap-[var(--space-xs)] font-medium text-ink"
            >
              Open the sample
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
