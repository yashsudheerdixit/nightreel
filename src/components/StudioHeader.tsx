"use client";

export function StudioHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#f4f1ea]/[0.09] bg-[#070708]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#"
          className="flex items-baseline gap-1.5 text-[#f4f1ea] transition-opacity hover:opacity-80"
        >
          <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.22em]">
            NightReel
          </span>
          <span className="font-mono text-[10px] text-[#9b958a]">®</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9b958a] md:flex"
        >
          <a href="#signal-architecture" className="transition hover:text-[#f4f1ea]">
            Architecture
          </a>
          <a href="#studio" className="transition hover:text-[#f4f1ea]">
            Studio
          </a>
          <a href="#for-artists" className="transition hover:text-[#f4f1ea]">
            Artists
          </a>
          <a href="#workflow" className="transition hover:text-[#f4f1ea]">
            Process
          </a>
        </nav>

        <a
          href="#studio"
          className="inline-flex items-center justify-center rounded-sm bg-[#f4f1ea] px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#070708] transition duration-200 hover:bg-[#d8c4a0]"
        >
          Enter Studio
        </a>
      </div>
    </header>
  );
}
