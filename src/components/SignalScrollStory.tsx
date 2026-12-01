"use client";

import { useEffect, useRef, useState } from "react";

interface SignalScrollStoryProps {
  accentColor: string;
}

/**
 * Apple-style scroll teardown:
 * Scrolls smoothly from an external Studio Amplifier Chassis ->
 * lifts the casing to expose the glowing Transistor Circuit Core ->
 * locks into the Completed Master Release Signal.
 * Uses GPU-composited transform/opacity only (60fps on Intel Iris Xe).
 */
export function SignalScrollStory({ accentColor }: SignalScrollStoryProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    function updateScrollProgress() {
      rafId = 0;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight, 1);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    }

    function handleScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollProgress);
      }
    }

    updateScrollProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Derive 3 smooth cinematic stages from normalized scroll progress (0..1)
  const stageIndex = progress < 0.35 ? 0 : progress < 0.72 ? 1 : 2;

  // Amplifier faceplate separates upward and fades out as you enter the Transistor layer
  const ampLift = Math.min(1, Math.max(0, (progress - 0.18) / 0.34));
  const ampOpacity =
    progress < 0.72 ? 1 - ampLift * 0.92 : Math.min(1, (progress - 0.72) / 0.2);
  const ampTranslateY = progress < 0.72 ? -ampLift * 46 : (1 - ampOpacity) * -24;

  // Transistor core peaks in clarity between 0.30 and 0.75
  const transistorFadeIn = Math.min(1, Math.max(0, (progress - 0.16) / 0.25));
  const transistorFadeOut =
    progress > 0.72 ? Math.max(0.25, 1 - (progress - 0.72) / 0.25) : 1;
  const transistorOpacity = transistorFadeIn * transistorFadeOut;
  const transistorScale = 0.94 + transistorFadeIn * 0.06;

  // Mastered Release lock-in peaks from 0.68 -> 1.0
  const masterGlow = Math.min(1, Math.max(0, (progress - 0.66) / 0.28));

  const stages = [
    {
      label: "Amplifier Stage",
      title: "Begin with the raw analog feel.",
      body: "Whether it is a four-track cassette single or an atmospheric film score, NightReel captures the warmth, mood, and sonic character of your session.",
    },
    {
      label: "Transistor Core",
      title: "Precision down to the transistor.",
      body: "Scroll deeper and every component locks into focus—translating rough studio notes into press-ready headlines, curator bios, and platform-native hooks.",
    },
    {
      label: "Mastered Drop",
      title: "Completed. Unified. Ready for fans.",
      body: "When the hardware seals back together, your release page, live countdown, social rollout, and 7-day launch calendar are ready to ship.",
    },
  ];

  const activeStage = stages[stageIndex];

  return (
    <section
      id="signal-architecture"
      ref={trackRef}
      aria-label="Inside the Signal Scroll Experience"
      className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:min-h-[210vh]"
    >
      <div className="lg:sticky lg:top-24">
        <div className="apple-glass overflow-hidden rounded-[28px] border border-white/[0.09] p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
            {/* Left Editorial Narrative */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                {stages.map((stage, idx) => {
                  const active = idx === stageIndex;
                  return (
                    <span
                      key={stage.label}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition duration-300 ${
                        active
                          ? "bg-[#f5f5f7] text-black"
                          : "border border-white/10 bg-white/[0.04] text-zinc-400"
                      }`}
                    >
                      {stage.label}
                    </span>
                  );
                })}
              </div>

              <div className="min-h-[156px] space-y-3">
                <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl">
                  {activeStage.title}
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {activeStage.body}
                </p>
              </div>

              {/* Scroll progress meter */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Scroll Signal Path</span>
                  <span className="tabular-nums">
                    {Math.round(progress * 100)}%
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-150"
                    style={{
                      width: `${Math.max(8, Math.round(progress * 100))}%`,
                      backgroundColor: accentColor,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right Hardware Teardown Stage: Amplifier -> Transistor -> Mastered */}
            <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#060608] p-5 sm:min-h-[360px]">
              {/* Layer 2 (Underneath): Transistor Circuit Architecture */}
              <div
                className="absolute inset-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0a0b10] p-5 transition-transform duration-200"
                style={{
                  opacity: transistorOpacity,
                  transform: `scale(${transistorScale})`,
                }}
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400">
                  <span>Discrete Transistor Array</span>
                  <span style={{ color: accentColor }}>Class-A Bias</span>
                </div>

                {/* Precision SVG Transistor & Signal Path */}
                <svg
                  viewBox="0 0 420 170"
                  className="my-2 h-36 w-full"
                  role="img"
                  aria-label="Transistor circuit schematic"
                >
                  {/* Copper/Gold PCB Traces */}
                  <path
                    d="M20 85 H115 L145 45 H240 L275 85 H400"
                    fill="none"
                    stroke={accentColor}
                    strokeOpacity="0.65"
                    strokeWidth="2"
                  />
                  <path
                    d="M20 120 H130 L165 135 H255 L290 120 H400"
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                  />
                  {/* Transistor Nodes */}
                  {[
                    { cx: 145, cy: 45, label: "Q1" },
                    { cx: 210, cy: 85, label: "Q2" },
                    { cx: 275, cy: 85, label: "Q3" },
                  ].map((node) => (
                    <g key={node.label}>
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r="18"
                        fill="#111218"
                        stroke={accentColor}
                        strokeWidth="1.5"
                      />
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r="5"
                        fill={accentColor}
                      />
                      <text
                        x={node.cx}
                        y={node.cy + 31}
                        textAnchor="middle"
                        fill="#a1a1aa"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}
                  {/* Capacitors */}
                  <rect
                    x="72"
                    y="70"
                    width="16"
                    height="30"
                    rx="4"
                    fill="#18181f"
                    stroke="#ffffff"
                    strokeOpacity="0.35"
                  />
                  <rect
                    x="332"
                    y="70"
                    width="16"
                    height="30"
                    rx="4"
                    fill="#18181f"
                    stroke="#ffffff"
                    strokeOpacity="0.35"
                  />
                </svg>

                <div className="flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[11px] text-zinc-400">
                  <span>THD: 0.004%</span>
                  <span>Signal Locked</span>
                </div>
              </div>

              {/* Layer 1 & 3 (Outer Chassis): Anodized Amplifier Faceplate */}
              <div
                className="relative z-10 w-full rounded-2xl border border-white/[0.14] bg-gradient-to-b from-[#1e1f26] via-[#121318] to-[#0b0b0e] p-5 shadow-2xl transition-transform duration-150"
                style={{
                  opacity: ampOpacity,
                  transform: `translateY(${ampTranslateY}px)`,
                }}
              >
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-zinc-300">
                    NR-AMP 01 &bull; STUDIO PREAMP
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full shadow-lg"
                    style={{
                      backgroundColor: accentColor,
                      boxShadow: `0 0 12px ${accentColor}`,
                    }}
                  />
                </div>

                {/* Rotary Knobs & VU Meter */}
                <div className="my-5 grid grid-cols-3 items-center gap-4">
                  {/* Left Gain Knob */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-gradient-to-b from-zinc-700 to-zinc-900 shadow-inner">
                      <span
                        className="h-5 w-0.5 origin-bottom -translate-y-2 rounded-full bg-white"
                        style={{
                          transform: `rotate(${-45 + progress * 120}deg) translateY(-10px)`,
                        }}
                      />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Input Gain
                    </span>
                  </div>

                  {/* Center Analog VU Display */}
                  <div className="rounded-xl border border-white/10 bg-black/70 p-3 text-center">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      {masterGlow > 0.4 ? "MASTERED" : "SIGNAL"}
                    </div>
                    <div className="mt-2 flex items-end justify-center gap-1 h-10">
                      {[0.45, 0.72, 0.9, 0.65, 0.85, 0.52, 0.78].map(
                        (height, idx) => (
                          <span
                            key={idx}
                            className="w-1.5 rounded-full transition-all duration-300"
                            style={{
                              height: `${Math.round(
                                (0.4 + 0.6 * Math.sin(progress * 6 + idx)) *
                                  height *
                                  100
                              )}%`,
                              backgroundColor:
                                idx > 4 ? accentColor : "#f5f5f7",
                            }}
                          />
                        )
                      )}
                    </div>
                  </div>

                  {/* Right Tone Knob */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-gradient-to-b from-zinc-700 to-zinc-900 shadow-inner">
                      <span
                        className="h-5 w-0.5 origin-bottom rounded-full"
                        style={{
                          backgroundColor: accentColor,
                          transform: `rotate(${-30 + progress * 95}deg) translateY(-10px)`,
                        }}
                      />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                      Presence
                    </span>
                  </div>
                </div>

                {/* Mastered Output Badge when Scroll Completes */}
                <div
                  className="flex items-center justify-between rounded-xl border px-3.5 py-2 text-xs transition duration-300"
                  style={{
                    borderColor:
                      masterGlow > 0.3
                        ? `${accentColor}66`
                        : "rgba(255,255,255,0.08)",
                    backgroundColor:
                      masterGlow > 0.3
                        ? `${accentColor}1a`
                        : "rgba(255,255,255,0.03)",
                  }}
                >
                  <span className="font-medium text-zinc-200">
                    {masterGlow > 0.45
                      ? "Master Signal Ready — Release Page & Promo Kit Synced"
                      : "Scroll to inspect transistor stage"}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400">
                    24-bit / 96kHz
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
