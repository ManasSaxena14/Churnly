/* Regenerates every static brand asset from lib/logoGeometry.mjs.
   Run:  node scripts/build-brand-assets.mjs   (needs the `sharp` that ships with Next) */
import { mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { MARK, COLORS, WORDMARK } from "../lib/logoGeometry.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const brand = join(root, "public", "brand");
mkdirSync(brand, { recursive: true });

const mark = (ring, dot) =>
  `<path d="${MARK.ring}" fill="none" stroke="${ring}" stroke-width="${MARK.ringStroke}"/>` +
  `<circle cx="${MARK.dot.cx}" cy="${MARK.dot.cy}" r="${MARK.dot.r}" fill="${dot}"/>`;

const svg = (w, h, vb, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${body}</svg>\n`;

/* Free-standing mark (transparent) — light ink for dark UI, dark ink for light UI. */
const markOnDark = svg(512, 512, "0 0 32 32", mark(COLORS.paper, COLORS.teal));
const markOnLight = svg(512, 512, "0 0 32 32", mark(COLORS.ink, "#0f9d8e"));
const markMono = (c) => svg(512, 512, "0 0 32 32", mark(c, c));

/* Tile — app icon / favicon: mark centred on a deep ink rounded square. */
const tile = (r = 7) =>
  `<rect width="32" height="32" rx="${r}" fill="${COLORS.ink}"/>` +
  `<g transform="translate(3.52 3.52) scale(0.78)">${mark(COLORS.paper, COLORS.teal)}</g>`;
const tileSvg = svg(512, 512, "0 0 32 32", tile());

/* Horizontal lockup: mark (32) + wordmark, cap height 13 beside the 28-unit ring. */
const wmScale = 13 / WORDMARK.height; // cap height 13 on the 32 grid
const wmW = WORDMARK.width * wmScale;
const gap = 11;
const lockW = 32 + gap + wmW;
const clip = `<clipPath id="cap"><rect x="-1" y="0" width="${WORDMARK.width + 2}" height="${WORDMARK.height}"/></clipPath>`;
const lockup = (ring, dot, word) =>
  svg(Math.round(lockW * 6), 192, `0 0 ${+lockW.toFixed(2)} 32`,
    mark(ring, dot) +
    `<g transform="translate(${32 + gap} ${(32 - 13) / 2}) scale(${+wmScale.toFixed(4)})" fill="none" stroke="${word}" stroke-width="${2.4}" clip-path="url(#cap)">${WORDMARK.paths}</g><defs>${clip}</defs>`);

writeFileSync(join(brand, "churnly-mark.svg"), markOnDark);
writeFileSync(join(brand, "churnly-mark-light.svg"), markOnLight);
writeFileSync(join(brand, "churnly-mark-mono.svg"), markMono(COLORS.ink));
writeFileSync(join(brand, "churnly-app-icon.svg"), tileSvg);
writeFileSync(join(brand, "churnly-logo-dark.svg"), lockup(COLORS.paper, COLORS.teal, COLORS.paper));
writeFileSync(join(brand, "churnly-logo-light.svg"), lockup(COLORS.ink, "#0f9d8e", COLORS.ink));
/* Wordmark alone (white, used as a CSS mask for the giant footer lettering). */
writeFileSync(join(brand, "churnly-wordmark.svg"),
  svg(Math.round(WORDMARK.width * 20), 400, `-1.2 -1.2 ${WORDMARK.width + 2.4} ${WORDMARK.height + 2.4}`,
    `<g fill="none" stroke="#fff" stroke-width="2.4" clip-path="url(#cap)">${WORDMARK.paths}</g><defs>${clip}</defs>`));
writeFileSync(join(root, "app", "icon.svg"), svg(32, 32, "0 0 32 32", tile(8)));

/* Raster set */
const png = (file, size, s) => sharp(Buffer.from(s), { density: 384 }).resize(size, size).png().toFile(file);
await png(join(root, "app", "apple-icon.png"), 180, tileSvg);
await png(join(brand, "churnly-icon-192.png"), 192, tileSvg);
await png(join(brand, "churnly-icon-512.png"), 512, tileSvg);

/* Social card 1200×630: ink field, centred lockup. */
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${COLORS.ink}"/><g transform="translate(${(1200 - lockW * 9) / 2} ${(630 - 32 * 9) / 2}) scale(9)">${
  mark(COLORS.paper, COLORS.teal) +
  `<g transform="translate(${32 + gap} ${(32 - 13) / 2}) scale(${wmScale})" fill="none" stroke="${COLORS.paper}" stroke-width="2.4" clip-path="url(#cap)">${WORDMARK.paths}</g><defs>${clip}</defs>`
}</g></svg>`;
await sharp(Buffer.from(card), { density: 192 }).png().toFile(join(brand, "churnly-og.png"));

/* favicon.ico (PNG-in-ICO, 32 + 48) */
const ico = async (sizes) => {
  const imgs = await Promise.all(sizes.map((s) => sharp(Buffer.from(tileSvg), { density: 384 }).resize(s, s).png().toBuffer()));
  const head = Buffer.alloc(6); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let off = 6 + 16 * sizes.length;
  const dir = imgs.map((b, i) => {
    const e = Buffer.alloc(16);
    e[0] = sizes[i]; e[1] = sizes[i]; e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(b.length, 8); e.writeUInt32LE(off, 12); off += b.length; return e;
  });
  return Buffer.concat([head, ...dir, ...imgs]);
};
writeFileSync(join(root, "app", "favicon.ico"), await ico([16, 32, 48]));
console.log("brand assets written");
