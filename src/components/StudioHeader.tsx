"use client";

import { Aperture, Download, RotateCcw } from "lucide-react";

interface StudioHeaderProps {
  hasKit: boolean;
  onDownloadHtml: () => void;
  onReset: () => void;
}

export function StudioHeader({
  hasKit,
  onDownloadHtml,
  onReset,
}: StudioHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-black/70 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-b from-white/15 to-white/[0.04] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <Aperture className="h-[18px] w-[18px]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#f5f5f7]">
                NightReel
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium tracking-wide text-zinc-400">
                Studio
              </span>
            </div>
            <p className="hidden text-xs text-zinc-400/90 sm:block">
              AI Release Page &amp; Promo Kit
            </p>
          </div>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 text-xs font-medium text-zinc-400 md:flex"
        >
          <a href="#studio" className="transition hover:text-white">
            Studio
          </a>
          <a href="#about" className="transition hover:text-white">
            Capabilities
          </a>
          <a href="#how-it-works" className="transition hover:text-white">
            How It Works
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {hasKit && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-300 transition duration-200 hover:border-white/20 hover:bg-white/[0.09] hover:text-white"
              title="Reset saved project"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={onDownloadHtml}
            disabled={!hasKit}
            className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] px-4 py-2 text-xs font-semibold text-black shadow-sm transition duration-200 hover:bg-white disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-zinc-500"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Release Page (.html)</span>
          </button>
        </div>
      </div>
    </header>
  );
}
