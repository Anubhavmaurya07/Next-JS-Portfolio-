"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, MOTION_OK } from "@/components/motion/gsap";

/** Where the measure runs: motion allowed, a mouse or trackpad, a wide screen. */
const MEASURE_OK = `${MOTION_OK} and (pointer: fine) and (min-width: 960px)`;

type Box = { ch: string; left: number; right: number; top: number; bottom: number };

/**
 * The pointer measures the name: over the heading, two orange guides snap to
 * the edges of the letter under the pointer and a readout gives its real
 * width ("A 61px"), measured with a Range over that one character. It is
 * decorative and hidden from screen readers; on touch screens, small screens
 * and with reduced motion it never shows.
 */
export default function NameMeasure({ children }: { children: ReactNode }) {
  const root = useRef<HTMLSpanElement>(null);
  const layer = useRef<HTMLSpanElement>(null);
  const left = useRef<HTMLSpanElement>(null);
  const right = useRef<HTMLSpanElement>(null);
  const readout = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const lay = layer.current;
    const l = left.current;
    const r = right.current;
    const out = readout.current;
    if (!el || !lay || !l || !r || !out) return;
    const mq = window.matchMedia(MEASURE_OK);

    let boxes: Box[] = [];
    let shown = -1;
    let visible = false;

    const measure = () => {
      const origin = el.getBoundingClientRect();
      const name = el.querySelector("[data-name]") ?? el;
      const walker = document.createTreeWalker(name, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      boxes = [];
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const text = n.textContent ?? "";
        for (let i = 0; i < text.length; i++) {
          if (!text[i].trim()) continue;
          range.setStart(n, i);
          range.setEnd(n, i + 1);
          const b = range.getBoundingClientRect();
          if (!b.width) continue;
          boxes.push({
            ch: text[i],
            left: b.left - origin.left,
            right: b.right - origin.left,
            top: b.top - origin.top,
            bottom: b.bottom - origin.top,
          });
        }
      }
    };

    const ease = { duration: 0.18, ease: "power3.out" };
    const lx = gsap.quickTo(l, "x", ease);
    const ly = gsap.quickTo(l, "y", ease);
    const rx = gsap.quickTo(r, "x", ease);
    const ry = gsap.quickTo(r, "y", ease);
    const ox = gsap.quickTo(out, "x", ease);
    const oy = gsap.quickTo(out, "y", ease);

    const fade = (on: boolean) => {
      if (on === visible) return;
      visible = on;
      gsap.to(lay, { opacity: on ? 1 : 0, duration: on ? 0.12 : 0.2, ease: "power1.out" });
    };

    const show = (i: number) => {
      const b = boxes[i];
      const h = b.bottom - b.top;
      l.style.height = `${h}px`;
      r.style.height = `${h}px`;
      out.textContent = `${b.ch} ${Math.round(b.right - b.left)}px`;
      if (shown === -1) {
        // First letter: place without gliding in from the corner.
        gsap.set([l, r, out], { y: b.top });
        gsap.set(l, { x: b.left });
        gsap.set(r, { x: b.right });
        gsap.set(out, { x: b.left });
      }
      lx(b.left);
      ly(b.top);
      rx(b.right);
      ry(b.top);
      ox(b.left);
      oy(b.top);
      shown = i;
    };

    const onEnter = () => {
      if (mq.matches) measure();
    };
    const onMove = (e: PointerEvent) => {
      if (!mq.matches) return;
      if (!boxes.length) measure();
      const o = el.getBoundingClientRect();
      const x = e.clientX - o.left;
      const y = e.clientY - o.top;
      let best = -1;
      let dist = Infinity;
      boxes.forEach((b, i) => {
        if (y < b.top || y > b.bottom) return;
        const d = Math.abs((b.left + b.right) / 2 - x);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      if (best === -1) return fade(false);
      if (best !== shown) show(best);
      fade(true);
    };
    const onLeave = () => fade(false);
    const onResize = () => {
      boxes = [];
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      gsap.killTweensOf([lay, l, r, out]);
    };
  }, []);

  return (
    <span ref={root} className="relative block">
      {children}
      <span
        ref={layer}
        data-measure
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0"
      >
        <span ref={left} className="absolute left-0 top-0 w-px bg-accent" />
        <span ref={right} className="absolute left-0 top-0 w-px bg-accent" />
        <span
          ref={readout}
          data-measure-readout
          className="label absolute left-0 top-0 -translate-y-full whitespace-nowrap pb-[var(--space-2xs)] font-body text-xs leading-none tracking-normal"
        />
      </span>
    </span>
  );
}
