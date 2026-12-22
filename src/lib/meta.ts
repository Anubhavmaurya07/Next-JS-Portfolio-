import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

/**
 * A page's own title, description and address, for search results and for
 * the card a shared link shows. Next merges metadata one key deep, so a
 * page's openGraph replaces the site's whole block: the site-wide fields are
 * repeated here. The picture comes from the nearest opengraph-image file.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} · ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_IN", siteName: siteConfig.name, url: path, title: full, description },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
