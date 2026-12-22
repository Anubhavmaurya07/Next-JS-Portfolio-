"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaJs, FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { SiTailwindcss, SiNextdotjs, SiExpress, SiMongodb, SiRedux, SiRedis, SiMui, SiJsonwebtokens } from "react-icons/si";

import { Tabs, TabsContent, TabsTrigger, TabsList } from "@/components/ui/tabs";
import RiseHeading from "@/components/motion/RiseHeading";
import { gsap, ScrollTrigger, SCROLL_OK, useGSAP } from "@/components/motion/gsap";
import { siteConfig, yearsOfExperience } from "@/lib/site";

// about data
const about = {
  title: "About me",
  description :
    "Full Stack MERN Developer building scalable web applications end to end: REST APIs, MongoDB aggregation pipelines and performance-tuned React frontends. I care about response times, clean architecture and interfaces that stay fast as they grow.",
  info : [
    {
      fieldName : "Name",
      fieldValue : siteConfig.name,
    },
    {
      fieldName : "Phone",
      fieldValue : siteConfig.phone,
    },
    {
      fieldName : "Experience",
      fieldValue : `${yearsOfExperience()}+ years`,
    },
    {
      fieldName : "Location",
      fieldValue : siteConfig.location,
    },
    {
      fieldName : "Nationality",
      fieldValue : "Indian",
    },
    {
      fieldName : "Email",
      fieldValue : siteConfig.email,
    },
    {
      fieldName : "Languages",
      fieldValue : "English, Hindi",
    },
  ]
};

// experience data
type ExperienceItem = {
  company: string;
  position: string;
  duration: string;
  points: string[];
  // Optional deep-dive: named systems owned within the role.
  systems?: { name: string; summary: string; details: string[] }[];
};

