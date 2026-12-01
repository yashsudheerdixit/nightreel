"use client";

import { ArrowUpRight, Calendar, Pencil } from "lucide-react";
import type { CreatorInput, GeneratedKit } from "@/types/release";
import { sanitizeMediaUrl } from "@/lib/sanitize";
import { CountdownTimer } from "@/components/CountdownTimer";

interface ReleasePreviewProps {
  input: CreatorInput;
  kit: GeneratedKit;
  onUpdateTagline: (tagline: string) => void;
  onUpdatePressBio: (pressBio: string) => void;
}

export function ReleasePreview({
  input,
  kit,
  onUpdateTagline,
  onUpdatePressBio,
}: ReleasePreviewProps) {
  const safeUrl = sanitizeMediaUrl(input.mediaUrl);
  const badgeLabel =
    input.releaseType === "music" ? "MUSIC RELEASE" : "FILM / SHORT RELEASE";
  const ctaLabel =
    input.releaseType === "music" ? "Stream / Pre-Save" : "Watch Trailer / Film";

  return (
    <div className="apple-glass relative overflow-hidden rounded-[26px] border border-white/[0.1]">
      {/* Subtle Top Spotlight Tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[85%] -translate-x-1/2 rounded-full opacity-25 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: kit.accentColor }}
      />

      {/* macOS-inspired Minimalist Window Bar */}
      <div className="relative flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        <span className="text-[11px] font-medium tracking-wide text-zinc-500">
          nightreel-preview.html
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
          <Pencil className="h-3 w-3" />
          Inline Editable
        </span>
      </div>

      {/* Landing Page Body */}
      <div className="relative space-y-6 p-6 sm:p-9">
        {/* Meta Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#f5f5f7]"
            style={{
              borderColor: `${kit.accentColor}50`,
              backgroundColor: `${kit.accentColor}1c`,
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: kit.accentColor }}
            />
            {badgeLabel}
          </span>
          {input.vibe && (
            <span className="text-xs font-medium text-zinc-400">
              {input.vibe}
            </span>
          )}
        </div>

        {/* Title & Inline-Editable Tagline */}
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#f5f5f7] sm:text-[42px] sm:leading-[1.08]">
            {input.title || "Untitled Release"}
          </h2>

          <div className="group relative">
            <label htmlFor="editable-tagline" className="sr-only">
              Hero Tagline (Inline Editable)
            </label>
            <textarea
              id="editable-tagline"
              rows={2}
              value={kit.tagline}
              onChange={(e) => onUpdateTagline(e.target.value)}
              aria-label="Editable hero tagline"
              className="-mx-2.5 w-full resize-none rounded-2xl border border-transparent bg-transparent px-2.5 py-1.5 text-base font-medium leading-snug tracking-[-0.01em] text-zinc-300 outline-none transition duration-200 hover:border-white/10 hover:bg-white/[0.03] focus:border-white/25 focus:bg-black/50 sm:text-lg"
            />
            <span className="pointer-events-none mt-0.5 block text-[11px] text-zinc-500 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
              Click to edit hero tagline inline
            </span>
          </div>
        </div>

        {/* Live Countdown */}
        <CountdownTimer
          releaseDate={input.releaseDate}
          accentColor={kit.accentColor}
        />

        {/* Inline-Editable Press Bio */}
        <div className="group border-t border-white/[0.08] pt-5">
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="editable-bio"
              className="text-[11px] font-medium uppercase tracking-[0.1em] text-zinc-400"
            >
              Press Bio (Click to Edit)
            </label>
            <Pencil className="h-3 w-3 text-zinc-500 transition group-hover:text-zinc-300" />
          </div>
          <textarea
            id="editable-bio"
            rows={5}
            value={kit.pressBio}
            onChange={(e) => onUpdatePressBio(e.target.value)}
            aria-label="Editable press bio"
            className="-mx-2.5 w-full resize-y rounded-2xl border border-transparent bg-transparent px-2.5 py-2 text-sm leading-relaxed text-zinc-300 outline-none transition duration-200 hover:border-white/10 hover:bg-white/[0.03] focus:border-white/25 focus:bg-black/50"
          />
        </div>

        {/* CTA Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
          {safeUrl ? (
            <a
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] px-6 py-3 text-sm font-semibold text-black shadow-lg transition duration-200 hover:bg-white active:scale-[0.98]"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-medium text-zinc-400">
              {ctaLabel} &mdash; Add URL to enable link
            </span>
          )}

          {input.releaseDate && (
            <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
              <Calendar className="h-3.5 w-3.5" />
              <span>Drops {input.releaseDate}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
