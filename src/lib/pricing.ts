// The /freelance price switch. India is the default; a link ending in
// #international opens the page on the international prices, so a client
// abroad never sees rupees first.

export type Region = "india" | "international";

export function regionFromHash(hash: string): Region {
  return hash === "#international" ? "international" : "india";
}
