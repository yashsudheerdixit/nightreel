"use client";

import { Film, Loader2, Music2, Sparkles } from "lucide-react";
import type { CreatorInput, ReleaseType } from "@/types/release";
import type { SamplePreset } from "@/lib/presets";

interface CreatorFormProps {
  input: CreatorInput;
  presets: SamplePreset[];
  isGenerating: boolean;
  errorMessage: string | null;
  onChange: (next: CreatorInput) => void;
  onSubmit: (inputToUse?: CreatorInput) => void;
  onSelectPreset: (preset: SamplePreset) => void;
}

export function CreatorForm({
  input,
  presets,
  isGenerating,
  errorMessage,
  onChange,
  onSubmit,
  onSelectPreset,
}: CreatorFormProps) {
  function updateField<K extends keyof CreatorInput>(
    key: K,
    value: CreatorInput[K]
  ) {
    onChange({ ...input, [key]: value });
  }

  function handleFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  const releaseOptions: Array<{
    value: ReleaseType;
    label: string;
    icon: typeof Music2;
  }> = [
    { value: "music", label: "Music Release", icon: Music2 },
    { value: "film", label: "Film / Short Release", icon: Film },
  ];

  return (
    <section
      aria-label="Creator Input Form"
      className="apple-glass rounded-[24px] border border-white/[0.09] p-5 sm:p-6"
    >
      <div className="mb-5">
        <h2 className="text-[19px] font-semibold tracking-[-0.025em] text-[#f5f5f7]">
          Creator Brief
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
          Describe your release or launch a 1-click preset below.
        </p>
      </div>

      {/* 1-Click Sample Presets */}
      <div className="mb-5 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3">
        <div className="mb-2 flex items-center justify-between px-0.5">
          <span className="text-[11px] font-medium tracking-wide text-zinc-400">
            Try Sample (1-Click Generate)
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {presets.map((preset) => {
            const Icon = preset.input.releaseType === "music" ? Music2 : Film;
            return (
              <button
                key={preset.id}
                type="button"
                disabled={isGenerating}
                onClick={() => onSelectPreset(preset)}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.05] px-3 py-2 text-xs font-medium text-zinc-100 transition duration-200 hover:border-white/20 hover:bg-white/[0.1] disabled:opacity-50"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 text-zinc-300" />
                <span>{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-4">
        {/* Apple-style Pill Segmented Toggle */}
        <div>
          <span className="mb-1.5 block text-xs font-medium text-zinc-300">
            Release Format
          </span>
          <div
            role="group"
            aria-label="Release Format"
            className="grid grid-cols-2 gap-1 rounded-full border border-white/[0.08] bg-white/[0.04] p-1"
          >
            {releaseOptions.map(({ value, label, icon: Icon }) => {
              const active = input.releaseType === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateField("releaseType", value)}
                  className={`flex items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-medium transition duration-200 sm:px-3 ${
                    active
                      ? "bg-[#f5f5f7] text-black shadow-sm"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Title */}
        <div>
          <label
            htmlFor="project-title"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Project Title <span className="text-zinc-500">*</span>
          </label>
          <input
            id="project-title"
            type="text"
            required
            maxLength={100}
            value={input.title}
            onChange={(e) => updateField("title", e.target.value)}
            placeholder={
              input.releaseType === "music"
                ? "e.g., 2:14 AM at Shibuya Crossing"
                : "e.g., GLASS ORBIT"
            }
            className="apple-input w-full rounded-xl px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder-zinc-500 outline-none transition duration-200"
          />
        </div>

        {/* 2-Sentence Pitch */}
        <div>
          <label
            htmlFor="project-pitch"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            2-Sentence Rough Pitch <span className="text-zinc-500">*</span>
          </label>
          <textarea
            id="project-pitch"
            required
            rows={4}
            maxLength={600}
            value={input.pitch}
            onChange={(e) => updateField("pitch", e.target.value)}
            placeholder={
              input.releaseType === "music"
                ? "What inspired the track, how was it recorded, and what mood does it capture?"
                : "Who is the protagonist, what is the central hook, and what is the visual/sonic tone?"
            }
            className="apple-input w-full resize-y rounded-xl px-3.5 py-2.5 text-sm leading-relaxed text-[#f5f5f7] placeholder-zinc-500 outline-none transition duration-200"
          />
        </div>

        {/* Vibe & Release Date */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="project-vibe"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Vibe / Genre
            </label>
            <input
              id="project-vibe"
              type="text"
              maxLength={80}
              value={input.vibe}
              onChange={(e) => updateField("vibe", e.target.value)}
              placeholder={
                input.releaseType === "music"
                  ? "Indie Lo-Fi / Dream Pop"
                  : "Atmospheric Sci-Fi / Noir"
              }
              className="apple-input w-full rounded-xl px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder-zinc-500 outline-none transition duration-200"
            />
          </div>

          <div>
            <label
              htmlFor="release-date"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Release Date
            </label>
            <input
              id="release-date"
              type="date"
              value={input.releaseDate}
              onChange={(e) => updateField("releaseDate", e.target.value)}
              className="apple-input w-full rounded-xl px-3.5 py-2.5 text-sm text-[#f5f5f7] outline-none transition duration-200"
            />
          </div>
        </div>

        {/* Streaming / Trailer URL */}
        <div>
          <label
            htmlFor="media-url"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Streaming / Trailer URL
          </label>
          <input
            id="media-url"
            type="url"
            value={input.mediaUrl}
            onChange={(e) => updateField("mediaUrl", e.target.value)}
            placeholder="https://open.spotify.com/... or https://vimeo.com/..."
            className="apple-input w-full rounded-xl px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder-zinc-500 outline-none transition duration-200"
          />
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200"
          >
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={isGenerating}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-3 text-sm font-semibold text-black shadow-[0_8px_30px_rgba(255,255,255,0.12)] transition duration-200 hover:bg-white active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Crafting Release Kit...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Generate Release Page &amp; Promo Kit</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
}
