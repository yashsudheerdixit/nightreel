"use client";

export function StudioHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#06070c]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#"
          className="flex items-baseline gap-1.5 text-[#f5f5f7] transition-opacity hover:opacity-80"
        >
          <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.22em]">
            NightReel
          </span>
          <span className="font-mono text-[10px] text-indigo-300/80">®</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400 md:flex"
        >
          <a href="#signal-architecture" className="transition hover:text-white">
            Architecture
          </a>
          <a href="#studio" className="transition hover:text-white">
            Studio
          </a>
          <a href="#for-artists" className="transition hover:text-white">
            Artists
          </a>
          <a href="#workflow" className="transition hover:text-white">
            Process
          </a>
        </nav>

        <a
          href="#studio"
          className="inline-flex items-center justify-center rounded-full bg-[#f5f5f7] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#06070c] transition duration-200 hover:bg-indigo-200"
        >
          Enter Studio
        </a>
      </div>
    </header>
  );
}
