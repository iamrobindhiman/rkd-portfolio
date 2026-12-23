// The rules for article objects (content/art/*.json), shared by the site, the build check and
// scripts/art.mjs, which the Content Engine calls. The written guide is content/art/README.md.

/** Day colours, the same values as globals.css. `sea1` is the water behind the object: use it for holes. */
export const PAPER = {
  sea1: "#96e3da", c0: "#a93210", c1: "#ff6a2b", c2: "#ffb067", c3: "#ee7a35", c4: "#ff8138", c5: "#f05a1f", c6: "#c23f14",
  a1: "#ff8fa0", a2: "#e96a80", b1: "#ffd25e", b2: "#f0b32f", k1: "#1f8f83", k2: "#157167",
  r1: "#4a8f9c", r2: "#35747f", r3: "#6cabb4", f1: "#fff3cf", w1: "#fffaf0", w2: "#eadfc6", ink0: "#0b2430",
};
export const MOVES = ["lift", "slide", "spin", "swing", "stretch"];

const num = (n) => typeof n === "number" && Number.isFinite(n);
const inGrid = (p) => Array.isArray(p) && p.length === 2 && p.every((n) => num(n) && n >= -10 && n <= 110);

/** @param {unknown} art @returns {string[]} what is wrong with it; empty means it is fine */
export function checkArt(art) {
  const bad = [];
  if (!art || typeof art !== "object" || Array.isArray(art)) return ["must be a JSON object"];
  const { idea, shapes, move, ...rest } = /** @type {any} */ (art);
  for (const k of Object.keys(rest)) bad.push(`unknown field "${k}"`);
  if (typeof idea !== "string" || !idea.trim() || idea.length > 140) bad.push("idea: one plain sentence, up to 140 characters");
  if (!Array.isArray(shapes) || shapes.length < 4 || shapes.length > 20) return [...bad, "shapes: 4 to 20 of them"];
  const xs = [], ys = [], fills = new Set();
  shapes.forEach((s, i) => {
    const [fill, ...pts] = Array.isArray(s) ? s : [];
    if (typeof fill !== "string" || !Object.hasOwn(PAPER, fill)) return bad.push(`shape ${i}: unknown colour "${fill}"`);
    if (pts.length < 3 || pts.length > 16) return bad.push(`shape ${i}: needs 3 to 16 corners`);
    if (!pts.every(inGrid)) return bad.push(`shape ${i}: corners are [x, y] between -10 and 110`);
    fills.add(fill);
    for (const [x, y] of pts) { xs.push(x); ys.push(y); }
  });
  if (bad.length) return bad;
  if (fills.size < 3) bad.push("use at least 3 colours, or the folds do not show");
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  if (Math.max(w, h) < 75) bad.push(`too small: ${Math.round(w)} x ${Math.round(h)}, fill at least 75 of the 100 grid one way`);
  if (move !== undefined) {
    if (!move || !MOVES.includes(move.kind)) bad.push(`move.kind: one of ${MOVES.join(", ")}`);
    else {
      if (!Number.isInteger(move.from) || !Number.isInteger(move.to) || move.from < 0 || move.to < move.from || move.to >= shapes.length) bad.push("move.from and move.to: first and last moving shape, counted from 0");
      if (move.kind === "slide" && !(num(move.by) && Math.abs(move.by) <= 50)) bad.push("move.by: how far to slide, -50 to 50");
      if (["spin", "swing", "stretch"].includes(move.kind) && !inGrid(move.at)) bad.push("move.at: the [x, y] it turns around");
    }
  }
  return bad;
}

/** A standalone picture of the object on the water, for previews. */
export function artSvg(art) {
  const poly = ([fill, ...pts]) => `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="${PAPER[fill]}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 128 128" width="512" height="512"><rect x="-14" y="-14" width="128" height="128" fill="${PAPER.sea1}"/>${art.shapes.map(poly).join("")}</svg>`;
}
