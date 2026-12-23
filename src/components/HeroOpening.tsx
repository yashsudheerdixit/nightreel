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
      className="relative mx-auto max-w-7xl overflow-x-clip border-b border-[#f4f1ea]/[0.09] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16"
    >
      {/* Editorial Index Top Bar */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#f4f1ea]/[0.08] pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9b958a]">
        <span>Vol. 01 — Release Page &amp; Promo Kit Studio</span>
        <span className="flex items-center gap-2 text-[#f4f1ea]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c89f65]" />
          Independent Music &amp; Cinema
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Monumental Editorial Serif Headline */}
        <div className="lg:col-span-7">
          <h1 className="font-display-serif text-[clamp(3.6rem,8.4vw,7.2rem)] font-normal leading-[0.9] tracking-[-0.02em] text-[#f4f1ea]">
            Cinema-grade
            <br />
            <span className="italic text-[#d8c4a0]">releases,</span> owned
            <br />
            by the artist.
          </h1>

          <p className="mt-8 max-w-lg text-[15px] leading-relaxed text-[#a8a299]">
            Turn a two-sentence studio note into a standalone premiere page,
            liner-note press bio, social rollout, and 7-day drop calendar—exported
            as clean HTML you host anywhere.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenStudio}
              className="inline-flex items-center gap-2 rounded-sm bg-[#f4f1ea] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#070708] transition duration-200 hover:bg-[#d8c4a0] active:scale-[0.98]"
            >
              <span>Open Studio</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onLaunchSample}
              className="inline-flex items-center gap-2 rounded-sm border border-[#f4f1ea]/20 bg-transparent px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4f1ea] transition duration-200 hover:border-[#f4f1ea]/50 hover:bg-[#f4f1ea]/[0.05] active:scale-[0.98]"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>Preview Sample</span>
            </button>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 border-t border-[#f4f1ea]/[0.09] pt-5 font-mono">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#7e786e]">
                Output
              </p>
              <p className="mt-1 text-xs text-[#f4f1ea]">HTML5 + Kit</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#7e786e]">
                Rollout
              </p>
              <p className="mt-1 text-xs text-[#f4f1ea]">7-Day Plan</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#7e786e]">
                Cut
              </p>
              <p className="mt-1 text-xs text-[#d8c4a0]">0% Fees</p>
            </div>
          </div>
        </div>

        {/* Right: Tactile Gatefold Vinyl Sleeve + Spinning Disc */}
        <div className="relative flex items-center justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[420px]">
            {/* Spinning vinyl record peeking out from right */}
            <div
              aria-hidden="true"
              className="nr-vinyl-spin pointer-events-none absolute right-0 top-1/2 hidden h-[280px] w-[280px] -translate-y-1/2 rounded-full border border-[#f4f1ea]/10 bg-[radial-gradient(circle_at_center,#1b1917_0%,#1b1917_24%,#0b0a09_25%,#121110_32%,#080808_33%,#141312_48%,#080808_49%,#141312_64%,#080808_65%,#11100f_100%)] shadow-2xl sm:flex sm:items-center sm:justify-center"
            >
              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#d8c4a0]/40 bg-[#c89f65] text-center text-[#070708]">
                <span className="font-mono text-[8px] font-bold uppercase tracking-[0.18em]">
                  Side A
                </span>
                <span className="font-display-serif text-sm italic">NR-26</span>
              </div>
            </div>

            {/* Album Sleeve Cover */}
            <div className="relative z-10 aspect-square w-full max-w-[320px] overflow-hidden border border-[#f4f1ea]/15 bg-[linear-gradient(155deg,#181614_0%,#0c0b0a_58%,#1e1912_100%)] p-6 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)] flex flex-col justify-between">
              <div className="flex items-start justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[#9b958a]">
                <span>NR-026</span>
                <span>24-BIT / 96KHZ</span>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#d8c4a0]">
                  Original Release
                </p>
                <p className="font-display-serif mt-2 text-5xl leading-[0.9] text-[#f4f1ea]">
                  Glass
                  <br />
                  <span className="italic">Orbit</span>
                </p>
              </div>

              <div className="flex items-end justify-between border-t border-[#f4f1ea]/10 pt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#9b958a]">
                <span>04:12 • LP</span>
                <span className="text-[#f4f1ea]">Master Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
