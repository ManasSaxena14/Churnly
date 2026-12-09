"use client";

import { useId } from "react";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { COLORS, MARK, WORDMARK, WORDMARK_D } from "@/lib/logoGeometry.mjs";

/* Churnly identity — the "Orbit" mark and custom CHURNLY lettering.
   Geometry lives in lib/logoGeometry.mjs and also generates every static asset
   (npm run brand), so the app, favicon, social card and README always match. */

/** The mark on its own: a ring (the customer base) with the retained customer
   as a point in its opening. tone "dark" suits dark UI (default), "ink" suits
   light paper/print, `mono` uses currentColor for a single-colour render. */
export function LogoMark({ className, mono = false, tone = "dark" }: { className?: string; mono?: boolean; tone?: "dark" | "ink" }) {
  const ring = mono ? "currentColor" : tone === "ink" ? COLORS.ink : COLORS.paper;
  const dot = mono ? "currentColor" : tone === "ink" ? "#0f9d8e" : COLORS.teal;
  return (
    <svg viewBox="0 0 32 32" className={cn("h-7 w-7 flex-shrink-0", className)} aria-hidden="true">
      <path d={MARK.ring} fill="none" stroke={ring} strokeWidth={MARK.ringStroke} />
      <circle cx={MARK.dot.cx} cy={MARK.dot.cy} r={MARK.dot.r} fill={dot} />
    </svg>
  );
}

/** Custom monoline CHURNLY lettering, drawn in currentColor. Sized by font-size:
   cap height is 0.72em, so existing `text-*` classes keep controlling it. */
export function Wordmark({ className }: { className?: string }) {
  const id = useId();
  const clip = `cap-${id.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      role="img"
      aria-label={BRAND.name}
      viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`}
      className={cn("inline-block flex-shrink-0 text-zinc-50", className)}
      style={{ height: "0.72em", width: `${(0.72 * WORDMARK.width) / WORDMARK.height}em` }}
    >
      <defs>
        <clipPath id={clip}>
          <rect x="-1" y="0" width={WORDMARK.width + 2} height={WORDMARK.height} />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth={WORDMARK.stroke} clipPath={`url(#${clip})`}>
        {WORDMARK_D.map((g, i) => (
          <path key={i} transform={`translate(${g.x} 0)`} d={g.d} />
        ))}
      </g>
    </svg>
  );
}

export function Logo({ href = "/", className, compact }: { href?: string; className?: string; compact?: boolean }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-3", className)} aria-label={`${BRAND.name} home`}>
      <LogoMark className="h-[26px] w-[26px] transition-transform duration-500 ease-out group-hover:rotate-[24deg]" />
      {!compact && <Wordmark className="text-[18px]" />}
    </Link>
  );
}
