import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { servicePages } from "@/lib/servicePages";
import { SITE_URL } from "@/lib/site";

// lastModified only where we really know it: search engines ignore dates that change on every build.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  return [
    { url: SITE_URL, lastModified: posts[0]?.date },
    { url: `${SITE_URL}/blog`, lastModified: posts[0]?.date },
    ...["/work", "/services", ...servicePages.map((s) => `/services/${s.slug}`), "/about"].map((p) => ({ url: SITE_URL + p })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
