import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllPostSlugs, getPostMeta, getAllPosts } from "@/lib/posts";
import { JsonLd } from "@/components/seo/JsonLd";
import ArticleToc from "@/components/blog/ArticleToc";
import { Edge, Waterline } from "@/components/sea/paper";
import { longDate } from "@/lib/date";

type Params = Promise<{ slug: string }>;

// Only known slugs render; any other /blog/<x> 404s at the framework boundary
// instead of rendering on demand (closes the per-request fs/import surface the
// security review flagged).
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

const toIsoWithTz = (d: string): string =>
  d.includes("T") ? d : `${d}T00:00:00+05:30`;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  if (!meta) return { title: "Not found" };
  const url = `https://devrob.in/blog/${slug}`;
  const coverImageUrl = meta.coverImage
    ? `https://devrob.in${meta.coverImage}`
    : undefined;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: "Robin Dhiman",
      title: meta.title,
      description: meta.description,
      publishedTime: toIsoWithTz(meta.date),
      authors: ["Robin Dhiman"],
      ...(coverImageUrl && { images: [{ url: coverImageUrl }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      ...(coverImageUrl && { images: [coverImageUrl] }),
    },
  };
}

export default async function PostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  if (!meta) notFound();

  let Post;
  try {
    Post = (await import(`@/content/blog/${slug}.mdx`)).default;
  } catch {
    notFound();
  }

  const postUrl = `https://devrob.in/blog/${slug}`;

  const all = getAllPosts();
  const idx = all.findIndex((p) => p.slug === slug);
  const newer = idx > 0 ? all[idx - 1] : null;
  const older = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;

  return (
    <article className="article">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: meta.title,
          description: meta.description,
          author: {
            "@type": "Person",
            "@id": "https://devrob.in/#person",
            name: "Robin Dhiman",
          },
          datePublished: toIsoWithTz(meta.date),
          dateModified: toIsoWithTz(meta.date),
          image: meta.coverImage
            ? `https://devrob.in${meta.coverImage}`
            : `${postUrl}/opengraph-image`,
          mainEntityOfPage: postUrl,
          publisher: {
            "@type": "Person",
            "@id": "https://devrob.in/#person",
            name: "Robin Dhiman",
          },
        }}
      />
      <header className="sea sea--article">
        <Waterline />
        <div className="wrap article-head">
          <Link href="/blog" className="back">All writing</Link>
          <h1>{meta.title}</h1>
          <p>{longDate(meta.date)}, {meta.readTime} read</p>
        </div>
        <Edge from="sea1" lip="sand2" to="paper" />
      </header>
      <div className="wrap article-in">
        <div className="article-main">
          {meta.coverImage && (
            <Image className="cover" src={meta.coverImage} alt="" width={1600} height={900} priority sizes="(max-width: 760px) 100vw, 700px" />
          )}
          <div className="prose" id="article-body">
            <Post />
          </div>
          <nav className="next" aria-label="More articles">
            <h2>Read next</h2>
            <ul className="posts">
              {[newer, older].map((p) => p && (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`}>
                    <span className="t">{p.title}</span>
                    <span className="when">{p.readTime}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <aside className="article-side"><ArticleToc /></aside>
      </div>
      <Edge from="paper" lip="sand2" to="abyss" />
    </article>
  );
}
