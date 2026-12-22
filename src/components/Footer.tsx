import { siteConfig, whatsappLink } from "@/lib/site";
import Wordmark from "./Wordmark";

const rows: { term: string; href: string; text: string; external?: boolean; download?: boolean }[] = [
  { term: "Email", href: `mailto:${siteConfig.email}`, text: siteConfig.email },
  { term: "Phone", href: `tel:+${siteConfig.whatsapp}`, text: siteConfig.phone },
  { term: "WhatsApp", href: whatsappLink(), text: "Message on WhatsApp", external: true },
  { term: "LinkedIn", href: siteConfig.linkedin, text: "Anubhav Maurya", external: true },
  { term: "GitHub", href: siteConfig.github, text: "Anubhavmaurya07", external: true },
  { term: "CV", href: siteConfig.cv, text: "Download the PDF", download: true },
];

const Footer = () => (
  <footer className="proof proof--up mt-[var(--section-gap)]">
    <div className="container">
      <div className="grid gap-10 border-t border-ink pb-12 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-[34ch] text-ink-2">
            Websites, apps and custom software, built in Mumbai for businesses in India and the Gulf.
          </p>
        </div>
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((row) => (
            <div key={row.term} className="min-w-0">
              <dt className="label">{row.term}</dt>
              <dd className="m-0 mt-1">
                {/* Plain <a>: mail, phone, files and other sites are not routes,
                    and next/link would prefetch them as if they were. */}
                <a
                  href={row.href}
                  className="link break-words text-ink"
                  {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(row.download ? { download: true } : {})}
                >
                  {row.text}
                </a>
              </dd>
            </div>
          ))}
          <div className="min-w-0">
            <dt className="label">Location</dt>
            <dd className="m-0 mt-1 text-ink">
              {siteConfig.location}
              <span className="block text-ink-2">IST, UTC+5:30</span>
            </dd>
          </div>
        </dl>
      </div>
      <p className="label border-t border-rule py-6">© {new Date().getFullYear()} {siteConfig.name}</p>
    </div>
  </footer>
);

export default Footer;
