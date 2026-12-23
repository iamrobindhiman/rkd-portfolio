"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Fan, Poly, Rock, Weed } from "./paper";

// Things that live in the dark. Only their eyes show until the anglerfish's lamp finds them.
const LIFE = [
  { id: "octo", w: 150, box: "0 0 150 130", eyes: [[58, 46], [88, 46]] },
  { id: "crab", w: 128, box: "0 0 130 90", eyes: [[52, 20], [78, 20]] },
  { id: "puff", w: 104, box: "0 0 110 100", eyes: [[36, 42], [62, 42]] },
] as const;

function Creature({ id }: { id: string }) {
  if (id === "octo") return (
    <>
      <Poly fill="g2" pts={[[34, 74], [10, 92], [4, 122], [16, 118], [22, 98], [48, 86]]} /><Poly fill="g1" pts={[[50, 82], [36, 106], [40, 128], [50, 122], [50, 108], [66, 88]]} />
      <Poly fill="g2" pts={[[98, 82], [112, 106], [108, 128], [98, 122], [98, 108], [82, 88]]} /><Poly fill="g1" pts={[[114, 74], [138, 92], [146, 122], [134, 118], [126, 98], [100, 86]]} />
      <Poly fill="g3" pts={[[73, 4], [40, 16], [28, 48], [40, 80], [73, 90]]} /><Poly fill="g1" pts={[[73, 4], [106, 16], [120, 48], [108, 80], [73, 90]]} />
      <Poly fill="g2" pts={[[62, 68], [84, 68], [73, 75]]} />
    </>
  );
  if (id === "crab") return (
    <>
      <Poly fill="h2" pts={[[30, 56], [8, 66], [2, 86], [14, 72], [36, 66]]} /><Poly fill="h2" pts={[[100, 56], [122, 66], [128, 86], [116, 72], [94, 66]]} />
      <Poly fill="h1" pts={[[30, 48], [10, 40], [2, 16], [14, 24], [22, 10], [28, 30], [38, 42]]} /><Poly fill="h2" pts={[[100, 48], [120, 40], [128, 16], [116, 24], [108, 10], [102, 30], [92, 42]]} />
      <Poly fill="h2" pts={[[50, 22], [54, 22], [56, 40], [50, 40]]} /><Poly fill="h2" pts={[[76, 22], [80, 22], [80, 40], [74, 40]]} />
      <Poly fill="h1" pts={[[65, 36], [36, 38], [24, 56], [40, 76], [65, 80]]} /><Poly fill="h3" pts={[[65, 36], [94, 38], [106, 56], [90, 76], [65, 80]]} />
    </>
  );
  return (
    <>
      <Poly fill="b2" pts={[[82, 50], [108, 32], [102, 52], [108, 72]]} />
      {[[50, 0], [14, 14], [0, 50], [14, 86], [50, 100], [84, 86], [84, 14]].map(([x, y], i) => <Poly key={i} fill="b2" pts={[[x, y], [50 + (y - 50) * 0.2, 50 - (x - 50) * 0.2], [50 - (y - 50) * 0.2, 50 + (x - 50) * 0.2]]} />)}
      <Poly fill="f1" pts={[[50, 14], [24, 24], [14, 50], [24, 76], [50, 86]]} /><Poly fill="b1" pts={[[50, 14], [76, 24], [86, 50], [76, 76], [50, 86]]} />
      <Poly fill="b2" pts={[[43, 62], [56, 62], [50, 69]]} />
    </>
  );
}

function Eyes({ at }: { at: readonly (readonly [number, number])[] }) {
  return (
    <g className="peep">
      {at.map(([x, y]) => (
        <g key={x}><circle cx={x} cy={y} r="7" fill="#fff6de" /><circle className="pupil" cx={x} cy={y} r="3.4" fill="#04131b" /></g>
      ))}
    </g>
  );
}

