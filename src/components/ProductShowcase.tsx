import { Disc3, Globe, Megaphone, Radio } from "lucide-react";

export function ProductShowcase() {
  const capabilities = [
    {
      index: "01",
      icon: Radio,
      eyebrow: "Editorial Press Kits",
      title: "Built for curators & press",
      description:
        "Music blogs, playlist editors, and festival programmers scan hundreds of pitches a week. NightReel turns your sound into crisp liner notes and a clear hook.",
      span: "md:col-span-2",
    },
    {
      index: "02",
      icon: Disc3,
      eyebrow: "Release Momentum",
      title: "Focused opening-week drops",
      description:
        "Give listeners one distraction-free premiere page to save, bookmark, and come back to the moment your record or film goes live.",
      span: "md:col-span-1",
    },
    {
      index: "03",
      icon: Megaphone,
      eyebrow: "Social Rollout",
      title: "Native copy for every channel",
      description:
        "Translate one vision into posts for Instagram Reels, X threads, and YouTube premieres—paired with a 7-day drop calendar.",
      span: "md:col-span-1",
    },
    {
      index: "04",
      icon: Globe,
      eyebrow: "Artist Ownership",
      title: "Zero middleman. Zero lock-in.",
      description:
        "Export a self-contained HTML5 page you can link from your bio or host on your own domain—keeping attention on your art.",
      span: "md:col-span-2",
    },
  ];

  const workflow = [
    {
      step: "01",
      label: "Capture",
      title: "Drop your session notes",
      detail:
        "Pick Music or Film, type a title and two-sentence story. Optional mood, date, and links stay neatly tucked away.",
    },
    {
      step: "02",
      label: "Shape",
      title: "Refine copy live",
      detail:
        "Edit the headline or liner notes directly, copy social posts in one click, and check off your 7-day launch tasks.",
    },
    {
      step: "03",
      label: "Publish",
      title: "Host anywhere in seconds",
      detail:
        "Export a single standalone HTML file and share one cohesive link across press outreach, newsletters, and bios.",
    },
  ];

  return (
    <div className="space-y-24 pb-16 pt-20 sm:space-y-28 sm:pt-28">
      {/* Music & Cinema Industry Capabilities — matte editorial hairline grid */}
      <section
        id="for-artists"
        aria-label="For Independent Artists and Labels"
        className="scroll-mt-24 border-t border-white/[0.08] pt-16"
      >
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              For Artists, Producers &amp; Indie Labels
            </p>
            <h2 className="font-display-serif mt-3 text-4xl font-normal leading-[0.98] tracking-[-0.02em] text-[#f4f3ef] sm:text-5xl">
              Everything around the music,
              <br />
              <span className="italic text-zinc-400">crafted like the mix.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Great records and short films get lost behind rushed links. NightReel gives every drop an editorial home.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.09] bg-white/[0.09] md:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`group flex flex-col justify-between bg-[#0a0b10] p-7 transition-colors duration-200 hover:bg-[#0e1018] ${item.span}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    {item.index} / {item.eyebrow}
                  </span>
                  <Icon className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-zinc-200" />
                </div>

                <div className="mt-10">
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-[#f4f3ef]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Editorial Workflow Ledger */}
      <section
        id="workflow"
        aria-label="How Releases Come Together"
        className="scroll-mt-24 border-t border-white/[0.08] pt-16"
      >
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Release Workflow
          </p>
          <h2 className="font-display-serif mt-3 text-4xl font-normal leading-[0.98] tracking-[-0.02em] text-[#f4f3ef] sm:text-5xl">
            From rough mix to opening night.
          </h2>
        </div>

        <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
          {workflow.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:items-baseline md:px-2"
            >
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 md:col-span-3">
                <span className="tabular-nums text-zinc-400">{item.step}</span>
                <span>/</span>
                <span>{item.label}</span>
              </div>
              <h3 className="text-lg font-medium tracking-[-0.015em] text-[#f4f3ef] md:col-span-4">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400 md:col-span-5">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-white/[0.09] pt-8 font-mono text-[11px] text-zinc-500">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="uppercase tracking-[0.18em] text-zinc-300">
              NightReel ® — Music &amp; Film Release Studio
            </p>
            <p>&copy; 2026 NightReel Inc. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 uppercase tracking-[0.14em]">
            <a href="#signal-architecture" className="transition hover:text-zinc-200">
              Architecture
            </a>
            <a href="#studio" className="transition hover:text-zinc-200">
              Studio
            </a>
            <a href="#for-artists" className="transition hover:text-zinc-200">
              Artists
            </a>
            <a href="#workflow" className="transition hover:text-zinc-200">
              Process
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
