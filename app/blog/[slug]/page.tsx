import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPostSlugs, getPostMeta, getRelatedPosts } from "@/lib/posts";
import { JsonLd } from "@/components/seo/JsonLd";
import ArticleToc from "@/components/blog/ArticleToc";
import { Edge, Waterline } from "@/components/sea/paper";
import ArticleObject from "@/components/sea/ArticleObject";
import { longDate } from "@/lib/date";
import { breadcrumbs } from "@/lib/seo";
import { serviceFor } from "@/lib/servicePages";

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
  return {
    // Long titles go without the site name, which Google shows separately anyway.
    title: meta.title.length > 45 ? { absolute: meta.title } : meta.title,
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
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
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

  const related = getRelatedPosts(slug);
  const help = serviceFor(meta.tags);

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
          image: `${postUrl}/opengraph-image`,
          keywords: meta.tags,
          inLanguage: "en",
          mainEntityOfPage: postUrl,
          publisher: {
            "@type": "Person",
            "@id": "https://devrob.in/#person",
            name: "Robin Dhiman",
          },
        }}
      />
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbs(["Writing", "/blog"], [meta.title, `/blog/${slug}`]) }} />
      <header className="sea sea--article">
        <Waterline />
        <div className="wrap article-head">
          <div>
            <Link href="/blog" className="back">All writing</Link>
            <h1>{meta.title}</h1>
            <p>By <Link href="/about">Robin Dhiman</Link>, {longDate(meta.date)}, {meta.readTime} read</p>
          </div>
          <ArticleObject slug={slug} tags={meta.tags} />
        </div>
        <Edge from="sea1" lip="sand2" to="paper" />
      </header>
      <div className="wrap article-in">
        <div className="article-main">
          <div className="prose" id="article-body">
            <Post />
          </div>
          <p className="help">Dealing with something like this in your own store? <Link href={help.href}>{help.name}</Link></p>
          <nav className="next" aria-label="More articles">
            <h2>Read next</h2>
            <ul className="posts">
              {related.map((p) => (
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
