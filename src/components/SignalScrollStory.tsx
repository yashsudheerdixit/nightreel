"use client";

import { useEffect, useRef } from "react";
import { Check, Disc3, Sliders, Sparkles } from "lucide-react";

interface SignalScrollStoryProps {
  accentColor?: string;
}

const STAGES = [
  {
    num: "01",
    label: "Raw Note",
    title: "Drop a two-sentence brief.",
    body: "Start with the song, EP, or short film mood. NightReel locks onto your genre, sonic tone, and release window.",
    icon: Disc3,
  },
  {
    num: "02",
    label: "Signal Engine",
    title: "Shaped into a press-ready kit.",
    body: "As you scroll, your raw brief splits cleanly into headlines, curator bios, social hooks, and a 7-day rollout arc.",
    icon: Sliders,
  },
  {
    num: "03",
    label: "Mastered Drop",
    title: "Export owned HTML5. Ship free.",
    body: "Everything locks into a single standalone premiere page you host anywhere—with zero platform fees or lock-in.",
    icon: Sparkles,
  },
];

/**
 * Industry-grade Apple/Linear scroll storytelling section.
 * Drives GPU-composited transforms & opacities directly via CSS variables
 * inside requestAnimationFrame (ZERO React re-renders during scroll).
 * Compact 180vh pacing gives smooth forward momentum without feeling blocked.
 */
