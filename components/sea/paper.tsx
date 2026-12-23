// Everything in the sea is folded paper: flat facets, two or three shades each.
// Fills are CSS variables so the whole scene changes with the theme.
type Pt = [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10;

export function Poly({ pts, fill }: { pts: Pt[]; fill: string }) {
  return <polygon points={pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ")} fill={`var(--${fill})`} />;
}

/** Concertina-folded seaweed growing up from (x, y). */
export function Weed({ x, y, n, w = 24, h = 22 }: { x: number; y: number; n: number; w?: number; h?: number }) {
  return (
    <g className="sway">
      {Array.from({ length: n }, (_, i) => {
        const o = i % 2 ? 9 : -9;
        const a = w * (1 - (i / n) * 0.55);
        const b = w * (1 - ((i + 1) / n) * 0.55);
        return (
          <Poly
            key={i}
            fill={i % 2 ? "k1" : "k2"}
            pts={[[x + o, y - i * h], [x + o + a, y - i * h], [x - o + b, y - (i + 1) * h], [x - o, y - (i + 1) * h]]}
          />
        );
      })}
    </g>
  );
}

/** A pleated paper fan, used as coral. */
export function Fan({ x, y, r, n = 8, tone = "a" }: { x: number; y: number; r: number; n?: number; tone?: "a" | "b" }) {
  const s = 0.82;
  const at = (j: number): Pt => {
    const t = Math.PI * (1 + (j / n) * s + (1 - s) / 2);
    const R = r * (j % 2 ? 1 : 0.86);
    return [x + Math.cos(t) * R, y + Math.sin(t) * R];
  };
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Poly key={i} fill={i % 2 ? `${tone}1` : `${tone}2`} pts={[[x, y], at(i), at(i + 1)]} />
      ))}
    </>
  );
}

export function Rock({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <>
      <Poly fill="r1" pts={[[x, y], [x + w * 0.3, y - h], [x + w * 0.48, y]]} />
      <Poly fill="r3" pts={[[x + w * 0.3, y - h], [x + w * 0.72, y - h * 0.72], [x + w * 0.48, y]]} />
      <Poly fill="r2" pts={[[x + w * 0.72, y - h * 0.72], [x + w, y], [x + w * 0.48, y]]} />
    </>
  );
}

/** A folded fish facing left, about 54 x 26, drawn from its nose at 0,0. Colours come from --f1..3. */
export function Fish() {
  return (
    <>
      <Poly fill="f2" pts={[[0, 0], [20, -13], [24, 0]]} />
      <Poly fill="f3" pts={[[0, 0], [24, 0], [20, 12]]} />
      <Poly fill="f1" pts={[[20, -13], [42, 0], [24, 0]]} />
      <Poly fill="f2" pts={[[24, 0], [42, 0], [20, 12]]} />
      <Poly fill="f3" pts={[[38, 0], [54, -10], [49, 0]]} />
      <Poly fill="f2" pts={[[38, 0], [49, 0], [54, 10]]} />
      <circle cx="9" cy="-2.4" r="1.7" fill="#0b2430" />
    </>
  );
}

const WAVE = (() => {
  let d = "M0 16V9";
  for (let x = 0, i = 0; x <= 1440; x += 36, i++) d += `L${x} ${i % 2 ? 3 + (i % 3) * 2 : 12}`;
  return d + "V16Z";
})();

/** The folded waterline that sits on top of a sea section. */
export function Waterline() {
  return (
    <svg className="waterline" viewBox="0 0 1440 16" preserveAspectRatio="none" aria-hidden="true">
      <path d={WAVE} fill="var(--sea1)" />
    </svg>
  );
}

/** Depth bands and light shafts. `children` are drawn in the same 1440 x 478 space. */
export function Water({ children }: { children?: React.ReactNode }) {
  return (
    <svg className="water" viewBox="0 0 1440 478" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path fill="var(--sea2)" d="M0 214 190 176 420 232 700 186 960 238 1210 180 1440 222V478H0Z" />
      <path fill="var(--sea3)" d="M0 372 240 338 520 384 800 344 1080 392 1300 350 1440 376V478H0Z" />
      <g fill="var(--shaft)">
        <path d="M640 0H730L560 478H360Z" />
        <path d="M800 0H840L740 478H650Z" />
        <path d="M1290 0H1400L1440 300V478H1330Z" />
      </g>
      {children}
    </svg>
  );
}

/** The seabed under a sea section. Overlaps the next section by 34px. */
export function Seabed({ children, to = "sand" }: { children?: React.ReactNode; to?: string }) {
  return (
    <svg className="reef" viewBox="0 0 1440 270" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {children}
      <path fill="var(--sand2)" d="M0 214 170 232 400 210 690 236 930 214 1190 234 1440 208V270H0Z" />
      <path fill={`var(--${to})`} d="M0 238 260 228 540 246 860 230 1150 248 1440 232V271H0Z" />
    </svg>
  );
}

/** A folded edge between two sections: `lip` is the strip that shows between them. */
export function Edge({ from, lip, to }: { from: string; lip: string; to: string }) {
  return (
    <svg className="edge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path fill={`var(--${from})`} d="M0 0H1440V90H0Z" />
      <path fill={`var(--${lip})`} d="M0 26 190 12 430 40 720 16 1010 44 1250 20 1440 34V91H0Z" />
      <path fill={`var(--${to})`} d="M0 58 260 44 520 70 830 48 1120 74 1440 54V91H0Z" />
    </svg>
  );
}
