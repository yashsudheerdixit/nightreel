"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Download,
  Film,
  Layout,
  Megaphone,
  Music2,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import type {
  ApiGenerateResponse,
  CreatorInput,
  StudioProjectState,
} from "@/types/release";
import { getSamplePresets, type SamplePreset } from "@/lib/presets";
import { buildStandaloneReleaseHtml } from "@/lib/exportHtml";
import { AmbientStage } from "@/components/AmbientStage";
import { StudioHeader } from "@/components/StudioHeader";
import { HeroOpening } from "@/components/HeroOpening";
import { SignalScrollStory } from "@/components/SignalScrollStory";
import { CreatorForm } from "@/components/CreatorForm";
import { ReleasePreview } from "@/components/ReleasePreview";
import { PromoKitPanel } from "@/components/PromoKitPanel";
import { ProductShowcase } from "@/components/ProductShowcase";

const STORAGE_KEY = "nightreel:latest-project:v1";
const LEGACY_STORAGE_KEY = "studiodrop:latest-project:v1";

const EMPTY_INPUT: CreatorInput = {
  releaseType: "music",
  title: "",
  pitch: "",
  vibe: "",
  releaseDate: "",
  mediaUrl: "",
};

type ActiveTab = "release-page" | "promo-kit";

function isValidStoredProject(raw: unknown): raw is StudioProjectState {
  if (typeof raw !== "object" || raw === null) return false;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.input !== "object" || obj.input === null) return false;
  if (typeof obj.kit !== "object" || obj.kit === null) return false;
  const kit = obj.kit as Record<string, unknown>;
  return (
    typeof kit.tagline === "string" &&
    typeof kit.pressBio === "string" &&
    Array.isArray(kit.socialPosts) &&
    Array.isArray(kit.launchChecklist)
  );
}

function slugifyFilename(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "nightreel";
}