const SNOW = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37) % 100}%`, top: `${(i * 53) % 90}%`, "--s": `${3 + (i % 4)}px`, "--t": `${15 + ((i * 7) % 14)}s`, "--w": `${-((i * 5) % 20)}s`,
}) as CSSProperties);

/** The sea floor. The pointer leads an anglerfish, and its lamp is the only light down here. */
export default function SeaFloor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current, floor = el?.closest<HTMLElement>(".floor");
    if (!el || !floor) return;
    const fish = el.querySelector<SVGElement>(".angler")!;
    const pupils = Array.from(el.querySelectorAll<SVGElement>(".pupil"));
    const W = () => floor.clientWidth, H = () => floor.clientHeight;
    const links = floor.querySelector<HTMLElement>(".floor-links");
    // On phones the text fills the width, so left alone it stays in the empty water below it.
    const depth = (s: number) => W() <= 700 && links ? links.offsetTop - 132 + 18 * s : H() * (0.52 + 0.27 * s);
    let x = W() * 0.72, y = W() <= 700 ? depth(0) : H() * 0.34, tx = x, ty = y, face = 1, frame = 0, led = false, last = 0;

    const draw = () => {
      el.style.setProperty("--x", `${x.toFixed(1)}px`);
      el.style.setProperty("--y", `${y.toFixed(1)}px`);
    };
    draw();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const look = () => {
      const box = floor.getBoundingClientRect();
      const spots = pupils.map((p) => (p.parentNode as Element).getBoundingClientRect());
      pupils.forEach((p, i) => {
        const dx = x + box.left - spots[i].left - spots[i].width / 2, dy = y + box.top - spots[i].top - spots[i].height / 2, d = Math.hypot(dx, dy) || 1;
        p.style.transform = `translate(${((dx / d) * 3).toFixed(1)}px, ${((dy / d) * 3).toFixed(1)}px)`;
      });
    };
    const tick = (now: number) => {
      // Left alone it patrols the right-hand side, passing everything that hides there.
      if (!led) {
        tx = W() * (0.62 + 0.3 * Math.sin(now / 5200));
        ty = depth(Math.sin(now / 3700));
      }
      const dx = tx - x, dy = ty - y;
      x += dx * (led ? 0.07 : 0.02);
      y += dy * (led ? 0.07 : 0.02);
      if (Math.abs(dx) > 26 && Math.sign(-dx) !== face) {
        face = Math.sign(-dx);
        fish.style.setProperty("--face", String(face));
      }
      draw();
      if (now - last > 90) { last = now; look(); }
      frame = requestAnimationFrame(tick);
    };
    const lead = (e: PointerEvent) => {
      const b = floor.getBoundingClientRect();
      led = true;
      tx = e.clientX - b.left;
      ty = Math.max(66, e.clientY - b.top);
    };
    const free = () => { led = false; };
    const bite = () => fish.querySelector(".jaw")?.animate(
      [{ transform: "rotate(0)" }, { transform: "rotate(-24deg)" }, { transform: "rotate(5deg)" }, { transform: "rotate(-18deg)" }, { transform: "rotate(0)" }],
      { duration: 520, easing: "ease-in-out" },
    );
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    io.observe(floor);
    floor.addEventListener("pointermove", lead);
    floor.addEventListener("pointerdown", lead);
    floor.addEventListener("pointerleave", free);
    floor.addEventListener("click", bite);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      floor.removeEventListener("pointermove", lead);
      floor.removeEventListener("pointerdown", lead);
      floor.removeEventListener("pointerleave", free);
      floor.removeEventListener("click", bite);
    };
  }, []);

  return (
    <div ref={ref} className="dark" aria-hidden="true">
      <svg className="ridges" viewBox="0 0 1440 600" preserveAspectRatio="none">
        <path fill="var(--abyss2)" d="M0 120 240 84 520 138 820 92 1130 146 1440 100V601H0Z" />
        <path fill="var(--abyss3)" d="M0 268 300 232 610 288 930 240 1200 292 1440 252V601H0Z" />
        <path fill="var(--abyss4)" d="M0 418 220 386 560 436 860 392 1180 440 1440 400V601H0Z" />
      </svg>
      {SNOW.map((s, i) => <i key={i} className="snow" style={s} />)}
      <div className="haze"><div className="lamp" /></div>
      <div className="life">
        <svg className="floor-bed" viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice">
          <Rock x={60} y={142} w={170} h={70} /><Weed x={250} y={142} n={5} w={20} h={18} /><Fan x={560} y={144} r={46} tone="b" /><Weed x={760} y={142} n={3} w={18} h={18} />
          <Fan x={1090} y={144} r={54} /><Rock x={1230} y={142} w={150} h={52} /><Weed x={1396} y={142} n={6} w={20} h={18} />
          <path fill="var(--bed)" d="M0 124 220 134 520 120 820 138 1120 122 1440 134V151H0Z" />
        </svg>
        {LIFE.map((c) => <svg key={c.id} className={`beast at-${c.id}`} viewBox={c.box} width={c.w}><Creature id={c.id} /></svg>)}
      </div>
      {LIFE.map((c) => <svg key={c.id} className={`beast at-${c.id}`} viewBox={c.box} width={c.w}><Eyes at={c.eyes} /></svg>)}
      {/* Drawn with its lamp at 0,0, so the lamp stays put when the fish turns round. */}
      <svg className="angler" viewBox="-40 -62 270 170" width="270">
        <g className="turn">
          <g className="tail"><Poly fill="s2" pts={[[194, 34], [250, -4], [234, 38]]} /><Poly fill="s1" pts={[[194, 34], [234, 38], [252, 80]]} /></g>
          <Poly fill="s3" pts={[[40, 30], [90, 0], [148, 4], [112, 42]]} /><Poly fill="s1" pts={[[148, 4], [208, 36], [112, 42]]} />
          <Poly fill="s2" pts={[[112, 42], [208, 36], [152, 96], [74, 98]]} />
          <Poly fill="mouth" pts={[[40, 30], [112, 42], [74, 98], [54, 64]]} />
          <Poly fill="w1" pts={[[46, 33], [56, 35], [50, 48]]} /><Poly fill="w1" pts={[[64, 36], [75, 38], [68, 51]]} /><Poly fill="w1" pts={[[84, 39], [94, 41], [88, 52]]} />
          <g className="jaw">
            <Poly fill="s1" pts={[[54, 62], [112, 42], [74, 98], [32, 82]]} />
            <Poly fill="w1" pts={[[40, 74], [51, 65], [42, 54]]} /><Poly fill="w1" pts={[[62, 60], [73, 56], [64, 45]]} />
          </g>
          <circle cx="98" cy="20" r="9" fill="#fff6de" /><circle className="pupil" cx="98" cy="20" r="4.6" fill="#04131b" />
          <path d="M90 4C74-46 18-50 2-8" fill="none" stroke="var(--s3)" strokeWidth="5" strokeLinecap="round" />
          <Poly fill="b1" pts={[[-10, 0], [0, -12], [10, 0], [0, 12]]} /><Poly fill="w1" pts={[[-5, 0], [0, -6], [0, 6]]} />
        </g>
      </svg>
    </div>
  );
}
