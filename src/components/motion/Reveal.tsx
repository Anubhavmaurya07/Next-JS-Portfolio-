"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK, markMotionReady, useGSAP } from "./gsap";

type RevealProps = {
  as?: ElementType;
  /** Seconds between each `[data-reveal]` child. */
  stagger?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Reveals its `[data-reveal]` descendants once, as they scroll into view:
 * up 12px and in from transparent over 0.5s. Without JS, or with reduced
 * motion, the children are simply there.
 */
export default function Reveal({ as: Tag = "div", stagger = 0.04, className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = root.querySelectorAll("[data-reveal]");
        if (!items.length) return;
        gsap.from(items, {
          y: 12,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
          stagger,
          scrollTrigger: { trigger: root, start: "top 85%", once: true },
        });
      });
      markMotionReady();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
