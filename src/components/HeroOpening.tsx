"use client";

import { ArrowDownRight, Disc3, Play } from "lucide-react";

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
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24"
    >
      <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
        {/* Left: Editorial Cinema Masthead */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-zinc-200">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              NightReel Studio
            </span>
            <span className="text-zinc-700">/</span>
            <span>Music &amp; Cinema</span>
            <span className="text-zinc-700">/</span>
            <span>Standalone HTML Export</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.045em] text-[#f5f5f4] sm:text-6xl lg:text-[68px] lg:leading-[0.98]">
            Own the premiere, not just the link.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
            Turn a two-sentence studio note into a standalone release page,
            press-ready story, social campaign, and 7-day drop calendar—exported
            as clean HTML you host anywhere.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenStudio}
              className="inline-flex items-center gap-2 rounded-lg bg-[#f5f5f4] px-5 py-3 text-sm font-semibold text-zinc-950 transition duration-200 hover:bg-amber-300 active:scale-[0.97]"
            >
              <span>Open Release Studio</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onLaunchSample}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-200 transition duration-200 hover:border-zinc-600 hover:bg-zinc-800/90 active:scale-[0.97]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Load Sample Drop</span>
            </button>
          </div>
        </div>

        {/* Right: Tactile Release Specimen Frame */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-950/80 shadow-2xl shadow-black/60 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
              <span>SPECIMEN &bull; NR-026</span>
              <span className="inline-flex items-center gap-1.5 text-amber-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                MASTER READY
              </span>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                    LP / 24-BIT MASTER
                  </p>
                  <p className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-zinc-100">
                    GLASS ORBIT
                  </p>
                </div>
                <Disc3 className="h-11 w-11 shrink-0 text-zinc-600" strokeWidth={1.25} />
              </div>

              <div className="mt-6 grid grid-cols-3 divide-x divide-zinc-800/80 border-t border-zinc-800/80 pt-4 font-mono text-[11px]">
                <div className="pr-3">
                  <p className="text-[10px] uppercase text-zinc-500">Format</p>
                  <p className="mt-1 text-zinc-200">HTML5</p>
                </div>
                <div className="px-3">
                  <p className="text-[10px] uppercase text-zinc-500">Kit</p>
                  <p className="mt-1 text-zinc-200">7-Day</p>
                </div>
                <div className="pl-3">
                  <p className="text-[10px] uppercase text-zinc-500">Fees</p>
                  <p className="mt-1 text-amber-300">0%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
