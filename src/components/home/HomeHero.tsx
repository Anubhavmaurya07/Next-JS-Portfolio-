"use client";

import { useRef } from "react";
import Link from "next/link";
import { FiDownload } from "react-icons/fi";

import Photo from "@/components/Photo";
import MetricGuides from "@/components/studio/MetricGuides";
import NameMeasure from "@/components/home/NameMeasure";
import { gsap, SplitText, MOTION_OK, arrivedLate, markMotionReady, useGSAP } from "@/components/motion/gsap";
import { siteConfig } from "@/lib/site";

/**
 * The home hero, a wordmark under construction: the name set large in Hedvig
 * with its real font guides drawing in, lines rising out of their masks, and
 * the portrait's crop marks closing in. On desktop the pointer measures the
 * name letter by letter (NameMeasure).
 */
export default function HomeHero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        if (arrivedLate()) {
          markMotionReady();
          return;
        }
        const q = gsap.utils.selector(root);
        const split = SplitText.create(q("[data-split]"), {
          type: "lines",
          mask: "lines",
          // The split sits inside the h1, where an aria-label on a span is
          // ignored by screen readers; whole lines keep the text readable.
          aria: "none",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 100, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.05 }),
        });

        const tl = gsap.timeline();
        tl.fromTo(q("[data-anim='enter-marks']"), { "--crop-s": 1.12, "--crop-o": 0 }, { "--crop-s": 1, "--crop-o": 1, duration: 0.3, ease: "power2.out" }, 0.45);
        tl.from(q(".redline__line:first-child"), { scaleX: 0, transformOrigin: "right center", duration: 0.4, ease: "power2.out" }, 0.6);
        tl.from(q(".redline__line:last-child"), { scaleX: 0, transformOrigin: "left center", duration: 0.4, ease: "power2.out" }, 0.6);
        tl.from(q(".redline .label"), { opacity: 0, duration: 0.3, ease: "power1.out" }, 0.75);

        markMotionReady();
        return () => split.revert();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => markMotionReady());
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      data-hero
      className="container grid items-center gap-y-[var(--space-2xl)] py-[var(--space-xl)] lg:min-h-[calc(100svh-96px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-x-[var(--space-3xl)]"
    >
      <div>
        <h1
          data-anim="enter"
          className="max-w-none font-display text-[length:max(var(--text-display),min(17vw,4.5rem))] leading-[1.02] text-ink lg:text-[length:min(8vw,8.5rem)]"
        >
          <MetricGuides drawIn readouts="end" overhang={104} layerClassName="hidden sm:block">
            <NameMeasure>
              <span data-name data-split className="block">
                <span className="block">Anubhav </span>
                <span className="block">Maurya</span>
              </span>
            </NameMeasure>
          </MetricGuides>
        </h1>
        <p data-pitch className="mt-[var(--space-lg)] max-w-[32rem] text-lead text-ink-2">
          I&apos;m a full stack developer in Mumbai, building websites, mobile apps and custom software for shops,
          clinics, restaurants, schools and startups.
        </p>
        <div className="mt-[var(--space-xl)] flex flex-col gap-[var(--space-sm)] sm:flex-row sm:flex-wrap sm:gap-[var(--space-md)]">
          <Link href="/freelance" className="btn btn--primary w-full sm:w-auto">
            See freelance work
          </Link>
          <a href={siteConfig.cv} download className="btn btn--ghost w-full sm:w-auto">
            Download CV
            <FiDownload aria-hidden="true" />
          </a>
        </div>
      </div>

      <Photo entering className="w-full max-w-[20rem] justify-self-center sm:max-w-[24rem] lg:max-w-none lg:justify-self-end" />
    </div>
  );
}