const experience: { title: string; description: string; items: ExperienceItem[] } = {
  title : "My Experience",
  description : `Full Stack Developer with ${yearsOfExperience()}+ years of hands-on experience building scalable web applications, from REST API design and MongoDB optimisation through to performance-tuned React frontends.`,
  items : [
    {
      company : "Freelance",
      position : "Freelance Web Developer",
      duration : "Oct 2026 - Present",
      points : [
        "Off Route (Dubai): Next.js brand website with an interactive 3D product bottle and a scroll-driven photo and video story. In progress.",
        "SFR Management Solutions: 8-page redesign of a certification and audit consultancy website, in two design directions, with desktop and mobile previews.",
        "Gulf consulting firm: video-led website with separate desktop and phone films, built with my own Swift video tools and hosted on Cloudflare Pages.",
        "The Wearable Art: redesign prototype of my own Shopify jewellery store, built on its live product data.",
        "Meta ad creatives (Reels, carousel and image ads) for my web studio, rendered with Swift and headless Chrome.",
        "Designed the whole website for Bawa Fitness, and for DaylyBody designed the website, configured its Shopify store and integrated Razorpay payments.",
      ],
    },
    {
      company : "Travkings Tours and Travels",
      position : "Senior Software Engineer",
      duration : "Apr 2026 - Present",
      points : [
        "Own the full product suite end to end: a multi-branch travel ERP, a sales CRM, an internal communications platform and the public booking website.",
        "Architected a shared-database integration where the CRM acts as source of truth for commercial documents and pushes bookings and payments into the ERP as accounting vouchers.",
        "Work across Node.js/Express, MongoDB, React, Next.js and React Native, with deployments on AWS EC2 behind nginx and pm2.",
      ],
      systems : [
        {
          name : "KBiz-360 ERP",
          summary : "Multi-branch, multi-currency double-entry accounting and operations platform for a travel business.",
          details : [
            "Built a Tally-compatible posting engine over a 28-group chart of accounts, with per-branch ledger codes and branch-local currencies.",
            "Implemented seven voucher types with bill-wise settlement, on-account allocation and a three-level check → verify → approve authorisation chain.",
            "Automated inter-branch transactions with stateless mirror matching and three-way reconciliation across paired branch ledgers.",
            "Delivered statutory handling for GST, TDS and TCS, including automatic tax posting and jurisdiction-aware rate selection.",
            "Built the financial reporting suite: Day Book, Trial Balance, Cash Book, P&L, Balance Sheet, notes to financial statements and AR/AP ageing.",
            "Designed bank reconciliation supporting many-to-many statement-to-ledger matching, with a verify → freeze → certify → lock approval ladder.",
            "Added IATA BSP statement import via PDF parsing, plus a fifteen-day bill-level cash-flow plan built on the BSP settlement calendar.",
            "Implemented an FX model with USD mirror ledgers and realised gain/loss recognition in the book currency.",
          ],
        },
        {
          name : "Sales CRM",
          summary : "Enquiry-to-booking pipeline covering proposals, approvals and payment capture.",
          details : [
            "Built a 43-entity Express and Mongoose backend with role-based access control and per-user permission grants.",
            "Implemented the query → proposal → confirmation → booking workflow, including multi-option live fare proposals a client selects from at confirmation.",
            "Generated branded PDF proposals and invoices with template versioning and cache invalidation on edit.",
            "Integrated per-user Outlook mailboxes through the Microsoft Graph API and a WhatsApp Business webhook for client messaging.",
            "Offloaded long-running work to BullMQ background workers.",
          ],
        },
        {
          name : "Smart Connect",
          summary : "Internal communications and workforce app for iOS, Android and web.",
          details : [
            "Built a chat suite at parity with mainstream messengers: direct messages, groups, departments, mentions, forwarding, attachments and deep message search.",
            "Implemented local-first message storage so history stays instantly available offline and syncs on reconnect.",
            "Delivered geofenced attendance with radius and Wi-Fi verification, plus automatic branch-local end-of-day checkout.",
            "Shipped an iOS home-screen widget with WidgetKit and server-driven push notification badge counts.",
            "Published to the Play Store and paired with a browser-based web client.",
          ],
        },
        {
          name : "Travkings Booking Engine",
          summary : "Public-facing website and B2C flight booking platform.",
          details : [
            "Integrated a GDS supplier API end to end: availability search, fare rules, booking, PNR polling and ticket issuance.",
            "Built the internal-to-supplier payload mapper that translates the platform booking model into the provider contract.",
            "Deployed on a dedicated EC2 instance behind nginx with pm2 process management and CI-driven releases.",
          ],
        },
      ],
    },
    {
      company : "Binny's Jewellery Pvt Ltd",
      position : "Full-Stack MERN Developer",
      duration : "May 2025 - Apr 2026",
      points : [
        "Built and optimised REST APIs, improving response time by 35-40%.",
        "Implemented MongoDB aggregation pipelines, indexing and query optimisation.",
        "Integrated Redux / React Query for state management and API caching.",
        "Improved frontend performance with code splitting, lazy loading and memoisation.",
        "Implemented authentication and role-based access control.",
      ],
    },
    {
      company : "Xircls Pvt Ltd",
      position : "Frontend Developer (Intern)",
      duration : "Jun 2024 - Dec 2024",
      points : [
        "Built reusable UI components with React Hooks and functional components.",
        "Converted Figma designs into responsive, accessible layouts.",
        "Reduced unnecessary re-renders and improved rendering performance.",
      ],
    },
    {
      company : "Digilateral Solution",
      position : "Backend Developer (Intern)",
      duration : "Jan 2024 - May 2024",
      points : [
        "Developed RESTful APIs with Node.js and Express.js.",
        "Implemented JWT authentication and middleware validation.",
        "Built CRUD operations with MongoDB and Mongoose on an MVC architecture.",
      ],
    },
  ]
};

// education data
const education = {
  title : "My Education",
  description : "Graduated with a B.Sc in Information Technology from the University of Mumbai, where I built a foundation in data structures, systems and software architecture, and taught myself full-stack development alongside it.",
  items : [
    {
      institution : "University of Mumbai",
      degree : "BSc Information Technology",
      duration : "2022 - 2025",
      marks: "9.6 CGPA"
    },
    {
      institution : "Children Senior Secondary School, Azamgarh",
      degree : "CBSE - Class XII",
      duration : "2020 - 2022",
      marks : "88%",
    },
  ]
};

// skills data
const skills = {
  title : "My Skills",
  description : "Full Stack Developer working across the MERN stack and Next.js, with a focus on REST API design, MongoDB aggregation, background job processing and frontend performance.",
  items : [
    { icon : <FaJs />, name : "JavaScript" },
    { icon : <FaReact />, name : "React JS" },
    { icon : <SiNextdotjs />, name : "Next JS" },
    { icon : <SiRedux />, name : "Redux / RTK Query" },
    { icon : <FaNodeJs />, name : "Node JS" },
    { icon : <SiExpress />, name : "Express JS" },
    { icon : <SiMongodb />, name : "Mongo DB" },
    { icon : <SiRedis />, name : "Redis / BullMQ" },
    { icon : <SiTailwindcss />, name : "Tailwind CSS" },
    { icon : <SiMui />, name : "Material UI" },
    { icon : <SiJsonwebtokens />, name : "JWT Auth" },
    { icon : <FaGitAlt />, name : "Git" },
  ]
};

