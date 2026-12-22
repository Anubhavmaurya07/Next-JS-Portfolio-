"use client";

import { useRef } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import Proof from "@/components/studio/Proof";
import MetricGuides from "@/components/studio/MetricGuides";
import { gsap, SplitText, useGSAP, MOTION_OK, markMotionReady, arrivedLate } from "@/components/motion/gsap";
import { whatsappLink } from "@/lib/site";
import { clientWork } from "@/lib/clientWork";

const work = clientWork.find((w) => w.slug === "the-wearable-art");
const shot = work?.image;

/**
 * The first screen of /freelance: what Anubhav builds, who for, the two ways
 * to start, and a real piece of work beside it as a crop-marked proof.
 *
 * On load the proof assembles: the headline's lines rise out of their masks
 * while its true metric guides draw across it, the crop marks close in on the
 * screenshot, and the redline draws out to the file's real size. About 1.1s.
 * Under reduced motion, or without JS, the finished hero shows at once.
 */
export default function FreelanceHero() {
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

        // Lines rise out of their masks. autoSplit re-splits once webfonts
        // land or the column resizes; the returned tween follows along.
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
        // Crop marks close in on the screenshot.
        tl.fromTo(q("[data-anim='enter-marks']"), { "--crop-s": 1.12, "--crop-o": 0 }, { "--crop-s": 1, "--crop-o": 1, duration: 0.3, ease: "power2.out" }, 0.45);
        // The redline draws outward from its readout to the real size.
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
      className="container grid items-center gap-y-8 py-8 sm:gap-y-[var(--space-xl)] sm:py-[var(--space-2xl)] lg:min-h-[calc(100svh-96px)] lg:grid-cols-[5fr_7fr] lg:gap-x-[var(--space-2xl)] lg:py-[var(--space-xl)]"
    >
      {/* The headline is sized to its own column (cqi) so its longest line,
          "for your business." (8.13em in Hedvig), always fits on one line. */}
      <div className="max-w-[34rem] [container-type:inline-size]">
        <h1
          data-anim="enter"
          className="font-display text-[length:min(var(--text-display),11.8cqi)] leading-[1.04] text-ink"
        >
          <MetricGuides drawIn readouts="end" overhang={48} layerClassName="hidden sm:block">
            <span data-split className="block">
              <span className="block">Websites, apps </span>
              <span className="block">and software </span>
              <span className="block">for your business.</span>
            </span>
          </MetricGuides>
        </h1>
        <p data-hero-sentence className="mt-[var(--space-lg)] max-w-[30rem] text-lead text-ink-2">
          I work from Mumbai with businesses in India and abroad.
        </p>
        <div className="mt-8 flex flex-col gap-[var(--space-sm)] sm:mt-[var(--space-xl)] sm:flex-row sm:flex-wrap sm:gap-[var(--space-md)]">
          <a
            data-whatsapp-cta
            href={whatsappLink("Hi Anubhav, I'd like to hire you for a freelance project. Can we talk?")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary w-full sm:w-auto"
          >
            <FaWhatsapp aria-hidden="true" className="text-[1.25rem]" />
            Chat on WhatsApp
          </a>
          <Link href="/contact" className="btn btn--ghost w-full sm:w-auto">
            Get a free quote
          </Link>
        </div>
      </div>

      {shot && work && (
        <Proof
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          priority
          entering
          sizes="(min-width: 960px) 52vw, 100vw"
        >
          <span className="label">
            {work.title}, a {work.kind} I run
          </span>
        </Proof>
      )}
    </div>
  );
}
