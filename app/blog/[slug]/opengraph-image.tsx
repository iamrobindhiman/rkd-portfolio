import { ogCard } from "@/lib/og";
import { articleArt } from "@/components/sea/articleObjects";
import { getPostMeta } from "@/lib/posts";
import { longDate } from "@/lib/date";

export const alt = "Blog post by Robin Dhiman";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Params = { params: Promise<{ slug: string }> };

export default async function Image({ params }: Params) {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  return ogCard({
    title: meta?.title ?? "Writing by Robin Dhiman",
    shapes: articleArt(slug, meta?.tags ?? []).shapes,
    sub: meta ? `Robin Dhiman, ${longDate(meta.date)}` : "Robin Dhiman",
  });
}
