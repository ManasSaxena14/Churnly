"use client";

import { useRef } from "react";
import { BadgeCheck, Dices, FlaskConical, Scale, ShieldAlert, Sigma } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { SplitReveal } from "@/components/motion";

const ITEMS = [
  {
    icon: Sigma, title: "Only real patterns count",
    body: "Every customer group is tested against everyone else, and anything that could be chance is filtered out. The AI is only allowed to explain patterns that pass.",
  },
  {
    icon: Scale, title: "Causes are double-checked",
    body: "In deep mode the diagnosis runs three separate times. A cause only makes it into your report if at least two of the three runs agree on it.",
  },
  {
    icon: ShieldAlert, title: "Every idea gets challenged",
    body: "A separate AI reviewer's only job is to find weak spots. If it flags a serious problem with an idea, that idea doesn't make the plan.",
  },
  {
    icon: Dices, title: "Impact numbers have sources",
    body: "Expected results come from simulations based on published case studies — not from an AI guessing a number. When no source exists, we say so.",
  },
  {
    icon: FlaskConical, title: "Tested against known answers",
    body: "We build test datasets where we already know the real causes of churn, then measure how often we find them. The numbers on this page come from those tests.",
  },
  {
    icon: BadgeCheck, title: "Every recommendation shows its proof",
    body: "Each problem in your plan links to the data behind it, a cited source and a simulated result. Anything missing a piece is clearly marked.",
  },
];

export function Guarantees() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-g='row']", {
        y: 36, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.09,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.from("[data-g='rule']", {
        scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut", stagger: 0.09,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="why" className="relative mx-auto max-w-site px-4 py-28 sm:px-8">
      <p className="font-mono text-[12px] text-brand">Why it&apos;s different</p>
      <SplitReveal className="mt-3 max-w-3xl font-display text-[40px] leading-[1.02] text-zinc-50 sm:text-[64px]">
        No guesswork. <span data-keep className="inline-block italic text-brand">Every claim</span> is checked.
      </SplitReveal>
      <ol className="mt-16 grid gap-x-16 md:grid-cols-2">
        {ITEMS.map(({ icon: Icon, title, body }, i) => (
          <li key={title} data-g="row" className="group relative py-8">
            <span data-g="rule" aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-white/12 transition-colors duration-500 group-hover:bg-brand/60" />
            <div className="flex items-start gap-6">
              <span className="font-display text-[44px] leading-none text-zinc-600 tnum transition-colors duration-500 group-hover:text-brand">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h3 className="flex items-center gap-2.5 font-sans text-[18px] font-medium tracking-[-0.01em] text-zinc-50">
                  {title}
                  <Icon className="h-4 w-4 text-zinc-600 transition-colors duration-500 group-hover:text-brand" strokeWidth={1.6} aria-hidden="true" />
                </h3>
                <p className="mt-2.5 max-w-md text-[14.5px] leading-[1.7] text-zinc-400">{body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