export function StudioWorkbench() {
  const presets = useMemo(() => getSamplePresets(), []);

  const [input, setInput] = useState<CreatorInput>(EMPTY_INPUT);
  const [project, setProject] = useState<StudioProjectState | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>("release-page");
  const [tabPill, setTabPill] = useState({ width: 0, x: 0 });
  const tabRefs = useRef<Record<ActiveTab, HTMLButtonElement | null>>({
    "release-page": null,
    "promo-kit": null,
  });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const syncPill = () => {
      const el = tabRefs.current[activeTab];
      if (!el) return;
      setTabPill({ width: el.offsetWidth, x: el.offsetLeft });
    };
    syncPill();
    const raf = requestAnimationFrame(syncPill);
    window.addEventListener("resize", syncPill);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", syncPill);
    };
  }, [activeTab, project]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [dismissedNotice, setDismissedNotice] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);

  // Restore latest project from localStorage on mount
  useEffect(() => {
    try {
      const saved =
        window.localStorage.getItem(STORAGE_KEY) ||
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isValidStoredProject(parsed)) {
          setProject(parsed);
          setInput(parsed.input);
        }
      }
    } catch {
      // Ignore malformed localStorage entries safely
    } finally {
      setHasHydrated(true);
    }
  }, []);

  // Persist latest project changes to localStorage
  useEffect(() => {
    if (!hasHydrated) return;
    try {
      if (project) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota or private-browsing errors
    }
  }, [project, hasHydrated]);

  function scrollToStudio() {
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleInputChange(nextInput: CreatorInput) {
    setInput(nextInput);
    setProject((prev) => (prev ? { ...prev, input: nextInput } : prev));
  }

  async function handleGenerate(overrideInput?: CreatorInput) {
    const payloadInput = overrideInput ?? input;
    setErrorMessage(null);
    setDismissedNotice(false);
    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payloadInput),
      });

      const data = (await response.json()) as
        | ApiGenerateResponse
        | { error?: string };

      if (!response.ok || !("kit" in data)) {
        const msg =
          "error" in data && data.error
            ? data.error
            : "Failed to generate release kit.";
        setErrorMessage(msg);
        return;
      }

      const nextProject: StudioProjectState = {
        input: payloadInput,
        kit: data.kit,
        completedChecklistIds: [],
        source: data.source,
        notice: data.notice,
        updatedAt: new Date().toISOString(),
      };

      setProject(nextProject);
    } catch {
      setErrorMessage("Network error while generating your release kit.");
    } finally {
      setIsGenerating(false);
    }
  }

  function handleSelectPreset(preset: SamplePreset) {
    setInput(preset.input);
    void handleGenerate(preset.input);
  }

  function handleLaunchHeroSample() {
    const firstPreset = presets[0];
    if (firstPreset) {
      handleSelectPreset(firstPreset);
    }
    scrollToStudio();
  }

  function handleUpdateTagline(tagline: string) {
    setProject((prev) =>
      prev
        ? {
            ...prev,
            kit: { ...prev.kit, tagline },
            updatedAt: new Date().toISOString(),
          }
        : prev
    );
  }

  function handleUpdatePressBio(pressBio: string) {
    setProject((prev) =>
      prev
        ? {
            ...prev,
            kit: { ...prev.kit, pressBio },
            updatedAt: new Date().toISOString(),
          }
        : prev
    );
  }

  function handleToggleChecklist(id: string) {
    setProject((prev) => {
      if (!prev) return prev;
      const exists = prev.completedChecklistIds.includes(id);
      const nextIds = exists
        ? prev.completedChecklistIds.filter((item) => item !== id)
        : [...prev.completedChecklistIds, id];
      return {
        ...prev,
        completedChecklistIds: nextIds,
        updatedAt: new Date().toISOString(),
      };
    });
  }

  function handleDownloadHtml() {
    if (!project) return;
    const html = buildStandaloneReleaseHtml(project.input, project.kit);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slugifyFilename(project.input.title)}-release-page.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function handleReset() {
    setProject(null);
    setInput(EMPTY_INPUT);
    setErrorMessage(null);
    setDismissedNotice(false);
    setActiveTab("release-page");
  }

  const savedAccent = project?.kit.accentColor;
  const isLegacyAmber =
    typeof savedAccent === "string" &&
    ["#f59e0b", "#d97706", "#b45309"].includes(savedAccent.toLowerCase());
  const ambientAccent =
    !savedAccent || isLegacyAmber
      ? input.releaseType === "film"
        ? "#38BDF8"
        : "#818CF8"
      : savedAccent;

  return (
    <div className="relative min-h-screen bg-black">
      {/* Music-themed Three.js Vinyl & Soundwave Backdrop */}
      <AmbientStage accentColor={ambientAccent} />

      <div className="relative z-10">
        <StudioHeader />

        {/* Opening Keynote Hero */}
        <HeroOpening
          onOpenStudio={scrollToStudio}
          onLaunchSample={handleLaunchHeroSample}
        />

        {/* Apple-style Scroll Hardware Teardown: Amplifier -> Transistor -> Mastered */}
        <SignalScrollStory accentColor={ambientAccent} />

        <main className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Interactive Release Studio */}
          <section
            id="studio"
            aria-label="Interactive Release Studio"
            className="scroll-mt-24 pt-12 sm:pt-16"
          >
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
                Release Studio
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl">
                Compose your premiere page &amp; promo kit.
              </h2>
            </div>

            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[390px_minmax(0,1fr)]">
              {/* Left Panel: Decluttered Session Brief */}
              <div className="lg:sticky lg:top-20">
                <CreatorForm
                  input={input}
                  presets={presets}
                  isGenerating={isGenerating}
                  errorMessage={errorMessage}
                  onChange={handleInputChange}
                  onSubmit={handleGenerate}
                  onSelectPreset={handleSelectPreset}
                />
              </div>

              {/* Right Panel: Live Release Page Preview + Promo Kit */}
              <div className="space-y-4">
                {project?.notice && !dismissedNotice && (
                  <div
                    role="status"
                    className="flex items-start justify-between gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/[0.08] px-4 py-3 text-xs text-amber-100 backdrop-blur-xl"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <p className="leading-relaxed">{project.notice}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDismissedNotice(true)}
                      aria-label="Dismiss notice"
                      className="rounded-full p-1 text-amber-200/70 transition hover:bg-amber-400/20 hover:text-amber-100"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                {/* Contextual Output Bar (only shown once a release is generated) */}
                {project && (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Output Views"
                      className="relative inline-flex rounded-full border border-white/[0.1] bg-white/[0.04] p-1 backdrop-blur-xl shadow-lg shadow-black/25"
                    >
                      {tabPill.width > 0 && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#f5f5f7] shadow-[0_2px_12px_rgba(245,245,247,0.28)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            width: `${tabPill.width}px`,
                            transform: `translateX(${tabPill.x}px)`,
                          }}
                        />
                      )}
                      <button
                        ref={(el) => {
                          tabRefs.current["release-page"] = el;
                        }}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "release-page"}
                        onClick={() => setActiveTab("release-page")}
                        className={`relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 active:scale-95 ${
                          activeTab === "release-page"
                            ? tabPill.width > 0
                              ? "text-black"
                              : "bg-[#f5f5f7] text-black"
                            : "text-zinc-400 hover:text-zinc-100"
                        }`}
                      >
                        <Layout className="h-3.5 w-3.5" />
                        <span>Release Page</span>
                      </button>
                      <button
                        ref={(el) => {
                          tabRefs.current["promo-kit"] = el;
                        }}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "promo-kit"}
                        onClick={() => setActiveTab("promo-kit")}
                        className={`relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 active:scale-95 ${
                          activeTab === "promo-kit"
                            ? tabPill.width > 0
                              ? "text-black"
                              : "bg-[#f5f5f7] text-black"
                            : "text-zinc-400 hover:text-zinc-100"
                        }`}
                      >
                        <Megaphone className="h-3.5 w-3.5" />
                        <span>Promo Kit</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Clear</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadHtml}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/[0.15]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Export .HTML</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Active Tab Content or v0-Style Live Draft Preview */}
                {!project ? (
                  <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0a0d18] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]">
                    {/* Browser Chrome Bar */}
                    <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                      </div>
                      <span className="rounded-md border border-white/[0.08] bg-black/40 px-3 py-0.5 font-mono text-[10px] text-zinc-400">
                        {slugifyFilename(input.title || "your-release")}.html
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-indigo-300">
                        Live Draft
                      </span>
                    </div>

                    {/* Instant Live Mirror of Whatever You Type */}
                    <div className="flex min-h-[410px] flex-col justify-between bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(99,102,241,0.16),transparent_65%),#090b14] p-7 sm:p-10">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-indigo-200">
                          {input.releaseType === "music" ? "Music Premiere" : "Film Premiere"}
                        </span>

                        <h3 className="font-display-serif mt-5 text-4xl leading-[0.95] text-[#f5f5f7] sm:text-6xl">
                          {input.title.trim() || (
                            <span className="text-zinc-500">Your Title Here</span>
                          )}
                        </h3>

                        <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
                          {input.pitch.trim() ||
                            "Start typing on the left and watch your release page update live right here—or tap a quick starter below."}
                        </p>
                      </div>

                      <div className="mt-8 border-t border-white/[0.08] pt-5">
                        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                          Or load a finished sample in one click:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {presets.map((preset) => {
                            const Icon =
                              preset.input.releaseType === "music" ? Music2 : Film;
                            return (
                              <button
                                key={preset.id}
                                type="button"
                                disabled={isGenerating}
                                onClick={() => handleSelectPreset(preset)}
                                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-zinc-100 transition hover:border-indigo-300/45 hover:bg-indigo-500/15"
                              >
                                <Icon className="h-3.5 w-3.5 text-indigo-300" />
                                <span>Load {preset.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === "release-page" ? (
                  <ReleasePreview
                    input={project.input}
                    kit={project.kit}
                    onUpdateTagline={handleUpdateTagline}
                    onUpdatePressBio={handleUpdatePressBio}
                  />
                ) : (
                  <PromoKitPanel
                    kit={project.kit}
                    completedChecklistIds={project.completedChecklistIds}
                    onToggleChecklist={handleToggleChecklist}
                  />
                )}
              </div>
            </div>
          </section>

          {/* Music Industry Capabilities, Workflow & Copyright Footer */}
          <ProductShowcase />
        </main>
      </div>
    </div>
  );
}
