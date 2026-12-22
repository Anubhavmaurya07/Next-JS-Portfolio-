import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig, whatsappLink } from "@/lib/site";

/** The final ask, on the proof ground: WhatsApp, the quote form, email, time zone and languages. */
export default function HireAsk() {
  return (
    <div className="container grid gap-y-[var(--space-2xl)] py-[var(--space-3xl)] lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-x-[var(--space-2xl)]">
      <div>
        <h2 className="max-w-[16ch] font-display text-display-s leading-[1.05] text-ink">Tell me about your project</h2>
        <p className="mt-[var(--space-lg)] max-w-[38rem] text-lead text-ink-2">
          Message me on WhatsApp or send the form. I&apos;ll get back to you with ideas and a free quote, no technical
          knowledge needed.
        </p>
        <div className="mt-[var(--space-xl)] flex flex-col gap-[var(--space-sm)] sm:flex-row sm:flex-wrap sm:gap-[var(--space-md)]">
          <a
            data-whatsapp-cta
            href={whatsappLink("Hi Anubhav, I'd like to hire you for a freelance project. Can we talk?")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary w-full sm:w-auto"
          >
            <FaWhatsapp aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <Link href="/contact" className="btn w-full sm:w-auto">
            Send the quote form
          </Link>
        </div>
      </div>
      <dl className="set">
        <div className="grid gap-x-[var(--space-md)] gap-y-[var(--space-3xs)] py-[var(--space-md)] sm:grid-cols-[7rem_minmax(0,1fr)]">
          <dt className="label">Email</dt>
          <dd>
            <a href={`mailto:${siteConfig.email}`} className="link text-ink">
              {siteConfig.email}
            </a>
          </dd>
        </div>
        <div className="grid gap-x-[var(--space-md)] gap-y-[var(--space-3xs)] py-[var(--space-md)] sm:grid-cols-[7rem_minmax(0,1fr)]">
          <dt className="label">Time zone</dt>
          <dd className="text-ink">IST, UTC+5:30 (Mumbai)</dd>
        </div>
        <div className="grid gap-x-[var(--space-md)] gap-y-[var(--space-3xs)] py-[var(--space-md)] sm:grid-cols-[7rem_minmax(0,1fr)]">
          <dt className="label">Languages</dt>
          <dd className="text-ink">English, Hindi</dd>
        </div>
      </dl>
    </div>
  );
}
