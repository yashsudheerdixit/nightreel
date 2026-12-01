"use client";

import { ArrowDownRight, Play, Sparkles } from "lucide-react";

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
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pb-24 sm:pt-24"
    >
      <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-xl">
        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
        <span>NightReel 2.0 &bull; AI Release Studio</span>
      </div>

      <h1 className="mx-auto mt-7 max-w-4xl bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-4xl font-semibold tracking-[-0.04em] text-transparent sm:text-6xl lg:text-[68px] lg:leading-[1.03]">
        Every great release deserves a premiere.
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        Transform a two-sentence pitch into a cinema-grade countdown landing
        page, platform-native promo kit, and 7-day launch rollout — crafted in
        seconds for independent filmmakers and musicians.
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={onOpenStudio}
          className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] px-6 py-3 text-sm font-semibold text-black shadow-[0_10px_40px_rgba(255,255,255,0.16)] transition duration-200 hover:bg-white active:scale-[0.98]"
        >
          <span>Open Release Studio</span>
          <ArrowDownRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onLaunchSample}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.06] px-6 py-3 text-sm font-medium text-[#f5f5f7] backdrop-blur-xl transition duration-200 hover:border-white/30 hover:bg-white/[0.12]"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Try 1-Click Premiere Demo</span>
        </button>
      </div>

      {/* Subtle MNC-grade capability strip */}
      <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: "Live Countdown Page", value: "Inline Editable" },
          { label: "AI Reliability", value: "Gemini + Groq Fallback" },
          { label: "Zero Lock-In", value: "Standalone .HTML Export" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 backdrop-blur-md"
          >
            <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-zinc-500">
              {stat.label}
            </div>
            <div className="mt-1 text-sm font-medium text-zinc-100">
              {stat.value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
