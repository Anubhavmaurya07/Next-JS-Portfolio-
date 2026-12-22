// Sample websites for made-up businesses, built to show clients what their
// own site could look like. Each one is a self-contained HTML page in
// public/samples/<slug>/index.html, served at /samples/<slug>.
import type { Shot } from "./shot";

export type Sample = {
  slug: string;
  name: string;
  kind: string;
  description: string;
  // colours taken from the sample itself, used for the preview swatch
  swatch: [string, string, string];
  // First screen at 1440 x 900, in public/samples-shots/<slug>.webp
  image: Shot;
};

export const samples: Sample[] = [
  {
    slug: "kinara-dental",
    name: "Kinara Dental",
    kind: "Clinic",
    description:
      "A dental clinic with online appointment booking: patients pick a treatment, day and free time slot, and the booking reaches the clinic on WhatsApp.",
    swatch: ["#12343b", "#e3f4ef", "#1f9e8a"],
    image: {
      src: "/samples-shots/kinara-dental.webp",
      alt: "Kinara Dental sample website: the first screen, with a Book a visit panel for choosing a treatment, a day and a time.",
      width: 1440,
      height: 900,
    },
  },
  {
    slug: "cafe-shirin",
    name: "Café Shirin",
    kind: "Restaurant",
    description:
      "An old Irani café with its full menu, prices and veg markers, plus an order tray that sends pickup or delivery orders on WhatsApp.",
    swatch: ["#1d4a3a", "#f5f5f2", "#b8902f"],
    image: {
      src: "/samples-shots/cafe-shirin.webp",
      alt: "Café Shirin sample website: the green and gold Irani café front page with See the menu and Find the café buttons.",
      width: 1440,
      height: 900,
    },
  },
  {
    slug: "masala-ghar",
    name: "Masala Ghar",
    kind: "Shop",
    description:
      "A spice shop with a product catalogue, pack sizes, a shopping bag with free-delivery threshold, and WhatsApp checkout.",
    swatch: ["#23306b", "#e3a21a", "#c1361f"],
    image: {
      src: "/samples-shots/masala-ghar.webp",
      alt: "Masala Ghar sample website: the spice shop front page with a masala dabba and Shop spices button.",
      width: 1440,
      height: 900,
    },
  },
];
