// Freelance and client work outside the full-time roles on the resume. Only
// what is confirmed goes here: leave a client unnamed until they agree to be
// named, and add a link only once the work is live and the client is happy
// for it to be shared.
export type ClientWork = {
  slug: string;
  kind: string;
  year: string;
  title: string;
  description: string;
  highlights: string[];
  stack: string[];
  live: string;
};

export const clientWork: ClientWork[] = [
  {
    slug: "consulting-firm-website",
    kind: "Client website",
    year: "2026",
    title: "Website for a boutique consulting firm",
    description:
      "A premium multi-page website for a management consulting firm in the Gulf, delivered together with its domain, business email and a year of upkeep.",
    highlights: [
      "Animated logo, a full-screen menu that opens from a plus sign, and a looping background video",
      "\"Click to read more\" panels, so each page stays short while still holding the detail",
      "Separate desktop and mobile layouts, refined page by page through the client's review rounds",
      "Domain and business email accounts set up on the client's own domain",
    ],
    stack: ["Web design", "Domain & email setup", "Maintenance"],
    live: "",
  },
  {
    slug: "the-wearable-art",
    kind: "Shopify store",
    year: "2026",
    title: "The Wearable Art",
    description:
      "A Shopify jewellery store I run, with a catalogue of 300+ products organised by category.",
    highlights: [
      "Catalogue of 300+ products, with in-stock and sold-out items tracked by category",
      "A single product-spec template, so every listing shows the same details: material, plating, waterproofing, care, size and closure",
    ],
    stack: ["Shopify"],
    live: "https://thewearableart.in",
  },
];
