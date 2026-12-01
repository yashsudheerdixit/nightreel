"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Film,
  Layout,
  Megaphone,
  Music2,
  Sliders,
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
  const [isGenerating, setIsGenerating] = useState(false);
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
    const firstPreset = presets[1] ?? presets[0];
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

  const ambientAccent =
    project?.kit.accentColor ??
    (input.releaseType === "film" ? "#38BDF8" : "#F59E0B");

  return (
    <div className="relative min-h-screen bg-black">
      {/* Intel Iris Xe-optimized Three.js 3D Orbital Reel & Depth Backdrop */}
      <AmbientStage accentColor={ambientAccent} />

      <div className="relative z-10">
        <StudioHeader
          hasKit={Boolean(project)}
          onDownloadHtml={handleDownloadHtml}
          onReset={handleReset}
        />

        {/* Opening Keynote Hero */}
        <HeroOpening
          onOpenStudio={scrollToStudio}
          onLaunchSample={handleLaunchHeroSample}
        />

        <main className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Interactive Studio Workbench */}
          <section
            id="studio"
            aria-label="Interactive Release Studio"
            className="scroll-mt-24 border-t border-white/[0.08] pt-14"
          >
            <div className="mb-8 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-zinc-400">
                <Sliders className="h-3.5 w-3.5" />
                <span>01 &mdash; The Studio</span>
              </div>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-3xl">
                Build your release page &amp; promo kit live.
              </h2>
            </div>

            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[410px_minmax(0,1fr)]">
              {/* Left Panel: Creator Input Form */}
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
                {/* Fallback Notice Banner */}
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

                {/* Apple-style Segmented Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="Output Views"
                    className="inline-flex rounded-full border border-white/[0.08] bg-white/[0.04] p-1 backdrop-blur-xl"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "release-page"}
                      onClick={() => setActiveTab("release-page")}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition duration-200 ${
                        activeTab === "release-page"
                          ? "bg-[#f5f5f7] text-black shadow-sm"
                          : "text-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      <Layout className="h-3.5 w-3.5" />
                      <span>Release Page</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "promo-kit"}
                      onClick={() => setActiveTab("promo-kit")}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition duration-200 ${
                        activeTab === "promo-kit"
                          ? "bg-[#f5f5f7] text-black shadow-sm"
                          : "text-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      <Megaphone className="h-3.5 w-3.5" />
                      <span>Promo Kit</span>
                    </button>
                  </div>

                  {project && (
                    <span className="text-[11px] font-medium text-zinc-500">
                      Saved locally &bull;{" "}
                      {project.source === "gemini"
                        ? "Gemini AI"
                        : project.source === "groq"
                          ? "Groq Fallback AI"
                          : "Demo Mode"}
                    </span>
                  )}
                </div>

                {/* Active Tab Content or Empty State */}
                {!project ? (
                  <div className="apple-glass flex min-h-[480px] flex-col items-center justify-center rounded-[26px] border border-white/[0.08] p-8 text-center">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#f5f5f7]">
                      NightReel Stage Ready
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                      Enter your release brief on the left or try a 1-click
                      preset below to craft a cinema-grade countdown page,
                      social kit, and 7-day rollout plan.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      {presets.map((preset) => {
                        const Icon =
                          preset.input.releaseType === "music" ? Music2 : Film;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            disabled={isGenerating}
                            onClick={() => handleSelectPreset(preset)}
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-zinc-100 transition duration-200 hover:border-white/30 hover:bg-white/[0.12]"
                          >
                            <Icon className="h-3.5 w-3.5 text-zinc-300" />
                            <span>Try {preset.label}</span>
                          </button>
                        );
                      })}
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

          {/* About & How It Works Sections */}
          <ProductShowcase />
        </main>
      </div>
    </div>
  );
}
