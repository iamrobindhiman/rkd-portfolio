import type { Metadata } from "next";
import Link from "next/link";
import PageSea from "@/components/sea/PageSea";
import { Robin } from "@/components/sea/Robin";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageSea to="abyss" art={<Robin gear className="lost" />}>
      <h1>Nothing down here.</h1>
      <p>
        This page doesn&rsquo;t exist, or it has moved. Try the <Link href="/blog">writing</Link>, the{" "}
        <Link href="/work">work</Link>, or swim back to the <Link href="/">home page</Link>.
      </p>
    </PageSea>
  );
}
