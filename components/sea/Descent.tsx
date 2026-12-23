"use client";

import { useEffect, useRef } from "react";
import { Robin } from "./Robin";

const MARKS: [string, number][] = [["Shopify", 34], ["WooCommerce", 88], ["Laravel", 142], ["Magento 2", 262]];
const DEEP = 262;

/** The robin on its marker line. It dives in on load, then follows the pointer up and down. */
export default function Descent() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current, sea = el?.closest<HTMLElement>(".sea");
    if (!el || !sea) return;
    const marks = Array.from(el.querySelectorAll(".mark"));
    let at = 34, level = 0;
    const go = (d: number) => {
      if (Math.abs(d - at) > 2) {
        el.style.setProperty("--r", d > at ? "-30deg" : "16deg");
        clearTimeout(level);
        level = window.setTimeout(() => el.style.setProperty("--r", "-12deg"), 420);
      }
      at = d;
      el.style.setProperty("--d", `${d}px`);
      marks.forEach((m, i) => m.classList.toggle("is-on", Math.abs(MARKS[i][1] - d) < 27));
    };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) { go(DEEP); return; }
    go(34);
    const start = setTimeout(() => go(DEEP), 500);
    const move = (e: PointerEvent) => {
      clearTimeout(start);
      go(Math.max(34, Math.min(DEEP, e.clientY - el.getBoundingClientRect().top)));
    };
    const leave = () => go(DEEP);
    sea.addEventListener("pointermove", move);
    sea.addEventListener("pointerleave", leave);
    return () => {
      clearTimeout(start);
      clearTimeout(level);
      sea.removeEventListener("pointermove", move);
      sea.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div ref={ref} className="descent" aria-hidden="true">
      <span className="line" />
      {MARKS.map(([name, top]) => <span key={name} className="mark" style={{ top }}>{name}</span>)}
      <Robin gear />
    </div>
  );
}
