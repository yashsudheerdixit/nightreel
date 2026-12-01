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
      className="apple-glass rounded-[26px] border border-white/[0.09] p-6 sm:p-7"
    >
      <div className="mb-5">
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#f5f5f7]">
          Session Brief
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
          Enter your release details or start from a preset.
        </p>

        {/* Quiet 1-click preset pills */}
        <div className="mt-3.5 flex flex-wrap gap-2">
          {presets.map((preset) => {
            const Icon = preset.input.releaseType === "music" ? Music2 : Film;
            return (
              <button
                key={preset.id}
                type="button"
                disabled={isGenerating}
                onClick={() => onSelectPreset(preset)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-zinc-200 transition duration-200 hover:border-white/25 hover:bg-white/[0.09] disabled:opacity-50"
              >
                <Icon className="h-3 w-3 text-zinc-400" />
                <span>{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-4 border-t border-white/[0.07] pt-5">
        {/* Format Toggle */}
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
                className={`flex items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-medium transition duration-200 ${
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

        {/* Project Title */}
        <div>
          <label
            htmlFor="project-title"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Release Title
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
            Two-Sentence Story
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
                ? "How was the track recorded, and what atmosphere does it evoke?"
                : "What is the central hook of the film and its visual/sonic world?"
            }
            className="apple-input w-full resize-y rounded-xl px-3.5 py-2.5 text-sm leading-relaxed text-[#f5f5f7] placeholder-zinc-500 outline-none transition duration-200"
          />
        </div>

        {/* Vibe & Release Date */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="project-vibe"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Genre / Mood
            </label>
            <input
              id="project-vibe"
              type="text"
              maxLength={80}
              value={input.vibe}
              onChange={(e) => updateField("vibe", e.target.value)}
              placeholder={
                input.releaseType === "music"
                  ? "Indie Lo-Fi / Chillhop"
                  : "Atmospheric Sci-Fi"
              }
              className="apple-input w-full rounded-xl px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder-zinc-500 outline-none transition duration-200"
            />
          </div>

          <div>
            <label
              htmlFor="release-date"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Drop Date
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
            Streaming / Trailer Link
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
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-3 text-sm font-semibold text-black shadow-[0_8px_30px_rgba(255,255,255,0.12)] transition duration-200 hover:bg-white active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Mastering Release Kit...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Generate Release Kit</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
}
