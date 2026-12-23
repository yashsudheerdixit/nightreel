"use client";

import { ChevronDown, Film, Loader2, Music2, Sparkles } from "lucide-react";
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
    { value: "music", label: "Music", icon: Music2 },
    { value: "film", label: "Film / Short", icon: Film },
  ];

  const hasOptionalValues = Boolean(
    input.vibe || input.releaseDate || input.mediaUrl
  );

  return (
    <section
      aria-label="Creator Input Form"
      className="apple-glass rounded-2xl border border-white/[0.1] p-6"
    >
      <div className="mb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-indigo-300">
          30-Second Setup
        </p>
        <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#f5f5f7]">
          Make your release page
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
          Fill in just two fields below and hit build—your live page appears on the right.
        </p>
      </div>

      {/* Quick Start Examples */}
      <div className="mb-5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
          Not sure what to write? Try an example:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((preset) => {
            const Icon = preset.input.releaseType === "music" ? Music2 : Film;
            return (
              <button
                key={preset.id}
                type="button"
                disabled={isGenerating}
                onClick={() => onSelectPreset(preset)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 transition hover:border-indigo-300/45 hover:bg-indigo-500/15 disabled:opacity-50"
              >
                <Icon className="h-3 w-3 text-indigo-300" />
                <span>{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-4">
        {/* Step 1: Format */}
        <div>
          <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            1. What are you releasing?
          </span>
          <div
            role="group"
            aria-label="Release Format"
            className="grid grid-cols-2 gap-1 rounded-xl border border-white/[0.08] bg-black/30 p-1"
          >
            {releaseOptions.map(({ value, label, icon: Icon }) => {
              const active = input.releaseType === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateField("releaseType", value)}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition ${
                    active
                      ? "bg-[#f5f5f7] text-[#06070c] shadow-sm"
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

        {/* Step 2: Title */}
        <div>
          <label
            htmlFor="project-title"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400"
          >
            2. Name of your {input.releaseType === "music" ? "song or album" : "film"}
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
                ? "e.g. Midnight Drive"
                : "e.g. Glass Orbit"
            }
            className="apple-input w-full rounded-xl px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder-zinc-500 outline-none transition"
          />
        </div>

        {/* Step 3: Short Story */}
        <div>
          <label
            htmlFor="project-pitch"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400"
          >
            3. Describe it in 1–2 sentences
          </label>
          <textarea
            id="project-pitch"
            required
            rows={3}
            maxLength={600}
            value={input.pitch}
            onChange={(e) => updateField("pitch", e.target.value)}
            placeholder={
              input.releaseType === "music"
                ? "e.g. Dreamy synth-pop recorded late at night in my bedroom studio."
                : "e.g. A lone astronaut receives a mysterious radio signal from Earth."
            }
            className="apple-input w-full resize-y rounded-xl px-3.5 py-2.5 text-sm leading-relaxed text-[#f5f5f7] placeholder-zinc-500 outline-none transition"
          />
        </div>

        {/* Optional Details tucked away cleanly so the form feels effortless */}
        <details
          open={hasOptionalValues || undefined}
          className="group rounded-xl border border-white/[0.08] bg-white/[0.015]"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-xs font-medium text-zinc-400 transition hover:text-zinc-200">
            <span>Optional details (mood, date &amp; link)</span>
            <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-180" />
          </summary>

          <div className="space-y-3 border-t border-white/[0.07] p-3.5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="project-vibe"
                  className="mb-1 block text-[11px] font-medium text-zinc-400"
                >
                  Mood / Genre
                </label>
                <input
                  id="project-vibe"
                  type="text"
                  maxLength={80}
                  value={input.vibe}
                  onChange={(e) => updateField("vibe", e.target.value)}
                  placeholder={
                    input.releaseType === "music" ? "Indie Lo-Fi" : "Sci-Fi Drama"
                  }
                  className="apple-input w-full rounded-lg px-3 py-2 text-xs text-[#f5f5f7] placeholder-zinc-500 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="release-date"
                  className="mb-1 block text-[11px] font-medium text-zinc-400"
                >
                  Release Date
                </label>
                <input
                  id="release-date"
                  type="date"
                  value={input.releaseDate}
                  onChange={(e) => updateField("releaseDate", e.target.value)}
                  className="apple-input w-full rounded-lg px-3 py-2 text-xs text-[#f5f5f7] outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="media-url"
                className="mb-1 block text-[11px] font-medium text-zinc-400"
              >
                Spotify / YouTube / Vimeo link
              </label>
              <input
                id="media-url"
                type="url"
                value={input.mediaUrl}
                onChange={(e) => updateField("mediaUrl", e.target.value)}
                placeholder="https://..."
                className="apple-input w-full rounded-lg px-3 py-2 text-xs text-[#f5f5f7] placeholder-zinc-500 outline-none"
              />
            </div>
          </div>
        </details>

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
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f5f5f7] to-indigo-100 px-5 py-3 text-sm font-semibold text-[#06070c] shadow-[0_10px_30px_-10px_rgba(129,140,248,0.45)] transition duration-200 hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Building your page...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Build My Release Page</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
}
