import {
  Code2,
  Layers,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";

export function ProductShowcase() {
  const capabilities = [
    {
      icon: Timer,
      eyebrow: "Release Page Engine",
      title: "Cinema-Grade Countdown & Press Page",
      description:
        "Generates an editorial hero tagline, formatted press bio, dynamic accent lighting, and a ticking launch countdown you can edit inline.",
      span: "md:col-span-2",
    },
    {
      icon: ShieldCheck,
      eyebrow: "Multi-Provider AI",
      title: "Gemini + Groq Resilient Pipeline",
      description:
        "Server-side generation cascades across Gemini 2.5 Flash, Flash-Lite, and Groq Llama 3.3 with schema validation and a zero-crash demo fallback.",
      span: "md:col-span-1",
    },
    {
      icon: Megaphone,
      eyebrow: "Campaign Kit",
      title: "Native Copy for IG, X & YouTube",
      description:
        "One-click copyable launch posts paired with an interactive 7-day rollout checklist whose completion state persists automatically.",
      span: "md:col-span-1",
    },
    {
      icon: Code2,
      eyebrow: "Portable Output",
      title: "Self-Contained .HTML Export",
      description:
        "Download a single, responsive, XSS-escaped HTML release page with embedded CSS and live countdown JavaScript—host anywhere with zero vendor lock-in.",
      span: "md:col-span-2",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Drop Your Rough Brief",
      detail:
        "Choose Music Release or Film / Short Release, enter your title, 2-sentence pitch, genre vibe, release date, and trailer or streaming URL—or fire a 1-click sample.",
    },
    {
      step: "02",
      title: "Tune Copy & Rollout Live",
      detail:
        "Edit the generated hero tagline and press bio directly inside the dark-glass preview, copy social posts for Instagram, X, and YouTube, and check off your 7-day tasks.",
    },
    {
      step: "03",
      title: "Export & Share Anywhere",
      detail:
        "Click Download Release Page (.html) to get a production-ready, standalone landing page you can upload to Render, Netlify, Vercel, or your own domain in seconds.",
    },
  ];

  return (
    <div className="space-y-24 pb-20 pt-16 sm:space-y-28 sm:pt-24">
      {/* About the Content / Capabilities Bento Grid */}
      <section
        id="about"
        aria-label="About NightReel Capabilities"
        className="scroll-mt-24"
      >
        <div className="mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-zinc-400">
            <Layers className="h-3.5 w-3.5" />
            <span>02 &mdash; Architecture &amp; Capabilities</span>
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl">
            Built like a creative studio. Engineered for reliability.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every asset NightReel creates is designed to look editorial on
            screen and ship cleanly to the web—without accounts, databases, or
            subscription bloat.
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

      {/* How to Use NightReel */}
      <section
        id="how-it-works"
        aria-label="How to Use NightReel"
        className="scroll-mt-24"
      >
        <div className="mb-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-zinc-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>03 &mdash; How It Works</span>
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl">
            From rough idea to launch day in three steps.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="apple-glass rounded-[24px] border border-white/[0.08] p-6"
            >
              <span className="inline-flex rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 font-mono text-xs font-semibold text-zinc-200">
                Step {item.step}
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

      {/* Clean MNC Footer */}
      <footer className="border-t border-white/[0.08] pt-8 text-xs text-zinc-500">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="font-semibold text-zinc-300">NightReel</span>{" "}
            &bull; AI Release Page &amp; Promo Kit Studio for Independent
            Creators
          </div>
          <div className="flex items-center gap-5">
            <a href="#studio" className="transition hover:text-zinc-200">
              Studio
            </a>
            <a href="#about" className="transition hover:text-zinc-200">
              Capabilities
            </a>
            <a href="#how-it-works" className="transition hover:text-zinc-200">
              How It Works
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
