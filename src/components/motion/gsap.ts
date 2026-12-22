"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

// Register once, in the browser only.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP);
}

/** Motion of any kind runs only when the visitor has not asked for less. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Scroll-linked and pinned motion also needs a tablet-sized screen: wide, and
 * tall enough to pin a panel in (not a phone held sideways). globals.css
 * repeats this query for the sample track.
 */
export const SCROLL_OK = "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (min-height: 600px)";

/**
 * Call at the end of a useGSAP setup, after its from-states are set.
 * It tells the CSS safety net (globals.css) that GSAP now owns
 * `[data-anim]` pieces, so the net stops hiding or forcing them.
 */
export function markMotionReady(): void {
  document.documentElement.classList.add("gsap-ready");
}

/**
 * True when GSAP arrived after the 2.5s safety reveal: the visitor has
 * already seen the finished page, so entrances should not replay.
 */
export function arrivedLate(): boolean {
  return (
    document.documentElement.classList.contains("js-ready") &&
    !document.documentElement.classList.contains("gsap-ready")
  );
}

export { gsap, ScrollTrigger, SplitText, Flip, useGSAP };
