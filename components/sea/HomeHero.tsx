"use client";

import { useEffect, useRef, useState } from "react";
import FoldingRobin, { type Phase } from "./FoldingRobin";
import { Fan, Fish, Rock, Seabed, Water, Waterline, Weed } from "./paper";

const SHOAL = [
  [690, 120, 1], [748, 96, 0.8], [752, 150, 0.72], [812, 128, 0.62], [640, 330, 0.7], [694, 346, 0.56],
];
const clamp = (n: number, m: number) => Math.max(-m, Math.min(m, n));

export default function HomeHero() {
  const [phase, setPhase] = useState<Phase>("intro");
  const flat = phase === "flat";
  const sea = useRef<HTMLElement>(null);
  // Unfolding before the goggles are on skips the taking-off animation: there is nothing to take off yet.
  const [early, setEarly] = useState(false);
  const readyAt = useRef(0);
  const toggle = () => {
    const now = performance.now();
    setEarly(!flat && now < readyAt.current);
    if (flat) readyAt.current = now + 3200;
    setPhase(flat ? "bird" : "flat");
  };

  // The robin watches the pointer, its torch follows at night, and fish keep their distance.
  useEffect(() => {
    const root = sea.current;
    if (!root) return;
    const q = <T extends Element>(s: string) => root.querySelector<T>(s)!;
    const lean = q<HTMLElement>(".lean"), beam = q<HTMLElement>(".beam");
    const eye = q<SVGElement>(".face circle"), glint = q<SVGElement>(".glint"), water = q<SVGSVGElement>(".water"), h1 = q("h1");
    const fish = Array.from(root.querySelectorAll<SVGGElement>(".fish"));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The torch shines out of the mask, so it follows the eye as the robin floats and turns.
    const shine = () => {
      const e = eye.getBoundingClientRect(), s = root.getBoundingClientRect();
      const x = e.left + e.width / 2, y = e.top + e.height / 2;
      beam.style.left = `${x - s.left}px`;
      beam.style.top = `${y - s.top}px`;
      return [x, y];
    };
    const aim = (x: number, y: number) => {
      const [ex, ey] = shine();
      const dx = Math.min(x - ex, -30), dy = y - ey;
      const a = (Math.atan2(-dy, -dx) * 180) / Math.PI;
      if (!calm) lean.style.transform = `rotate(${clamp(a, 32) * 0.22}deg)`;
      glint.setAttribute("transform", `translate(${Math.max(-0.6, Math.min(1.8, (x - ex) / 300))} ${Math.max(-0.5, Math.min(1.9, dy / 160 + 0.4))})`);
      beam.style.transform = `rotate(${180 + clamp(a, 58)}deg)`;
    };
    const rest = () => {
      const h = h1.getBoundingClientRect();
      const [ex, ey] = shine();
      // On phones the robin floats above the words: a level beam leaves the mask, a steep one the chin.
      if (window.innerWidth <= 700) aim(ex - 200, ey + 45);
      else aim(h.left + 200, h.bottom + 40);
    };
    let float = 0;
    const follow = () => {
      if (document.documentElement.dataset.theme === "dark") shine();
      float = requestAnimationFrame(follow);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(float);
      if (entry.isIntersecting && !calm) follow();
    });
    seen.observe(root);
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch" || window.scrollY > root.offsetTop + root.offsetHeight) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        aim(e.clientX, e.clientY);
        const m = water.getScreenCTM();
        if (!m) return;
        fish.forEach((g, i) => {
          const dx = SHOAL[i][0] * m.a + m.e - e.clientX, dy = SHOAL[i][1] * m.d + m.f - e.clientY;
          const d = Math.hypot(dx, dy) || 1, k = d < 150 ? ((150 - d) * 0.8) / d : 0;
          g.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
        });
      });
    };
    readyAt.current = performance.now() + 4600;
    rest();
    window.addEventListener("resize", rest);
    if (!calm) window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(float);
      seen.disconnect();
      window.removeEventListener("resize", rest);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section ref={sea} className={`sea sea--home${flat ? " is-flat" : ""}`} aria-label="Introduction">
      <Waterline />
      <Water>
        {SHOAL.map(([x, y, s], i) => (
          <g key={i} className="fish">
            <g transform={`translate(${x} ${y}) scale(${s})`}><Fish /></g>
          </g>
        ))}
      </Water>
      <div className="beam" aria-hidden="true" />
      <Seabed>
        <Weed x={38} y={240} n={8} /><Weed x={86} y={240} n={5} w={20} />
        <Fan x={170} y={240} r={58} tone="b" /><Rock x={196} y={240} w={120} h={46} />
        <Weed x={866} y={240} n={4} w={18} h={20} /><Fan x={806} y={242} r={46} />
        <Rock x={1190} y={240} w={170} h={74} /><Fan x={1168} y={244} r={74} n={10} />
        <Weed x={1352} y={240} n={9} w={26} /><Weed x={1400} y={240} n={6} w={22} />
        <Fan x={1330} y={244} r={44} tone="b" />
      </Seabed>
      <div className="wrap sea-in">
        <div className="hello">
          <h1>Hi, I&rsquo;m Robin.</h1>
          <p>
            I build online stores in Magento 2, Hyvä and Shopify, and lead a small team of developers at FAB Web Studio. I
            write here about what breaks in them, and how to fix it.
          </p>
          <p>Off the clock, you&rsquo;ll find me underwater somewhere warm.</p>
        </div>
        <div className="robin">
          <div className="lean" onClick={toggle}>
            <FoldingRobin phase={phase} early={early} />
          </div>
          <button className="pill unfold" type="button" onClick={toggle}>
            {flat ? "Fold me back up" : "Unfold the robin"}
          </button>
        </div>
      </div>
    </section>
  );
}
