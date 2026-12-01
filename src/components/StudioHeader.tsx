"use client";

import { Disc3 } from "lucide-react";

export function StudioHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-black/70 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-gradient-to-b from-white/15 to-white/[0.04] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
            <Disc3 className="h-4 w-4" />
          </div>
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#f5f5f7]">
            NightReel
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 text-xs font-medium text-zinc-400 md:flex"
        >
          <a href="#signal-architecture" className="transition hover:text-white">
            Signal Architecture
          </a>
          <a href="#studio" className="transition hover:text-white">
            Release Studio
          </a>
          <a href="#for-artists" className="transition hover:text-white">
            For Artists &amp; Labels
          </a>
          <a href="#workflow" className="transition hover:text-white">
            Workflow
          </a>
        </nav>

        <a
          href="#studio"
          className="inline-flex items-center justify-center rounded-full bg-[#f5f5f7] px-4 py-1.5 text-xs font-semibold text-black transition duration-200 hover:bg-white"
        >
          Open Studio
        </a>
      </div>
    </header>
  );
}
