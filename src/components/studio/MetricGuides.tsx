"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { gsap, MOTION_OK } from "@/components/motion/gsap";

type Metrics = {
  /** Offsets from the top of the first line box, in px. */
  cap: number;
  x: number;
  base: number;
  /** The measured heights, in px, for the readouts. */
  capHeight: number;
  xHeight: number;
};

type MetricGuidesProps = {
  children: ReactNode;
  className?: string;
  /**
   * "end" names each guide at its right end, as a type specimen does: the
   * cap height above its line, the x-height and baseline below theirs, so
   * the three never touch. Keep the first line shorter than the longest, or
   * leave room past the text. "none" draws bare guides.
   */
  readouts?: "end" | "none";
  /** How far the guides run past the text on the right, in px. */
  overhang?: number;
  /** Classes for the guide layer, e.g. "hidden sm:block" to keep phones bare. */
  layerClassName?: string;
  /** Draw the guides in along their length the first time they appear. */
  drawIn?: boolean;
};

// useLayoutEffect on the client, nothing on the server.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Draws the font's real cap-height, x-height and baseline across a heading's
 * first line as 1px orange guides, behind the letters. Measured from the
 * computed font with canvas.measureText once webfonts have loaded, and again
 * when the heading resizes. Without JS there are no guides: the heading
 * stands alone.
 */
export default function MetricGuides({
  children,
  className,
  readouts = "end",
  drawIn = false,
  overhang = 0,
  layerClassName,
}: MetricGuidesProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const guidesRef = useRef<HTMLSpanElement>(null);
  const drawn = useRef(false);
  const [m, setM] = useState<Metrics | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;

    const measure = () => {
      if (!alive) return;
      const cs = getComputedStyle(el);
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const capHeight = ctx.measureText("H").actualBoundingBoxAscent;
      const xHeight = ctx.measureText("x").actualBoundingBoxAscent;
      const box = ctx.measureText("Hx");
      const ascent = box.fontBoundingBoxAscent;
      const descent = box.fontBoundingBoxDescent;
      const lh = cs.lineHeight === "normal" ? ascent + descent : parseFloat(cs.lineHeight);
      const base = (lh - (ascent + descent)) / 2 + ascent;
      setM({ cap: base - capHeight, x: base - xHeight, base, capHeight, xHeight });
    };

    document.fonts.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, []);

  // The first time the guides exist, draw them in (before that frame paints).
  useIsoLayoutEffect(() => {
    if (!m || drawn.current || !drawIn || !guidesRef.current) return;
    drawn.current = true;
    if (!window.matchMedia(MOTION_OK).matches) return;
    const lines = guidesRef.current.querySelectorAll("[data-anim='guide']");
    const labels = guidesRef.current.querySelectorAll("[data-readout]");
    gsap.from(lines, { scaleX: 0, transformOrigin: "left center", duration: 0.5, stagger: 0.06, ease: "power2.out" });
    gsap.from(labels, { opacity: 0, duration: 0.3, stagger: 0.06, delay: 0.3, ease: "power1.out" });
  }, [m, drawIn]);

  const guides = m
    ? [
        { key: "cap", top: m.cap, text: `Cap height ${Math.round(m.capHeight)}`, above: true },
        { key: "x", top: m.x, text: `x-height ${Math.round(m.xHeight)}`, above: false },
        { key: "base", top: m.base, text: "Baseline", above: false },
      ]
    : [];

  return (
    <span ref={ref} className={cn("relative isolate inline-block", className)}>
      {children}
      {guides.length > 0 && (
        <span
          ref={guidesRef}
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-y-0 -left-4 -z-10", layerClassName)}
          style={{ right: -overhang }}
        >
          {guides.map((g) => (
            <span key={g.key} className="absolute inset-x-0" style={{ top: Math.round(g.top) }}>
              <span data-anim="guide" className="guide block" />
              {readouts === "end" && (
                <span
                  data-readout
                  className={cn(
                    "label absolute right-0 whitespace-nowrap font-body text-xs leading-none tracking-normal",
                    g.above ? "bottom-[calc(100%+4px)]" : "top-[calc(100%+4px)]",
                  )}
                >
                  {g.text}
                </span>
              )}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
