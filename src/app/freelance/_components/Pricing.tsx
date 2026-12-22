"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { gsap, Flip, useGSAP, MOTION_OK } from "@/components/motion/gsap";
import { contactHref, freelanceRates, freelanceSkills, packages } from "@/lib/services";
import { whatsappLink } from "@/lib/site";
import { regionFromHash, type Region } from "@/lib/pricing";
import SectionHead from "./SectionHead";

const REGIONS: { id: Region; label: string }[] = [
  { id: "india", label: "India" },
  { id: "international", label: "International" },
];

/**
 * Prices with an India / International switch. Both panels are in the server
 * HTML; globals.css (`.price-*`) stacks them without JS and shows one at a
 * time with it, without ever moving the page. India is the default and
 * `#international` opens on the other. The switch is a radio group: the ink
 * indicator slides across (Flip) and the chosen panel fades in.
 */
export default function Pricing() {
  const root = useRef<HTMLDivElement>(null);
  const [region, setRegion] = useState<Region>("india");
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);

  // Open on the region the link asked for.
  useEffect(() => {
    if (regionFromHash(window.location.hash) !== "international") return;
    setRegion("international");
    requestAnimationFrame(() => document.getElementById("packages")?.scrollIntoView());
  }, []);

  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        Flip.from(state, { targets: "[data-indicator]", duration: 0.3, ease: "power3.out" });
        gsap.fromTo(`[data-panel="${region}"]`, { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "power1.out" });
      });
    },
    { dependencies: [region], scope: root },
  );

  const choose = (next: Region, focus = false) => {
    if (focus) root.current?.querySelector<HTMLElement>(`[data-region-tab="${next}"]`)?.focus();
    if (next === region) return;
    const indicator = root.current?.querySelector("[data-indicator]");
    if (indicator) flipState.current = Flip.getState(indicator);
    setRegion(next);
    // Keep the choice in the address without scrolling to an anchor.
    window.history.replaceState(null, "", next === "international" ? "#international" : "#packages");
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = REGIONS.findIndex((r) => r.id === region);
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    choose(REGIONS[(i + step + REGIONS.length) % REGIONS.length].id, true);
  };

  return (
    <div ref={root}>
      <SectionHead
        className="mb-[var(--space-xl)]"
        title="Prices"
        lead="Starting prices for businesses in India. Outside India, I work by the hour or quote a fixed price after a free call."
      />

      <div role="radiogroup" aria-label="Show prices for" className="price-switch inline-flex rounded-card border border-ink p-[3px]">
        {REGIONS.map((r) => {
          const active = r.id === region;
          return (
            <button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              data-region-tab={r.id}
              onClick={() => choose(r.id)}
              onKeyDown={onKey}
              className={`relative min-h-[44px] rounded-[2px] px-[var(--space-lg)] text-sm font-medium transition-colors duration-short ${
                active ? "text-paper" : "text-ink-2 hover:text-ink"
              }`}
            >
              {active ? (
                <span data-indicator data-flip-id="price-indicator" aria-hidden="true" className="absolute inset-0 rounded-[2px] bg-ink" />
              ) : null}
              <span className="relative">{r.label}</span>
            </button>
          );
        })}
      </div>

      <div className="price-panels mt-[var(--space-xl)]">
        <div data-panel="india" data-active={region === "india"} className="price-panel">
          <h3 className="price-panel__head mb-[var(--space-lg)] font-display text-title text-ink">Prices in India</h3>
          <ul className="grid border-t border-ink lg:grid-cols-3">
            {packages.map((pkg) => (
              <li
                key={pkg.name}
                data-package
                className="flex flex-col gap-[var(--space-md)] border-b border-rule py-[var(--space-xl)] last:border-b-0 lg:border-b-0 lg:border-l lg:px-[var(--space-xl)] lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-baseline justify-between gap-[var(--space-md)]">
                  <h4 className="font-display text-title leading-tight text-ink">{pkg.name}</h4>
                  {pkg.popular ? <span className="label shrink-0">Most popular</span> : null}
                </div>
                <p className="text-ink-2">{pkg.forWho}</p>
                <p className="font-display text-section leading-none text-ink">{pkg.price ?? "Get a quote"}</p>
                <ul className="flex flex-col gap-[var(--space-xs)]">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex gap-[var(--space-sm)] text-sm leading-relaxed text-ink-2">
                      <span aria-hidden="true" className="dash" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col items-start gap-[var(--space-sm)] pt-[var(--space-sm)]">
                  <a
                    data-whatsapp-cta
                    href={whatsappLink(`Hi Anubhav, I'm interested in the ${pkg.name} package. Can we talk?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={pkg.popular ? "btn btn--primary" : "btn"}
                  >
                    <FaWhatsapp aria-hidden="true" />
                    Ask on WhatsApp
                  </a>
                  <Link href={contactHref(pkg.service)} className="link text-sm font-medium text-ink">
                    Or send the form
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-[var(--space-xl)] grid gap-[var(--space-md)] border-t border-rule pt-[var(--space-lg)] lg:grid-cols-[4fr_8fr] lg:gap-x-[var(--space-2xl)]">
            <p>
              <span className="label block">By the hour</span>
              <span className="font-display text-title text-ink">{freelanceRates[1].value}</span>
            </p>
            <p className="max-w-[62ch] text-ink-2">
              After launch, any package can add a monthly care plan: updates, backups, hosting and fixes handled for
              you. Already have a website someone else built? The care plan covers that too.
            </p>
          </div>
        </div>

        <div id="international" data-panel="international" data-active={region === "international"} className="price-panel">
          <h3 className="price-panel__head mb-[var(--space-lg)] font-display text-title text-ink">
            Working with clients outside India
          </h3>
          <div className="grid border-t border-ink lg:grid-cols-[5fr_7fr]">
            <div className="flex flex-col gap-[var(--space-lg)] py-[var(--space-xl)] lg:pr-[var(--space-2xl)]">
              {[freelanceRates[0], freelanceRates[2]].map((r) => (
                <p key={r.label}>
                  <span className="label block">{r.label}</span>
                  <span className="mt-[var(--space-2xs)] block font-display text-section leading-tight text-ink">{r.value}</span>
                </p>
              ))}
              <p className="max-w-[44ch] text-ink-2">
                Every fixed-price project gets a written quote, with a timeline, before any work starts.
              </p>
              <div className="flex flex-col items-start gap-[var(--space-sm)]">
                <a
                  data-whatsapp-cta
                  href={whatsappLink("Hi Anubhav, I'm outside India and I'd like to book a free call about a project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <FaWhatsapp aria-hidden="true" />
                  Book a free call
                </a>
                <Link href="/contact" className="link text-sm font-medium text-ink">
                  Or send the form
                </Link>
              </div>
            </div>
            <div className="border-t border-rule py-[var(--space-xl)] lg:border-l lg:border-t-0 lg:pl-[var(--space-2xl)]">
              <p className="label mb-[var(--space-xs)]">What I can help with</p>
              <ul className="set">
                {freelanceSkills.map((s) => (
                  <li key={s.title} className="py-[var(--space-md)]">
                    <span className="block font-medium text-ink">{s.title}</span>
                    <span className="mt-[var(--space-2xs)] block text-ink-2">{s.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
