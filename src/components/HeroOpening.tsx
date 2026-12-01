"use client";

import { ArrowDownRight, Play } from "lucide-react";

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
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 text-center sm:px-6 sm:pb-24 sm:pt-28"
    >
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
        NightReel &bull; For Independent Music &amp; Cinema
      </p>

      <h1 className="mx-auto mt-5 max-w-4xl bg-gradient-to-b from-white via-[#f5f5f7] to-zinc-500 bg-clip-text text-4xl font-semibold tracking-[-0.04em] text-transparent sm:text-6xl lg:text-[72px] lg:leading-[1.02]">
        Press play on your next release.
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        Turn a rough two-sentence studio pitch into an artist-owned release
        page, press-ready story, social campaign, and 7-day drop schedule.
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={onOpenStudio}
          className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] px-6 py-3 text-sm font-semibold text-black shadow-[0_10px_40px_rgba(255,255,255,0.16)] transition duration-200 hover:bg-white active:scale-[0.98]"
        >
          <span>Enter Release Studio</span>
          <ArrowDownRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onLaunchSample}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.06] px-6 py-3 text-sm font-medium text-[#f5f5f7] backdrop-blur-xl transition duration-200 hover:border-white/30 hover:bg-white/[0.12]"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Preview Sample Release</span>
        </button>
      </div>
    </section>
  );
}
