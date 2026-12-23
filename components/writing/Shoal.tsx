"use client";

import { memo, useEffect, useRef, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import type { PostMeta } from "@/lib/posts";
import { Fish } from "@/components/sea/paper";
import { writingChips } from "@/lib/filters";

/** Fish colour follows the article's platform. */
function tone(p: PostMeta) {
  const has = (label: string) => writingChips.find((c) => c.label === label)?.match(p);
  return has("Shopify") ? "green" : has("WordPress") ? "pink" : has("Magento") ? "orange" : "gold";
}

// Where fish number i swims: loose diagonal rows, nudged so they never line up.
function spot(i: number) {
  const col = Math.floor(i / 4), row = i % 4;
  return { x: 14 + col * 84 + row * 20 + ((i * 37) % 17), y: 34 + row * 56 + ((i * 53) % 25) - (col % 2) * 12, s: 0.95 + ((i * 29) % 40) / 100 };
}

const CATCH = 52, REACH = 120;

/**
 * One fish per article. The fish nearest the pointer is caught: it turns to the pointer and shows
 * its title, while its neighbours dart aside. Everything is measured from where each fish lives,
 * not where it has moved to, so the catch never flickers. Runs outside React while you move.
 */
function Shoal({ posts, here }: { posts: PostMeta[]; here: Set<string> }) {
  const svg = useRef<SVGSVGElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const live = useRef(here);
  const router = useRouter();
  useEffect(() => { live.current = here; }, [here]);

  useEffect(() => {
    const el = svg.current, tag = label.current, sea = el?.closest<HTMLElement>(".sea");
    if (!el || !tag || !sea) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fish = Array.from(el.querySelectorAll<SVGGElement>(".dart")).map((g, i) => {
      const { x, y, s } = spot(i);
      return { g, x: x + 26 * s, y, dx: 0, dy: 0, r: 0, tx: 0, ty: 0 };
    });
    let caught = -1, frame = 0, last = 0;

    const pick = (px: number, py: number) => {
      let best = -1, bd = CATCH;
      fish.forEach((f, i) => {
        if (!live.current.has(posts[i].slug)) return;
        const d = Math.hypot(f.x - px, f.y - py) - (i === caught ? 7 : 0);
        if (d < bd) { bd = d; best = i; }
      });
      return best;
    };
    const show = (i: number) => {
      if (i === caught) return;
      fish[caught]?.g.classList.remove("is-caught");
      caught = i;
      el.style.cursor = i < 0 ? "" : "pointer";
      tag.classList.toggle("is-on", i >= 0);
      if (i < 0) return;
      fish[i].g.classList.add("is-caught");
      tag.textContent = posts[i].title;
      const room = el.clientWidth, half = tag.offsetWidth / 2;
      tag.style.left = `${Math.max(half, Math.min(room - half, (fish[i].x / 640) * room))}px`;
      tag.style.top = `${fish[i].y / 2.7}%`;
    };
    const tick = (now: number) => {
      const k = 1 - Math.exp(-Math.min(now - last, 40) / 55);
      last = now;
      let moving = false;
      for (const f of fish) {
        const vx = (f.tx - f.dx) * k, vy = (f.ty - f.dy) * k;
        f.dx += vx;
        f.dy += vy;
        f.r += (Math.max(-24, Math.min(24, -vy * 5)) - f.r) * 0.25;
        if (Math.abs(vx) + Math.abs(vy) + Math.abs(f.r) > 0.04) moving = true;
        f.g.setAttribute("transform", `translate(${f.dx.toFixed(1)} ${f.dy.toFixed(1)}) rotate(${f.r.toFixed(1)} ${f.x.toFixed(0)} ${f.y})`);
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const run = () => {
      if (calm || frame) return;
      last = performance.now() - 16;
      frame = requestAnimationFrame(tick);
    };
    const point = (e: MouseEvent) => {
      const b = el.getBoundingClientRect(), z = 640 / b.width;
      return [(e.clientX - b.left) * z, (e.clientY - b.top) * z];
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const [px, py] = point(e);
      show(pick(px, py));
      fish.forEach((f, i) => {
        const dx = f.x - px, dy = f.y - py, d = Math.hypot(dx, dy) || 1;
        const push = i === caught ? -0.4 * d : d < REACH ? (REACH - d) ** 2 / 260 : 0;
        f.tx = (dx / d) * push;
        f.ty = (dy / d) * push;
      });
      run();
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // lifting a finger is not leaving: the title stays up
      show(-1);
      for (const f of fish) f.tx = f.ty = 0;
      run();
    };
    const click = (e: MouseEvent) => {
      const [px, py] = point(e), before = caught;
      show(pick(px, py));
      // With a finger there is no hover: the first tap shows the title, the second opens it.
      if (caught >= 0 && (caught === before || !window.matchMedia("(hover: none)").matches)) router.push(`/blog/${posts[caught].slug}`);
    };
    sea.addEventListener("pointermove", move);
    sea.addEventListener("pointerleave", leave);
    el.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(frame);
      sea.removeEventListener("pointermove", move);
      sea.removeEventListener("pointerleave", leave);
      el.removeEventListener("click", click);
    };
  }, [posts, router]);

  return (
    <div className="shoal-box" aria-hidden="true">
      <p ref={label} className="catch" />
      <svg ref={svg} className="shoal" viewBox="0 0 640 270">
        <rect x="-10" y="-10" width="660" height="290" fill="transparent" />
        {posts.map((p, i) => {
          const { x, y, s } = spot(i);
          return (
            <g key={p.slug} className={`swimmer tone-${tone(p)}${here.has(p.slug) ? "" : " is-gone"}`} style={{ "--i": i } as CSSProperties}>
              <g className="nudge" data-fish={p.slug}><g className="dart"><g transform={`translate(${x} ${y}) scale(${s.toFixed(2)})`}><Fish /></g></g></g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default memo(Shoal);
