import type { Metadata } from "next";
import { SITE_URL } from "./site";

/** Title, description, canonical and matching share data for one page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = SITE_URL + path;
  const images = [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630 }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "Robin Dhiman", title, description, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const breadcrumbs = (...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", ""] as [string, string], ...trail].map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: SITE_URL + path,
  })),
});
