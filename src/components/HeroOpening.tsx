"use client";

import { ArrowUpRight, Play } from "lucide-react";

interface HeroOpeningProps {
  onOpenStudio: () => void;
  onLaunchSample: () => void;
}

export function HeroOpening({
  onOpenStudio,
  onLaunchSample,
}: HeroOpeningProps) {
  return (
    <section
      aria-label="NightReel Opening Hero"
      className="relative mx-auto max-w-7xl overflow-x-clip border-b border-white/[0.08] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16"
    >
      {/* Editorial Index Top Bar */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
        <span>Vol. 01 — Release Page &amp; Promo Kit Studio</span>
        <span className="flex items-center gap-2 text-zinc-200">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.85)]" />
          Independent Music &amp; Cinema
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Serif + Cool Studio Gradient */}
        <div className="lg:col-span-7">
          <h1 className="font-display-serif text-[clamp(3.6rem,8.4vw,7.2rem)] font-normal leading-[0.9] tracking-[-0.02em] text-[#f5f5f7]">
            Cinema-grade
            <br />
            <span className="bg-gradient-to-r from-indigo-200 via-sky-200 to-zinc-100 bg-clip-text italic text-transparent">
              releases,
            </span>{" "}
            owned
            <br />
            by the artist.
          </h1>

          <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-zinc-400">
            Turn a two-sentence studio note into a standalone premiere page,
            liner-note press bio, social rollout, and 7-day drop calendar—exported
            as clean HTML you host anywhere.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenStudio}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f5f5f7] to-indigo-100 px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#06070c] shadow-[0_12px_32px_-10px_rgba(129,140,248,0.45)] transition duration-200 hover:brightness-105 active:scale-[0.98]"
            >
              <span>Open Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onLaunchSample}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-100 backdrop-blur-md transition duration-200 hover:border-indigo-300/40 hover:bg-white/[0.08] active:scale-[0.98]"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>Preview Sample</span>
            </button>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 border-t border-white/[0.08] pt-5 font-mono">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Output
              </p>
              <p className="mt-1 text-xs text-zinc-100">HTML5 + Kit</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Rollout
              </p>
              <p className="mt-1 text-xs text-zinc-100">7-Day Plan</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                Cut
              </p>
              <p className="mt-1 text-xs text-indigo-300">0% Fees</p>
            </div>
          </div>
        </div>

        {/* Right: Cohesive Obsidian / Indigo-Silver Vinyl Sleeve + Spinning Disc */}
        <div className="relative flex items-center justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[420px]">
            {/* Spinning vinyl record peeking out from right */}
            <div
              aria-hidden="true"
              className="nr-vinyl-spin pointer-events-none absolute right-0 top-1/2 hidden h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-white/10 bg-[radial-gradient(circle_at_center,#141726_0%,#141726_24%,#07080d_25%,#0f1220_32%,#06070a_33%,#111424_48%,#06070a_49%,#111424_64%,#06070a_65%,#0c0e18_100%)] shadow-[0_24px_70px_-16px_rgba(79,70,229,0.35)] sm:flex sm:items-center sm:justify-center"
            >
              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-indigo-200/35 bg-gradient-to-br from-indigo-400 via-slate-300 to-indigo-300 text-center text-[#07080d]">
                <span className="font-mono text-[8px] font-bold uppercase tracking-[0.18em]">
                  Side A
                </span>
                <span className="font-display-serif text-sm italic">NR-26</span>
              </div>
            </div>

            {/* Album Sleeve Cover */}
            <div className="relative z-10 flex aspect-square w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-lg border border-white/15 bg-[linear-gradient(155deg,#131626_0%,#090b12_52%,#171b32_100%)] p-6 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.92)]">
              <div className="flex items-start justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400">
                <span>NR-026</span>
                <span>24-BIT / 96KHZ</span>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-indigo-300">
                  Original Release
                </p>
                <p className="font-display-serif mt-2 text-5xl leading-[0.9] text-[#f5f5f7]">
                  Glass
                  <br />
                  <span className="bg-gradient-to-r from-indigo-200 to-sky-200 bg-clip-text italic text-transparent">
                    Orbit
                  </span>
                </p>
              </div>

              <div className="flex items-end justify-between border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">
                <span>04:12 • LP</span>
                <span className="text-zinc-100">Master Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
