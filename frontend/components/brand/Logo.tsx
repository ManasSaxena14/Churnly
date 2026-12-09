"use client";

import { useId } from "react";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { COLORS, MARK, WORDMARK, WORDMARK_D } from "@/lib/logoGeometry.mjs";

/* Churnly identity — the "Survival" mark and custom lowercase lettering.
   A disc cut by the survival curve: above the line, who left; the teal body
   below it, who stayed. Geometry lives in lib/logoGeometry.mjs and also
   generates every static asset (npm run brand), so the app, favicon, social
   card and README always match. */

type Tone = "dark" | "ink";

/** The mark on its own. tone "dark" suits dark UI (default), "ink" suits light
   paper/print, `mono` renders a single currentColor shape with the cut intact. */
export function LogoMark({ className, mono = false, tone = "dark" }: { className?: string; mono?: boolean; tone?: Tone }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const top = mono ? "currentColor" : tone === "ink" ? COLORS.ink : COLORS.paper;
  const below = mono ? "currentColor" : tone === "ink" ? COLORS.tealOnLight : COLORS.teal;
  const { cx, cy, r } = MARK.disc;
  return (
    <svg viewBox="0 0 32 32" className={cn("h-7 w-7 flex-shrink-0", className)} aria-hidden="true">
      <defs>
        <clipPath id={`${uid}c`}><circle cx={cx} cy={cy} r={r} /></clipPath>
        <mask id={`${uid}m`}>
          <rect x="-2" y="-2" width="36" height="36" fill="#fff" />
          <path d={MARK.cut} fill="none" stroke="#000" strokeWidth={MARK.cutWidth} />
        </mask>
      </defs>
      <g mask={`url(#${uid}m)`}>
        <circle cx={cx} cy={cy} r={r} fill={top} />
        <path d={MARK.below} fill={below} clipPath={`url(#${uid}c)`} />
      </g>
    </svg>
  );
}

/** Custom monoline lowercase "churnly", drawn in currentColor. Sized by
   font-size: the ascender is 0.72em, so existing `text-*` classes still work. */
export function Wordmark({ className }: { className?: string }) {
  const k = 0.72 / WORDMARK.asc; // em per drawing unit
  return (
    <svg
      role="img"
      aria-label={BRAND.name}
      viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`}
      className={cn("inline-block flex-shrink-0 text-zinc-50", className)}
      style={{ height: `${WORDMARK.height * k}em`, width: `${WORDMARK.width * k}em` }}
    >
      <g fill="none" stroke="currentColor" strokeWidth={WORDMARK.stroke}>
        {WORDMARK_D.map((g, i) => (
          <path key={i} transform={`translate(${g.x} 0)`} d={g.d} />
        ))}
      </g>
    </svg>
  );
}

export function Logo({ href = "/", className, compact }: { href?: string; className?: string; compact?: boolean }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5", className)} aria-label={`${BRAND.name} home`}>
      <LogoMark className="h-[28px] w-[28px] transition-transform duration-500 ease-out group-hover:-rotate-12" />
      {!compact && <Wordmark className="text-[24px]" />}
    </Link>
  );
}
