"use client";

import { useState } from "react";
import { Disc3, Sliders, Sparkles } from "lucide-react";

interface SignalScrollStoryProps {
  accentColor?: string;
}

const STAGES = [
  {
    step: "01",
    label: "Raw Input",
    title: "Start from a rough studio note.",
    body: "Drop in a two-sentence pitch for a single, EP, album, or short film. NightReel preserves your mood, genre, and visual tone.",
    icon: Disc3,
    metrics: ["2-Sentence Brief", "Auto Mood Mapping", "Music & Film"],
  },
  {
    step: "02",
    label: "Signal Engine",
    title: "Shaped into a complete campaign.",
    body: "Your note expands into an artist-owned headline, curator-ready press bio, social copy, and a structured launch arc.",
    icon: Sliders,
    metrics: ["Press Bio", "Social Hooks", "Curator Pitch"],
  },
  {
    step: "03",
    label: "Mastered Drop",
    title: "Shipped as clean, owned HTML.",
    body: "Preview live, toggle between your release page and promo kit, then export a standalone HTML5 file with zero platform fees.",
    icon: Sparkles,
    metrics: ["HTML5 Export", "7-Day Calendar", "0% Fees"],
  },
];

/**
 * Seamless, zero-scroll-hijack 3-stage editorial process strip.
 * Replaces the heavy sticky scroll track so scrolling flows smoothly straight into the Studio.
 */
export function SignalScrollStory({}: SignalScrollStoryProps) {
  const [active, setActive] = useState(0);

  return (
    <section
      id="signal-architecture"
      aria-label="Signal Architecture"
      className="mx-auto max-w-7xl border-b border-white/[0.08] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-300/90">
            Signal Architecture
          </p>
          <h2 className="font-display-serif mt-2 text-3xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-5xl">
            From raw note to <span className="italic text-indigo-200">premiere.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
          Three clear stages with zero friction—scroll straight through or tap any stage to inspect it.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = active === idx;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActive(idx)}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 ${
                isActive
                  ? "border-indigo-400/45 bg-gradient-to-b from-indigo-500/[0.12] via-[#0d101c]/90 to-[#090a10] shadow-[0_20px_50px_-24px_rgba(99,102,241,0.45)]"
                  : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.18] hover:bg-white/[0.04]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-zinc-500">
                    {stage.step} / {stage.label.toUpperCase()}
                  </span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? "border-indigo-400/40 bg-indigo-500/15 text-indigo-200"
                        : "border-white/10 bg-white/[0.04] text-zinc-400 group-hover:text-zinc-200"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#f5f5f7]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {stage.body}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                {stage.metrics.map((m) => (
                  <span
                    key={m}
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? "bg-indigo-400/15 text-indigo-200"
                        : "bg-white/[0.05] text-zinc-400"
                    }`}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
