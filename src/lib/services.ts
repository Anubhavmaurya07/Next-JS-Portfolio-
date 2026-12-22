// Everything a client can hire for, in one place. The services page, the
// packages and the contact form's "Select a service" list all read from here,
// so renaming a service only happens once.

export const SERVICE_OPTIONS = [
  "Business Website",
  "Personal / Portfolio Website",
  "Mobile App",
  "Custom Software (CRM, booking, dashboard)",
  "Website Care & Updates",
  "Something else",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const contactHref = (service: ServiceOption) =>
  `/contact?service=${encodeURIComponent(service)}`;

export const services: {
  num: string;
  title: string;
  /** One line for the /freelance list; `description` is the full version. */
  short: string;
  description: string;
  service: ServiceOption;
}[] = [
  {
    num: "01",
    title: "Business Websites",
    short: "A fast, mobile-friendly site or simple online store that turns visitors into calls, WhatsApp enquiries and orders.",
    description:
      "A fast, mobile-friendly website, or a simple online store, that makes your business look trustworthy and turns visitors into calls, WhatsApp enquiries and orders. For any kind of business: shops, clinics, restaurants, salons, gyms, schools and offices. Google Maps, an enquiry form and a WhatsApp button come built in.",
    service: "Business Website",
  },
  {
    num: "02",
    title: "Mobile Apps",
    short: "Android and iPhone apps for your customers or your team: bookings, orders, loyalty points or staff attendance.",
    description:
      "Android and iPhone apps for your customers or your team: bookings, orders, loyalty points, staff attendance or team chat. One codebase runs on both kinds of phone, so it costs less to build and maintain. I've built and published a staff app on the Play Store that's used across branches in three countries.",
    service: "Mobile App",
  },
  {
    num: "03",
    title: "Custom Business Software",
    short: "Booking systems, CRMs, billing and admin dashboards built around how your business actually works.",
    description:
      "Booking systems, CRMs, billing and admin dashboards built around how your business actually works, so your team stops juggling Excel sheets and WhatsApp groups. I've built the accounting system, sales CRM and booking engine a travel company runs on every day.",
    service: "Custom Software (CRM, booking, dashboard)",
  },
  {
    num: "04",
    title: "Personal & Portfolio Websites",
    short: "One link that shows who you are and what you've done, for doctors, lawyers, coaches, creators and job seekers.",
    description:
      "One link that shows who you are and what you've done, for doctors, lawyers, coaches, creators and job seekers. Your work, reviews and contact details in a clean site you can share on WhatsApp, LinkedIn and Instagram. (You're looking at one.)",
    service: "Personal / Portfolio Website",
  },
  {
    num: "05",
    title: "Website & App Care",
    short: "Your website or app kept fast, secure and up to date on a simple monthly plan.",
    description:
      "Your website or app kept fast, secure and up to date without you thinking about it: content and price changes, new pages, backups, hosting and domain renewals, and quick fixes, on a simple monthly plan.",
    service: "Website Care & Updates",
  },
];

// Set `price` to a string like "₹9,999" (or "From ₹9,999") to show it on the
// card. Left as null, the card shows "Get a quote" instead.
export const packages: {
  name: string;
  forWho: string;
  price: string | null;
  features: string[];
  popular?: boolean;
  service: ServiceOption;
}[] = [
  {
    name: "Starter Website",
    forWho: "For a shop, clinic or salon that needs to be found online.",
    price: "From ₹9,999",
    features: [
      "One-page website that looks great on phones",
      "Call and WhatsApp buttons",
      "Google Maps location and enquiry form",
      "Basic Google search setup",
      "Connected to your own domain name",
    ],
    service: "Business Website",
  },
  {
    name: "Business Website",
    forWho: "For a business that wants to show its services, photos and reviews.",
    price: "From ₹24,999",
    popular: true,
    features: [
      "Up to 5 pages: Home, About, Services, Gallery, Contact",
      "Everything in Starter",
      "Enquiry form that emails you instantly",
      "Photo gallery and customer reviews",
      "Speed and Google search optimisation",
    ],
    service: "Business Website",
  },
  {
    name: "Custom Software & Apps",
    forWho: "For a business that has outgrown Excel sheets and WhatsApp groups.",
    price: "From ₹75,000",
    features: [
      "Mobile app, booking system, CRM or admin dashboard",
      "Built around how your team actually works",
      "Staff logins with the right access for each role",
      "Reports you can download any time",
      "A free call first to plan exactly what you need",
    ],
    service: "Custom Software (CRM, booking, dashboard)",
  },
];

// Freelance terms for clients hiring by the hour or by project, including
// clients outside India. Shown on the services page under "Hire me".
export const freelanceRates = [
  { label: "Clients outside India", value: "$30 / hour" },
  { label: "Clients in India", value: "₹1,500 / hour" },
  { label: "Fixed-price projects", value: "Quoted after a free call" },
];

export const freelanceSkills: { title: string; detail: string }[] = [
  {
    title: "Web apps and dashboards",
    detail: "React, Next.js, Node.js and MongoDB, from first version to launch.",
  },
  {
    title: "API integrations",
    detail:
      "Flight supplier APIs, WhatsApp Business, Microsoft Graph email, and booking and payment flows.",
  },
  {
    title: "Shopify stores",
    detail: "Store setup, product catalogues, theme fixes and speed.",
  },
  {
    title: "Fixes and upkeep",
    detail: "Bug fixes, speed work and monthly care, including sites someone else built.",
  },
];

export const freelanceSteps: { title: string; detail: string }[] = [
  {
    title: "Free call",
    detail: "You tell me what you need, and I ask the questions that matter.",
  },
  {
    title: "Written quote",
    detail: "A fixed price or an hourly estimate, with a timeline, before any work starts.",
  },
  {
    title: "Milestones",
    detail: "You see working progress at each step and pay per milestone.",
  },
  {
    title: "Handover",
    detail: "Code, logins and a short guide, so the work stays yours.",
  },
];
