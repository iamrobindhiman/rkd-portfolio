"use client";

import { useEffect } from "react";

/**
 * One set of listeners for the whole site, so every page's sea reacts the same way:
 *  - [data-play]  plays its little action once when you point at it (on touch: when it scrolls into view)
 *  - .shy         drifts away from the pointer ([data-stay] holds still when you are right on it)
 *  - .sway        seaweed bends as the pointer passes
 *  - [data-tilt]  leans towards the pointer
 *  - clicking open water lets out a few bubbles
 */
export default function SeaLife() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const touch = window.matchMedia("(hover: none)").matches;

    const play = (el: Element) => {
      if (el.classList.contains("is-play")) return;
      el.classList.add("is-play");
      const running = el.getAnimations({ subtree: true }).filter((a) => a.effect?.getComputedTiming().iterations !== Infinity);
      Promise.allSettled(running.map((a) => a.finished)).then(() => el.classList.remove("is-play"));
    };

    let over: Element | null = null;
    const onOver = (e: Event) => {
      const el = (e.target as Element).closest?.("[data-play]") ?? null;
      if (el && el !== over) play(el);
      over = el;
    };

    let homes = new WeakMap<Element, [number, number]>();
    const forget = () => { homes = new WeakMap(); };
    let frame = 0, x = 0, y = 0;
    const react = () => {
      const sea = document.elementFromPoint(x, y)?.closest(".sea, .floor");
      const move: (() => void)[] = [];
      document.querySelectorAll<SVGElement>(".shy").forEach((el) => {
        let home = homes.get(el);
        if (!home) {
          if (el.style.transform) return void (el.style.transform = "");
          const r = el.getBoundingClientRect();
          home = [r.left + r.width / 2 + scrollX, r.top + r.height / 2 + scrollY];
          homes.set(el, home);
        }
        const dx = home[0] - scrollX - x, dy = home[1] - scrollY - y, d = Math.hypot(dx, dy) || 1;
        const reach = el.dataset.stay ? 95 : 140;
        const k = d > reach || (el.dataset.stay && d < 26) ? 0 : ((reach - d) * 0.6) / d;
        move.push(() => { el.style.transform = k ? `translate(${dx * k}px, ${dy * k}px)` : "translate(0, 0)"; });
      });
      document.querySelectorAll<SVGElement>(".sway").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const dx = r.left + r.width / 2 - x, near = Math.abs(dx) < 150 && y > r.top - 90 && y < r.bottom + 60;
        move.push(() => { el.style.transform = near ? `skewX(${(-Math.sign(dx || 1) * (150 - Math.abs(dx))) / 7}deg)` : ""; });
      });
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const r = el.getBoundingClientRect(), on = sea?.contains(el);
        const rx = on ? Math.max(-1, Math.min(1, (y - r.top - r.height / 2) / 300)) * -11 : 0;
        const ry = on ? Math.max(-1, Math.min(1, (x - r.left - r.width / 2) / 500)) * 15 : 0;
        move.push(() => { el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`; });
      });
      move.forEach((f) => f());
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX; y = e.clientY;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(react);
    };

    // No hover on touch screens: each object plays once as it reaches the middle of the screen.
    const seen = new WeakSet<Element>();
    let scrollFrame = 0;
    const onScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        document.querySelectorAll("[data-play]").forEach((el) => {
          const r = el.getBoundingClientRect(), c = r.top + Math.min(r.height / 2, 90);
          if (seen.has(el) || c < innerHeight * 0.25 || c > innerHeight * 0.7) return;
          seen.add(el);
          play(el);
        });
      });
    };

    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      if (!t.closest(".sea, .floor") || t.closest("a, button, .lean, .swimmer")) return;
      for (let i = 0; i < 7; i++) {
        const b = document.createElement("span");
        b.className = "pop";
        const s = 7 + ((i * 5) % 13);
        b.style.cssText = `left:${e.pageX + ((i * 17) % 44) - 22}px;top:${e.pageY - 6}px;width:${s}px;height:${s}px;animation-delay:${i * 55}ms`;
        b.addEventListener("animationend", () => b.remove());
        document.body.append(b);
      }
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("focusin", onOver);
    document.addEventListener("click", onClick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", forget);
    if (touch) window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scrollFrame);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("focusin", onOver);
      document.removeEventListener("click", onClick);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", forget);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
