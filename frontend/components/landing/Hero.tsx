"use client";

import { useRef } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { BRAND } from "@/lib/brand";
import { EVAL_RESULTS } from "@/lib/evalResults";
import { useStartDemo } from "@/lib/useStartDemo";
import { PromptBar } from "./PromptBar";
import { SurvivalCurve } from "./SurvivalCurve";

const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { start, loading } = useStartDemo();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      SplitText.create("[data-hero='title']", {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, { yPercent: 110, duration: 1.4, ease: "expo.out", stagger: 0.12, delay: 0.15 });
        },
      });
      tl.from("[data-hero='sub']", { y: 18, opacity: 0, duration: 1.1 }, 0.7)
        .from("[data-hero='prompt']", { y: 22, opacity: 0, duration: 1.1 }, 0.85)
        .from("[data-hero='cta2'] > *", { y: 12, opacity: 0, stagger: 0.08, duration: 0.8 }, 1.0)
        .from("[data-hero='metric']", { y: 16, opacity: 0, stagger: 0.08, duration: 0.9 }, 1.2)
        .from("[data-hero='rule']", { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.inOut" }, 1.1);

      // Leaving the hero: the chart sinks and fades, the copy lifts away.
      gsap.to("[data-hero='curve']", {
        yPercent: 18, opacity: 0.1, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero='content']", {
        yPercent: -8, opacity: 0.15, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 30%", scrub: true },
      });
      ScrollTrigger.refresh();
    },
    { scope: root },
  );

  const metrics = [
    { k: pct(EVAL_RESULTS.withBH.driverPrecision), v: "of flagged causes are real", sub: `vs ${pct(EVAL_RESULTS.rawP.driverPrecision)} without our checks` },
    { k: pct(EVAL_RESULTS.withBH.falsePositiveRate), v: "false-alarm rate", sub: `vs ${pct(EVAL_RESULTS.rawP.falsePositiveRate)} without our checks` },
    { k: "21", v: "specialist AI steps", sub: "with 3 quality checks" },
    { k: "10k", v: "simulations per idea", sub: "based on real case studies" },
  ];

  return (
    <section ref={root} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div data-hero="curve" className="pointer-events-none absolute bottom-[132px] right-0 -z-10 h-[56%] min-h-[300px] w-full opacity-60 [mask-image:linear-gradient(90deg,transparent,#000_22%)] lg:w-[72%] lg:opacity-100">
        <SurvivalCurve className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60%] bg-[radial-gradient(ellipse_70%_80%_at_30%_0%,rgba(45,212,191,0.06),transparent_70%)]" />

      <div data-hero="content" className="mx-auto flex w-full max-w-site flex-1 flex-col justify-center px-4 pb-8 pt-32 sm:px-8">
        <p className="mb-6 font-mono text-[12px] text-zinc-500">{BRAND.category}</p>
        <h1
          data-hero="title"
          className="max-w-[15ch] font-display text-[52px] leading-[0.95] text-zinc-50 sm:text-[84px] lg:text-[104px] min-[1800px]:text-[132px]"
        >
          Customers leave for reasons you can <em className="text-brand">prove.</em>
        </h1>
        <div className="mt-9 max-w-[32rem]">
          <p data-hero="sub" className="text-[16px] leading-[1.7] text-zinc-400 sm:text-[17px]">
            Upload your customer data. {BRAND.name} finds what really drives churn with proven statistics, then a team of AI agents turns it into a 30-60-90 day plan with evidence behind every step.
          </p>
          <div data-hero="prompt" className="mt-7">
            <PromptBar />
          </div>
          <div data-hero="cta2" className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px]">
            <button
              type="button"
              onClick={start}
              disabled={loading}
              className="group inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-zinc-50 disabled:opacity-60"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-brand/60">
                <Play className="h-3 w-3 fill-brand text-brand" />
              </span>
              {loading ? "Loading demo…" : "Watch a full run"}
            </button>
            <Link href="#evals" className="text-zinc-400 underline decoration-white/15 underline-offset-4 transition-colors hover:text-zinc-100">
              See the evals
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-site px-4 pb-8 sm:px-8">
        <div data-hero="rule" className="mb-5 h-px w-full bg-white/12" />
        <dl className="grid grid-cols-2 gap-x-10 gap-y-5 sm:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.v} data-hero="metric">
              <dt className="font-display text-[36px] leading-none text-zinc-50 tnum">{m.k}</dt>
              <dd className="mt-2 text-[12.5px] text-zinc-300">{m.v}</dd>
              <dd className="font-mono text-[10.5px] text-zinc-600">{m.sub}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
