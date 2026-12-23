import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  coverImage?: string;
};

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getPostMeta(slug: string): PostMeta | null {
  const file = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data } = matter(raw);
  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? "",
    date: data.date ?? "",
    readTime: data.readTime ?? "",
    tags: data.tags ?? [],
    ...(data.coverImage && { coverImage: data.coverImage }),
  };
}

export function getAllPosts(): PostMeta[] {
  return getAllPostSlugs()
    .map((slug) => getPostMeta(slug))
    .filter((p): p is PostMeta => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBody(slug: string): string {
  const file = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return "";
  const raw = fs.readFileSync(file, "utf8");
  const { content } = matter(raw);
  return content;
}

/** Articles sharing the most topics with this one; newer first when tied. "Magento 2" is on most posts, so it counts least. */
export function getRelatedPosts(slug: string, count = 3): PostMeta[] {
  const tags = getPostMeta(slug)?.tags ?? [];
  const score = (p: PostMeta) => p.tags.reduce((n, t) => n + (tags.includes(t) ? (t === "Magento 2" || t === "PHP" ? 1 : 3) : 0), 0);
  return getAllPosts().filter((p) => p.slug !== slug).sort((a, b) => score(b) - score(a)).slice(0, count);
}
