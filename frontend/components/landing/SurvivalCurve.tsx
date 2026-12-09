"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/* The hero's artwork: a Kaplan–Meier survival curve that draws itself, with a
   marker that rides the line and a cliff annotation that lands at day 30.
   Ghost cohorts sit behind it. `progress` (0→1, fed by the hero's scroll)
   lifts and fades the whole chart as you leave the section. */
const MAIN = "M0 70 C150 72 250 74 330 118 S470 300 600 340 S880 392 1100 402 S1360 408 1440 410";
const GHOSTS = [
  "M0 70 C170 70 300 150 430 214 S700 330 980 368 S1300 384 1440 388",
  "M0 70 C120 76 190 190 280 252 S520 372 800 400 S1250 424 1440 428",
  "M0 70 C200 70 340 108 500 160 S840 286 1120 330 S1360 350 1440 356",
];

export function SurvivalCurve({ className }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null);
  const main = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);

  useGSAP(
    () => {
      const path = main.current;
      const marker = dot.current;
      if (!path || !marker) return;
      const len = path.getTotalLength();
      const place = (t: number) => {
        const p = path.getPointAtLength(len * t);
        marker.setAttribute("transform", `translate(${p.x} ${p.y})`);
      };
      if (prefersReducedMotion()) { place(0.42); return; }

      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set("[data-sc='area']", { opacity: 0 });
      gsap.set("[data-sc='ghost']", { opacity: 0 });
      gsap.set("[data-sc='note']", { opacity: 0, y: 8 });
      gsap.set(marker, { opacity: 0 });

      const state = { t: 0 };
      const tl = gsap.timeline({ delay: 0.5, defaults: { ease: "power2.inOut" } });
      tl.to("[data-sc='ghost']", { opacity: 1, duration: 1.4, stagger: 0.18, ease: "power1.out" }, 0)
        .to(marker, { opacity: 1, duration: 0.3 }, 0.1)
        .to(path, { strokeDashoffset: 0, duration: 3.2, ease: "power3.inOut" }, 0.1)
        .to(state, { t: 1, duration: 3.2, ease: "power3.inOut", onUpdate: () => place(state.t) }, 0.1)
        .to("[data-sc='area']", { opacity: 1, duration: 1.4, ease: "power1.out" }, 2)
        .to("[data-sc='note']", { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.25 }, 1.35);

      // Quietly keep breathing once drawn: the marker patrols the line.
      tl.add(() => {
        gsap.to(state, {
          t: 0.36, duration: 5, ease: "sine.inOut", repeat: -1, yoyo: true,
          onUpdate: () => place(state.t),
        });
      }, 3.4);
    },
    { scope: root },
  );

  return (
    <svg
      ref={root}
      viewBox="0 0 1440 480"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      role="img"
      aria-label="A survival curve falling steeply after day 30, then flattening"
    >
      <defs>
        <linearGradient id="sc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2dd4bf" stopOpacity="0.16" />
          <stop offset="1" stopColor="#2dd4bf" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[110, 230, 350].map((y, i) => (
        <g key={y}>
          <line x1="0" x2="1440" y1={y} y2={y} stroke="#ece8df" strokeOpacity="0.07" strokeDasharray="2 7" />
          <text x="24" y={y - 8} fill="#ece8df" fillOpacity="0.28" fontSize="11" fontFamily="var(--nf-mono), monospace">{["75%", "50%", "25%"][i]}</text>
        </g>
      ))}
      {GHOSTS.map((d) => (
        <path key={d} data-sc="ghost" d={d} fill="none" stroke="#ece8df" strokeOpacity="0.14" strokeWidth="1" />
      ))}
      <path data-sc="area" d={`${MAIN} V480 H0 Z`} fill="url(#sc-fill)" />
      <path ref={main} d={MAIN} fill="none" stroke="#2dd4bf" strokeWidth="2.2" strokeLinecap="round" />
      <g ref={dot}>
        <circle r="14" fill="#2dd4bf" fillOpacity="0.14" />
        <circle r="5" fill="#2dd4bf" />
      </g>
      <g data-sc="note" fontFamily="var(--nf-mono), monospace" fontSize="12">
        <circle cx="330" cy="118" r="3.5" fill="#07090a" stroke="#ece8df" strokeOpacity="0.7" />
        <line x1="338" x2="372" y1="122" y2="146" stroke="#ece8df" strokeOpacity="0.35" />
        <text x="380" y="146" fill="#ece8df" fillOpacity="0.85">day 30 cliff</text>
        <text x="380" y="164" fill="#ece8df" fillOpacity="0.4">p = 0.003, BH-adjusted</text>
      </g>
      <g data-sc="note" fontFamily="var(--nf-mono), monospace" fontSize="12">
        <line x1="1100" x2="1100" y1="402" y2="440" stroke="#ece8df" strokeOpacity="0.4" />
        <text x="1100" y="458" textAnchor="middle" fill="#ece8df" fillOpacity="0.5">retained</text>
      </g>
    </svg>
  );
}