const TABS = [
  { value: "experience", label: "Experience" },
  { value: "education", label: "Education" },
  { value: "skills", label: "Skills" },
  { value: "about", label: "About me" },
] as const;

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** The small accent dash used for list points across the site. */
const Dash = () => <span aria-hidden="true" className="dash" />;

/** A panel's own head: its title and one paragraph. */
/** The tab names the panel on screen; its heading stays for screen readers. */
function PanelHead({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-[var(--space-2xl)] max-w-[44rem]">
      <h3 className="sr-only">{title}</h3>
      <p className="text-ink-2">{description}</p>
    </div>
  );
}

/**
 * Experience as a timeline: dates on the left, the role on the right, a rule
 * between them with a tick at each role. With scroll motion allowed, a 1px
 * ink guide draws down the rule as the list scrolls past.
 */
function ExperienceTimeline() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(SCROLL_OK, () => {
        const el = root.current;
        if (!el) return;
        gsap.fromTo(
          '[data-anim="timeline"]',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 70%", scrub: 0.4 },
          },
        );
        // Opening a system row changes the list's length.
        const refresh = () => ScrollTrigger.refresh();
        el.addEventListener("toggle", refresh, true);
        return () => el.removeEventListener("toggle", refresh, true);
      });
    },
    { scope: root },
  );

  const rail = "left-[4px] lg:left-[calc(12rem+var(--space-2xl)/2)]";

  return (
    <div ref={root} data-timeline className="relative">
      <span aria-hidden="true" className={`absolute inset-y-0 w-px bg-rule ${rail}`} />
      <span aria-hidden="true" data-anim="timeline" className={`absolute inset-y-0 w-px origin-top bg-ink-2 ${rail}`} />
      <ol>
        {experience.items.map((item) => (
          <li
            key={item.company}
            className="relative grid gap-y-[var(--space-2xs)] pb-[var(--space-2xl)] pl-[var(--space-xl)] last:pb-0 lg:grid-cols-[12rem_minmax(0,1fr)] lg:items-baseline lg:gap-x-[var(--space-2xl)] lg:pl-0"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-[calc(var(--text-title)*0.62+1.6rem)] h-px w-[9px] bg-ink lg:left-[calc(12rem+var(--space-2xl)/2-4px)] lg:top-[calc(var(--text-title)*0.62)]"
            />
            <p className="label num">{item.duration}</p>
            <div className="min-w-0">
              <h4 className="font-display text-title leading-[1.25] text-ink">{item.position}</h4>
              <p className="mt-[var(--space-2xs)] text-ink-2">{item.company}</p>
              <ul className="mt-[var(--space-md)] flex max-w-[68ch] flex-col gap-[var(--space-xs)]">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-[var(--space-sm)] leading-relaxed text-ink-2">
                    <Dash />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {item.systems ? (
                <div className="mt-[var(--space-xl)]">
                  <p className="label mb-[var(--space-xs)]">Systems built</p>
                  <div className="set">
                    {item.systems.map((system) => (
                      <details key={system.name} className="group/sys">
                        <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_1rem] gap-x-[var(--space-md)] gap-y-[var(--space-2xs)] py-[var(--space-md)] [&::-webkit-details-marker]:hidden">
                          <span className="font-medium text-ink underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-short group-hover/sys:decoration-accent">
                            {system.name}
                          </span>
                          <span aria-hidden="true" className="relative row-span-2 mt-[0.35em] h-3 w-3">
                            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink" />
                            <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink transition-transform duration-short ease-out group-open/sys:scale-y-0" />
                          </span>
                          <span className="text-sm text-ink-2">{system.summary}</span>
                        </summary>
                        <ul className="pb-[var(--space-md)] lg:columns-2 lg:gap-x-[var(--space-2xl)]">
                          {system.details.map((detail) => (
                            <li key={detail} className="flex gap-[var(--space-sm)] break-inside-avoid pb-[var(--space-xs)] text-sm leading-relaxed text-ink-2">
                              <Dash />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Resume() {
  const [tab, setTab] = useState<string>("experience");
  const list = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const panels = useRef<HTMLDivElement>(null);

  // The tab bar sticks to the top while reading. A choice made from deep in
  // a long panel starts the new panel at its top, just under the bar.
  const choose = (value: string) => {
    setTab(value);
    const bar = list.current;
    const start = panels.current;
    if (!bar || !start || start.getBoundingClientRect().top >= bar.getBoundingClientRect().bottom) return;
    requestAnimationFrame(() => {
      window.scrollTo({ top: window.scrollY + start.getBoundingClientRect().top - bar.offsetHeight });
    });
  };

  // The tab marker slides under the chosen tab (transform only). Until it has
  // measured once, the tab's own underline shows (and stays, without JS).
  useIsoLayoutEffect(() => {
    const l = list.current;
    const m = marker.current;
    if (!l || !m) return;
    const place = () => {
      const active = l.querySelector<HTMLElement>('[role="tab"][data-state="active"]');
      if (!active) return;
      m.style.transform = `translateX(${active.offsetLeft}px) scaleX(${active.offsetWidth / 100})`;
      l.setAttribute("data-tabs-measured", "");
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(l);
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [tab]);

  // Positions measured while the experience panel was hidden are stale.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [tab]);

  return (
    <main className="container pb-[var(--space-3xl)]">
      <div className="pb-[var(--space-2xl)] pt-[var(--space-xl)]">
        <RiseHeading as="h1" className="font-display text-display leading-[1.02] text-ink">
          Resume
        </RiseHeading>
        <p className="mt-[var(--space-md)] max-w-[40rem] text-lead text-ink-2">{siteConfig.description}</p>
        <a href={siteConfig.cv} download className="btn btn--primary mt-[var(--space-lg)]">
          Download CV
          <FiDownload aria-hidden="true" />
        </a>
      </div>

      <Tabs value={tab} onValueChange={choose}>
        <TabsList
          ref={list}
          className="resume-tabs sticky top-0 z-[var(--z-raised)] flex w-full gap-[var(--space-lg)] bg-paper sm:gap-[var(--space-xl)]"
        >
          {TABS.map((t) => (
            <TabsTrigger key={t.value} value={t.value} className="text-sm sm:text-base">
              {t.label}
            </TabsTrigger>
          ))}
          <span
            ref={marker}
            aria-hidden="true"
            data-tab-indicator
            className="pointer-events-none absolute -bottom-px left-0 h-[2px] w-[100px] origin-left bg-ink opacity-0 transition-transform duration-short ease-out [[data-tabs-measured]_&]:opacity-100"
          />
        </TabsList>

        <div ref={panels} className="pt-[var(--space-2xl)]">
          <TabsContent value="experience" forceMount className="resume-panel data-[state=inactive]:hidden">
            <PanelHead title={experience.title} description={experience.description} />
            <ExperienceTimeline />
          </TabsContent>

          <TabsContent value="education" forceMount className="resume-panel data-[state=inactive]:hidden">
            <PanelHead title={education.title} description={education.description} />
            <ol className="set">
              {education.items.map((item) => (
                <li
                  key={item.institution}
                  className="grid gap-y-[var(--space-2xs)] py-[var(--space-lg)] lg:grid-cols-[12rem_minmax(0,1fr)_auto] lg:items-baseline lg:gap-x-[var(--space-2xl)]"
                >
                  <p className="label num">{item.duration}</p>
                  <div>
                    <h4 className="font-display text-title leading-[1.25] text-ink">{item.degree}</h4>
                    <p className="mt-[var(--space-2xs)] text-ink-2">{item.institution}</p>
                  </div>
                  <p className="num font-display text-title text-ink">{item.marks}</p>
                </li>
              ))}
            </ol>
          </TabsContent>

          <TabsContent value="skills" forceMount className="resume-panel data-[state=inactive]:hidden">
            <PanelHead title={skills.title} description={skills.description} />
            <ul className="grid border-t border-ink sm:grid-cols-2 sm:gap-x-[var(--space-xl)] lg:grid-cols-3 lg:gap-x-[var(--space-2xl)]">
              {skills.items.map((skill) => (
                <li key={skill.name} className="flex items-center gap-[var(--space-md)] border-b border-rule py-[var(--space-md)]">
                  <span aria-hidden="true" className="text-2xl text-ink-2">
                    {skill.icon}
                  </span>
                  <span className="text-ink">{skill.name}</span>
                </li>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="about" forceMount className="resume-panel data-[state=inactive]:hidden">
            <PanelHead title={about.title} description={about.description} />
            <dl className="grid border-t border-ink sm:grid-cols-2 sm:gap-x-[var(--space-2xl)]">
              {about.info.map((item) => (
                <div
                  key={item.fieldName}
                  className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-[var(--space-md)] border-b border-rule py-[var(--space-md)]"
                >
                  <dt className="label">{item.fieldName}</dt>
                  <dd className="text-ink">{item.fieldValue}</dd>
                </div>
              ))}
            </dl>
          </TabsContent>
        </div>
      </Tabs>
    </main>
  );
}
