/* Churnly identity geometry — single source of truth for the mark and the
   custom lettering. Consumed by components/brand/Logo.tsx and by
   scripts/build-brand-assets.mjs (which writes every static asset), so the
   header, favicon, social card and README can never drift apart.

   THE MARK — "Orbit". A ring that is the customer base; the single dot in
   its opening is the customer you are keeping. Read as a C, as a cycle, and
   as a retained point. 32-unit grid, centre (16,16), centreline r 12.2,
   stroke 3.2 (outer r 13.8). The dot (r 3.1) sits on the centreline, level with
   the opening, so the ring and the point are one gesture.

   THE LETTERING — monoline geometric capitals drawn on a 20-unit cap height
   with a 2.4 stroke (12%), butt terminals and one shared optical rhythm.
   Everything is drawn from paths, so it renders identically everywhere —
   no font loading, no fallback shift. */

export const MARK = {
  ring: "M26.77 10.27A12.2 12.2 0 1 0 26.77 21.73",
  ringStroke: 3.2,
  dot: { cx: 28.2, cy: 16, r: 3.1 },
  size: 32,
};

export const COLORS = {
  ink: "#0a0c10",
  paper: "#f4f4f5",
  teal: "#2dd4bf",
};

const STROKE = 2.4;
const H = 20;

/* [advance width, path] — x origin is the letter's left outer edge. */
const GLYPHS = {
  C: [17.6, "M16.4 4.1A8.8 8.8 0 1 0 16.4 15.9"],
  H: [16, "M1.2 0V20M14.8 0V20M1.2 10H14.8"],
  U: [16, "M1.2 0V12A6.8 6.8 0 0 0 14.8 12V0"],
  R: [15.4, "M1.2 0V20M1.2 1.2H8.4A4.9 4.9 0 0 1 8.4 11H1.2M7.8 11L14.4 20"],
  N: [16, "M1.2 0V20M14.8 0V20M1.2 -0.4L14.8 20.4"],
  L: [12, "M1.2 0V18.8H12"],
  Y: [17, "M0.9 -0.5L8.5 10.4M16.1 -0.5L8.5 10.4M8.5 10V20"],
};

/* Optical spacing: round–round pairs sit tighter, straight–straight looser. */
const GAP = { CH: 3.6, HU: 4.4, UR: 4.4, RN: 4.4, NL: 4.4, LY: 2.2 };

export function buildWordmark(text = "CHURNLY") {
  let x = 0;
  const parts = [];
  const letters = text.split("");
  letters.forEach((ch, i) => {
    const [w, d] = GLYPHS[ch];
    parts.push(`<path transform="translate(${+x.toFixed(2)} 0)" d="${d}"/>`);
    x += w;
    if (i < letters.length - 1) x += GAP[ch + letters[i + 1]] ?? 4.4;
  });
  return { width: +x.toFixed(2), height: H, stroke: STROKE, paths: parts.join("") };
}

export const WORDMARK = buildWordmark("CHURNLY");
export const WORDMARK_D = (() => {
  // same geometry as one path string per letter, for React rendering
  let x = 0;
  const out = [];
  const t = "CHURNLY";
  [...t].forEach((ch, i) => {
    out.push({ x: +x.toFixed(2), d: GLYPHS[ch][1] });
    x += GLYPHS[ch][0];
    if (i < t.length - 1) x += GAP[ch + t[i + 1]] ?? 4.4;
  });
  return out;
})();
