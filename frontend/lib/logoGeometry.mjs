/* Churnly identity geometry — single source of truth for the mark and the
   custom lettering. Consumed by components/brand/Logo.tsx and by
   scripts/build-brand-assets.mjs (which writes every static asset), so the
   header, favicon, social card and README can never drift apart.

   THE MARK — "Survival". A solid disc is cut by a single decay curve: the
   survival curve every retention analysis is built on, falling fast and then
   flattening. Everything above the line is who left; the teal body below
   it is who stayed. One shape, one cut, one idea — and it holds at 16 px.
   32-unit grid, disc centre (16,16) r 14, slit 2.6 wide.

   THE LETTERING — lowercase geometric monoline, 2.8 stroke, 20-unit ascender,
   12.5 x-height, butt terminals, round bowls, one shared optical rhythm.
   Drawn from paths, so it renders identically everywhere — no font loading. */

export const MARK = {
  disc: { cx: 16, cy: 16, r: 14 },
  /* the survival curve: steep early drop, long flat tail */
  cut: "M-1 3.6C7 4.2 9.5 17.6 17.5 19.6S28 20.4 33 20.4",
  cutWidth: 2.4,
  size: 32,
};
/* region below the curve (the retained customers) */
MARK.below = `${MARK.cut}V33H-1Z`;

export const COLORS = {
  ink: "#0a0c10",
  paper: "#f4f4f5",
  teal: "#2dd4bf",
  tealOnLight: "#0f9d8e",
};

const STROKE = 2.8;
const H = 27; // viewBox height incl. the y descender
const ASC = 20; // ascender height / baseline y
const XH = 7.5; // x-height line (top of lowercase body)

/* [advance width, path] — x origin is the letter's left outer edge. */
const GLYPHS = {
  c: [12, "M9.7 10.3A4.85 4.85 0 1 0 9.7 17.2"],
  h: [13.6, "M1.4 0V20M1.4 14.3A5.4 5.4 0 0 1 12.2 14.3V20"],
  u: [13.6, "M1.4 7.5V13.2A5.4 5.4 0 0 0 12.2 13.2M12.2 7.5V20"],
  r: [9.2, "M1.4 7.5V20M1.4 14.3A5.4 5.4 0 0 1 6.8 8.9H9.2"],
  n: [13.6, "M1.4 7.5V20M1.4 14.3A5.4 5.4 0 0 1 12.2 14.3V20"],
  l: [2.8, "M1.4 0V20"],
  y: [13.6, "M1.4 7.5V13.2A5.4 5.4 0 0 0 12.2 13.2M12.2 7.5V21A4.6 4.6 0 0 1 3 21"],
};

/* Optical spacing between pairs (round–round tighter, straight–straight looser). */
const GAP = { ch: 2.8, hu: 3.4, ur: 3.4, rn: 2.6, nl: 3.4, ly: 3.4 };

function layout(text) {
  let x = 0;
  const out = [];
  [...text].forEach((ch, i) => {
    out.push({ x: +x.toFixed(2), d: GLYPHS[ch][1] });
    x += GLYPHS[ch][0];
    if (i < text.length - 1) x += GAP[ch + text[i + 1]] ?? 3.2;
  });
  return { glyphs: out, width: +x.toFixed(2) };
}

const L = layout("churnly");
export const WORDMARK_D = L.glyphs;
export const WORDMARK = {
  width: L.width,
  height: H,
  asc: ASC,
  xh: XH,
  stroke: STROKE,
  paths: L.glyphs.map((g) => `<path transform="translate(${g.x} 0)" d="${g.d}"/>`).join(""),
};
