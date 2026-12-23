import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { work } from "@/lib/work";
import HomeHero from "@/components/sea/HomeHero";
import LatestWriting from "@/components/writing/LatestWriting";
import PaperObject from "@/components/sea/PaperObject";
import DiveLog from "@/components/sea/DiveLog";
import { Edge } from "@/components/sea/paper";

const PICKS = ["W-010", "W-002", "W-001"];

export default function Home() {
  const picks = PICKS.map((id) => work.find((w) => w.id === id)).filter((w) => w !== undefined);
  return (
    <>
      <HomeHero />
      <section className="sand sand--home"><LatestWriting posts={getAllPosts()} /></section>

      <Edge from="sand" lip="sand2" to="deep" />
      <section className="deep">
        <div className="wrap">
          <h2>Things I&rsquo;ve built</h2>
          <ul className="picks">
            {picks.map((w) => (
              <li key={w.id} data-play>
                <PaperObject id={w.id} />
                <h3>{w.title}</h3>
                <p>{w.blurb}</p>
              </li>
            ))}
          </ul>
          <Link className="more" href="/work">See all {work.length} projects</Link>
        </div>
      </section>

      <Edge from="deep" lip="deep2" to="deeper" />
      <section className="deeper">
        <div className="wrap log-in">
          <div>
            <h2>My dive log</h2>
            <p>How I got this deep into online stores.</p>
            <Link className="more" href="/about">More about me</Link>
          </div>
          <DiveLog brief />
        </div>
      </section>
      <Edge from="deeper" lip="deeper2" to="abyss" />
    </>
  );
}