export function SignalScrollStory({}: SignalScrollStoryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const layer1Ref = useRef<HTMLDivElement | null>(null);
  const layer2Ref = useRef<HTMLDivElement | null>(null);
  const layer3Ref = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([null, null, null]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    function paint() {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      const p = prefersReduced ? 1 : Math.max(0, Math.min(1, -rect.top / total));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      // Clean non-overlapping crossfades — ZERO ghosting of another card behind!
      const w1 = p <= 0.24 ? 1 : Math.max(0, 1 - (p - 0.24) / 0.1);
      const w2 =
        p < 0.28
          ? 0
          : p < 0.36
            ? (p - 0.28) / 0.08
            : p <= 0.62
              ? 1
              : Math.max(0, 1 - (p - 0.62) / 0.1);
      const w3 = p < 0.66 ? 0 : Math.min(1, (p - 0.66) / 0.1);

      const applyLayer = (
        el: HTMLDivElement | null,
        weight: number,
        offsetY: number,
        isTop: boolean
      ) => {
        if (!el) return;
        el.style.opacity = weight.toFixed(3);
        el.style.visibility = weight <= 0.01 ? "hidden" : "visible";
        el.style.zIndex = isTop ? "3" : "1";
        el.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0) scale(${(0.97 + weight * 0.03).toFixed(3)})`;
      };

      const activeIdx = p < 0.32 ? 0 : p < 0.66 ? 1 : 2;
      applyLayer(layer1Ref.current, w1, (1 - w1) * -18, activeIdx === 0);
      applyLayer(
        layer2Ref.current,
        w2,
        p < 0.45 ? (1 - w2) * 18 : (1 - w2) * -18,
        activeIdx === 1
      );
      applyLayer(layer3Ref.current, w3, (1 - w3) * 18, activeIdx === 2);

      stepRefs.current.forEach((btn, i) => {
        if (!btn) return;
        btn.dataset.active = i === activeIdx ? "true" : "false";
      });
    }

    function onScroll() {
      if (!rafId) rafId = window.requestAnimationFrame(paint);
    }

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function jumpToStage(index: number) {
    const el = sectionRef.current;
    if (!el) return;
    const total = Math.max(el.offsetHeight - window.innerHeight, 0);
    const targetTop = el.offsetTop + total * (index === 0 ? 0.05 : index === 1 ? 0.48 : 0.96);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  }

  return (
    <section
      id="signal-architecture"
      ref={sectionRef}
      aria-label="Signal Architecture Scroll Story"
      className="relative border-b border-white/[0.08]"
      style={{ height: "185vh" }}
    >
      <div className="sticky top-16 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-center px-5 py-10 sm:px-8">
        {/* Continuous Momentum Hairline */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
            Signal Architecture
          </p>
          <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-gradient-to-r from-indigo-400 via-sky-300 to-zinc-100 will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
            Scroll
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Interactive Scroll-Synced Chapters */}
          <div className="space-y-3 lg:col-span-5">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <button
                  key={stage.num}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  data-active={idx === 0 ? "true" : "false"}
                  onClick={() => jumpToStage(idx)}
                  className="group block w-full rounded-xl border border-white/[0.06] bg-white/[0.015] p-5 text-left opacity-50 transition-all duration-300 hover:opacity-85 data-[active=true]:border-indigo-400/40 data-[active=true]:bg-indigo-500/[0.07] data-[active=true]:opacity-100"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-indigo-300">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                      {stage.num} / {stage.label}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#f5f5f7]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {stage.body}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: GPU-Composited 3-Layer Hardware-to-Premiere Stage */}
          <div className="relative h-[360px] w-full overflow-hidden rounded-2xl bg-[#090b13] sm:h-[400px] lg:col-span-7">
            {/* Layer 1: Raw Studio Brief */}
            <div
              ref={layer1Ref}
              className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0d101d] p-7 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)] will-change-transform"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                <span>Input Brief • Draft 01</span>
                <span className="text-indigo-300">Analog Tape Mode</span>
              </div>

              <div>
                <p className="font-display-serif text-3xl leading-tight text-zinc-100 sm:text-4xl">
                  &ldquo;Midnight synth-pop EP recorded in a rainy bedroom studio.&rdquo;
                </p>
                <div className="mt-6 flex items-end gap-1.5">
                  {[22, 38, 16, 48, 30, 56, 26, 42, 60, 28, 44, 20, 36, 52, 24, 34].map((h, i) => (
                    <span
                      key={i}
                      className="w-2 rounded-full bg-gradient-to-t from-indigo-500/40 to-sky-300/80"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                <span>2 Sentences In</span>
                <span>Awaiting Signal →</span>
              </div>
            </div>

            {/* Layer 2: Signal Engine Processing */}
            <div
              ref={layer2Ref}
              className="invisible absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-indigo-400/35 bg-[#10142a] p-7 opacity-0 shadow-[0_30px_90px_-24px_rgba(99,102,241,0.35)] will-change-transform"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-indigo-200">
                <span>Signal Engine • Active</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                  3 Channels Locked
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Headline & Hook", val: "GLASS ORBIT — Late-Night Analog Pop", pct: "w-[92%]" },
                  { label: "Press Bio", val: "Curator-ready 120-word artist narrative", pct: "w-[86%]" },
                  { label: "7-Day Rollout", val: "Teaser, pre-save, drop day, post-release", pct: "w-[96%]" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl border border-white/10 bg-black/30 p-3.5"
                  >
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                      <span className="text-indigo-200">{row.label}</span>
                      <span className="text-zinc-400">Ready</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-zinc-100">{row.val}</p>
                    <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                      <div className={`h-full rounded-full bg-gradient-to-r from-indigo-400 to-sky-300 ${row.pct}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                Consistent Voice · Platform-Native Copy
              </div>
            </div>

            {/* Layer 3: Mastered Release Output */}
            <div
              ref={layer3Ref}
              className="invisible absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-sky-300/35 bg-[#0e1528] p-7 opacity-0 shadow-[0_30px_90px_-20px_rgba(56,189,248,0.28)] will-change-transform"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-sky-200">
                <span>Output • Standalone HTML5</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-sky-300/30 bg-sky-400/10 px-2.5 py-0.5 text-[9px]">
                  <Check className="h-3 w-3" /> Ready to Host
                </span>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-indigo-300">
                  Premiere Page + Promo Kit
                </p>
                <p className="font-display-serif mt-2 text-5xl leading-[0.92] text-[#f5f5f7]">
                  Glass <span className="bg-gradient-to-r from-indigo-200 to-sky-200 bg-clip-text italic text-transparent">Orbit</span>
                </p>
                <div className="mt-5 grid grid-cols-3 gap-2.5 font-mono text-[10px]">
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                    <span className="text-zinc-500">FILE</span>
                    <p className="mt-0.5 text-zinc-100">Single .html</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                    <span className="text-zinc-500">KIT</span>
                    <p className="mt-0.5 text-zinc-100">7-Day Plan</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                    <span className="text-zinc-500">FEES</span>
                    <p className="mt-0.5 text-sky-200">0% Forever</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
                <span>Artist-Owned</span>
                <span className="text-indigo-200">Scroll down to Studio ↓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
