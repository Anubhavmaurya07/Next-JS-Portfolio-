"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, MOTION_OK, arrivedLate, markMotionReady, useGSAP } from "./gsap";

type RiseHeadingProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

/**
 * A page heading whose lines rise out of their masks on load (SplitText),
 * as the /freelance headline does. It starts hidden under html.js until GSAP
 * takes over (globals.css safety net); without JS, with reduced motion, or
 * when GSAP arrives late, it is simply there.
 */
export default function RiseHeading({ as: Tag = "h1", className, children }: RiseHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (arrivedLate() || !ref.current) {
          markMotionReady();
          return;
        }
        const split = SplitText.create(ref.current, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 100, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.05 }),
        });
        markMotionReady();
        return () => split.revert();
      });
      mm.add("(prefers-reduced-motion: reduce)", () => markMotionReady());
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} data-anim="enter" className={className}>
      {children}
    </Tag>
  );
}
