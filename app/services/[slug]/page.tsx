import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import PageSea from "@/components/sea/PageSea";
import PaperObject from "@/components/sea/PaperObject";
import { Edge } from "@/components/sea/paper";
import { getPostMeta } from "@/lib/posts";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { servicePages } from "@/lib/servicePages";
import { SERVICES_EMAIL_HREF, SERVICES_HOW } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { work } from "@/lib/work";

type Params = Promise<{ slug: string }>;
export const dynamicParams = false;
export const generateStaticParams = () => servicePages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = servicePages.find((p) => p.slug === slug);
  return s ? pageMeta(`/services/${slug}`, s.title, s.description) : {};
}

export default async function ServiceDetail({ params }: { params: Params }) {
  const { slug } = await params;
  const s = servicePages.find((p) => p.slug === slug);
  if (!s) notFound();
  const projects = s.projects.map((id) => work.find((w) => w.id === id)).filter((w) => w !== undefined);
  const posts = s.posts.map((p) => getPostMeta(p)).filter((p) => p !== null);
  return (
    <>
      <PageSea className="sea--service" art={<div className="service-art" data-play><div data-tilt><PaperObject id={s.art} /></div></div>}>
        <Link href="/services" className="back">All services</Link>
        <h1>{s.h1}</h1>
        <p>{s.intro}</p>
      </PageSea>

      <section className="sand">
        <div className="wrap narrow">
          <h2>{s.listTitle}</h2>
          <ul className="jobs-list">
            {s.list.map((item) => {
              const post = item.post ? getPostMeta(item.post) : null;
              return (
                <li key={item.h}>
                  <h3>{item.h}</h3>
                  <p>{item.p}</p>
                  {post && <p>I wrote about it: <Link href={`/blog/${post.slug}`}>{post.title}</Link></p>}
                </li>
              );
            })}
          </ul>
          {projects.length > 0 && (
            <>
              <h2>Stores and modules I&rsquo;ve built</h2>
              <ul className="gearlist">
                {projects.map((w) => (
                  <li key={w.id} data-play>
                    <PaperObject id={w.id} />
                    <div><h3>{w.title}</h3><p>{w.blurb}</p></div>
                  </li>
                ))}
              </ul>
            </>
          )}
          <h2>Common questions</h2>
          <dl className="faq">
            {s.faq.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}
          </dl>
          <h2>Related articles</h2>
          <ul className="posts">
            {posts.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`}><span className="t">{p.title}</span><span className="when">{p.readTime}</span></Link></li>)}
          </ul>
        </div>
      </section>

      <Edge from="sand" lip="sand2" to="deep" />
      <section className="deep">
        <div className="wrap narrow how">
          <h2>How I work</h2>
          <p>{SERVICES_HOW}</p>
          <p><a className="mail" href={SERVICES_EMAIL_HREF}>Email me about your store</a></p>
          <p>
            Also: {servicePages.filter((p) => p.slug !== slug).map((p, i) => <span key={p.slug}>{i > 0 && " and "}<Link href={`/services/${p.slug}`}>{p.name}</Link></span>)}.
          </p>
        </div>
      </section>
      <Edge from="deep" lip="deep2" to="abyss" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${SITE_URL}/services/${slug}#service`,
              name: s.name,
              serviceType: s.name,
              description: s.description,
              url: `${SITE_URL}/services/${slug}`,
              provider: { "@id": `${SITE_URL}/#person` },
              areaServed: "Worldwide",
            },
            breadcrumbs(["Services", "/services"], [s.name, `/services/${slug}`]),
          ],
        }}
      />
    </>
  );
}
