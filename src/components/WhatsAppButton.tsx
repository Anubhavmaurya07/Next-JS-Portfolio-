"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/site";

// Floating "chat on WhatsApp" button, shown on every page. For clients in
// India this is usually the quickest way to start a conversation. An ink disc
// with a paper icon, so it sits in the Studio palette and never competes with
// the one orange action on the page.
//
// Not on /contact, which has its own. On a page that has its own WhatsApp action ([data-whatsapp-cta]), the disc
// waits until that action has scrolled out of view, so the two never sit on
// one screen. CSS hides it from the first paint (globals.css, .wa-float);
// this only reports whether any such action is on screen.
const WhatsAppButton = () => {
  const pathname = usePathname();
  const [show, setShow] = useState<boolean | null>(null);

  useEffect(() => {
    const ctas = document.querySelectorAll("[data-whatsapp-cta]");
    if (ctas.length === 0) {
      setShow(true);
      return;
    }
    const inView = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      setShow(inView.size === 0);
    });
    ctas.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [pathname]);

  // The contact page lists WhatsApp itself, and on a phone a floating disc
  // would ride over the form's fields and its Send button.
  if (pathname === "/contact") return null;

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Anubhav on WhatsApp"
      title="Chat on WhatsApp"
      data-show={show === null ? undefined : String(show)}
      className="wa-float fixed bottom-5 right-5 z-[var(--z-sticky)] flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper shadow-sheet hover:bg-ink-2 xl:bottom-8 xl:right-8"
    >
      <FaWhatsapp className="shrink-0 text-[1.75rem]" aria-hidden="true" />
    </a>
  );
};

export default WhatsAppButton;
