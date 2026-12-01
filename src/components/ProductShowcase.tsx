import {
  Disc3,
  Globe,
  Megaphone,
  Radio,
} from "lucide-react";

export function ProductShowcase() {
  const capabilities = [
    {
      icon: Radio,
      eyebrow: "Editorial Press Kits",
      title: "Storytelling Built for Curators & Press",
      description:
        "Independent music blogs, playlist editors, and film festival programmers scan hundreds of pitches a week. NightReel distills your sound into crisp liner notes and an unmistakable hook.",
      span: "md:col-span-2",
    },
    {
      icon: Disc3,
      eyebrow: "Release Momentum",
      title: "Turn Pre-Saves Into Opening-Week Streams",
      description:
        "A dedicated premiere countdown page gives listeners one focused destination to save, bookmark, and return the moment your record or film goes live.",
      span: "md:col-span-1",
    },
    {
      icon: Megaphone,
      eyebrow: "Social Rollout",
      title: "Native Campaigns Across Every Channel",
      description:
        "Translate one artistic vision into distinct announcements for Instagram Reels, X threads, and YouTube premieres—backed by a structured 7-day drop calendar.",
      span: "md:col-span-1",
    },
    {
      icon: Globe,
      eyebrow: "Artist Ownership",
      title: "Zero Middleman. Zero Platform Lock-In.",
      description:
        "Export a clean, self-contained release page you can link directly from your bio or host on your own domain—keeping your audience focused on your art, not social feeds.",
      span: "md:col-span-2",
    },
  ];

  const workflow = [
    {
      label: "Capture the Mood",
      title: "Drop Your Session Notes",
      detail:
        "Choose Music Release or Film / Short Release, enter your title, two-sentence story, genre mood, drop date, and streaming or trailer link.",
    },
    {
      label: "Shape the Narrative",
      title: "Refine Copy & Rollout Live",
      detail:
        "Click directly into the headline or liner notes to fine-tune your voice, copy social announcements in one tap, and track your 7-day countdown tasks.",
    },
    {
      label: "Own the Premiere",
      title: "Publish Anywhere in Seconds",
      detail:
        "Export your standalone release page whenever you are ready and share one cohesive link across press outreach, newsletters, and fan bios.",
    },
  ];

  return (
    <div className="space-y-24 pb-16 pt-20 sm:space-y-28 sm:pt-28">
      {/* Music & Cinema Industry Capabilities */}
      <section
        id="for-artists"
        aria-label="For Independent Artists and Labels"
        className="scroll-mt-24"
      >
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
            For Artists, Producers &amp; Indie Labels
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl">
            Everything around the music, crafted with the same care as the mix.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Great independent records and short films often get lost behind
            rushed release links. NightReel gives every drop an editorial home
            and a disciplined rollout week.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`apple-glass rounded-[24px] border border-white/[0.08] p-6 transition duration-200 hover:border-white/20 ${item.span}`}
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-[11px] font-medium uppercase tracking-[0.1em] text-zinc-500">
                  {item.eyebrow}
                </div>
                <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[#f5f5f7]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Unnumbered Editorial Workflow */}
      <section
        id="workflow"
        aria-label="How Releases Come Together"
        className="scroll-mt-24"
      >
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400">
            Release Workflow
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl">
            From rough mix to opening night.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {workflow.map((item) => (
            <div
              key={item.title}
              className="apple-glass rounded-[24px] border border-white/[0.08] p-6"
            >
              <span className="inline-flex rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-zinc-300">
                {item.label}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[#f5f5f7]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate Copyright Footer */}
      <footer className="border-t border-white/[0.08] pt-8 text-xs text-zinc-500">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-medium text-zinc-300">
              NightReel &mdash; Release Studio for Independent Music &amp; Film
            </p>
            <p>&copy; 2026 NightReel Inc. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#signal-architecture"
              className="transition hover:text-zinc-200"
            >
              Signal Architecture
            </a>
            <a href="#studio" className="transition hover:text-zinc-200">
              Release Studio
            </a>
            <a href="#for-artists" className="transition hover:text-zinc-200">
              For Artists
            </a>
            <a href="#workflow" className="transition hover:text-zinc-200">
              Workflow
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
