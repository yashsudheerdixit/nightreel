# NightReel

**AI Release Page & Promo Kit Studio for Independent Musicians, Producers, and Filmmakers.**

**Live App:** [https://nightreel.onrender.com](https://nightreel.onrender.com)

NightReel turns a rough two-sentence studio pitch into an artist-owned release landing page with a live countdown timer, inline-editable press bio, platform-native social copy (Instagram, X, YouTube), an interactive 7-day launch checklist, and a self-contained `.html` export.

---

## Key Features

- **Music & Film Release Brief:** Switch seamlessly between **Music Release** and **Film / Short Release**, or launch 1-click sample presets (*Indie Lo-Fi Single* and *Sci-Fi Short Film*).
- **Live Release Page Preview:** Dynamic accent lighting, live ticking countdown (`Days / Hours / Mins / Secs`), direct inline editing on the hero tagline and press & liner notes, and streaming/trailer CTA links.
- **Promo Kit & 7-Day Rollout:** Copyable platform-native posts for Instagram, X, and YouTube alongside an interactive 7-day countdown checklist persisted in `localStorage`.
- **Standalone `.HTML` Export:** Export a clean, responsive, XSS-escaped standalone `.html` release page with embedded styles and countdown script—ready to host anywhere with zero vendor lock-in.
- **Music-Themed 3D Stage & Hardware Scroll Story:**
  - Lightweight Three.js turntable vinyl platter & live harmonic audio waveform tuned for integrated GPUs (capped pixel ratio, low-power WebGL, silent capability check, background-tab pause).
  - Scroll-driven **Amplifier Stage → Transistor Core → Mastered Drop** hardware teardown.
- **Resilient Server-Side AI Pipeline (`/api/generate`):**
  - Keeps API keys strictly on the server (`process.env.GEMINI_API_KEY` and `process.env.GROQ_API_KEY`).
  - Cascades across Gemini primary models (`gemini-3.8-flash` → `gemini-3.5-flash-lite`) → Groq second-provider fallback (`openai/gpt-oss-20b` → `qwen/qwen3.8-27b`) → structured deterministic fallback so demos never crash.

---

## Project Structure

```text
src/
├── app/
│   ├── api/generate/route.ts   # Server-side AI generation + multi-provider fallback
│   ├── globals.css             # Dark obsidian & frosted glass styling tokens
│   ├── layout.tsx              # App Router layout & metadata
│   └── page.tsx                # Entry page
├── components/
│   ├── AmbientStage.tsx        # Three.js 3D vinyl disc & harmonic waveform backdrop
│   ├── CountdownTimer.tsx      # Hydration-safe live launch countdown
│   ├── CreatorForm.tsx         # Release format toggle, 1-click presets & session brief
│   ├── HeroOpening.tsx         # Opening hero section
│   ├── ProductShowcase.tsx     # Music-industry capabilities, workflow & footer
│   ├── PromoKitPanel.tsx       # Social post copy cards & interactive 7-day checklist
│   ├── ReleasePreview.tsx      # Inline-editable dark-mode release page preview
│   ├── SignalScrollStory.tsx   # Scroll-driven Amplifier -> Transistor -> Mastered stage
│   ├── StudioHeader.tsx        # Sticky frosted glass navigation bar
│   └── StudioWorkbench.tsx     # Client state, localStorage persistence & HTML export
├── lib/
│   ├── exportHtml.ts           # Self-contained responsive HTML generator
│   ├── presets.ts              # 1-click Music & Film sample presets
│   └── sanitize.ts             # Input/JSON sanitization, URL checks, HTML escaping & fallback
└── types/
    └── release.ts              # Shared TypeScript interfaces
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and add your keys (never committed to Git):
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   GROQ_API_KEY=your_groq_api_key
   ```

3. **Run locally:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

---

## Deploying on Render

This repository includes a [`render.yaml`](render.yaml) Blueprint configured for a Node.js Web Service (`npm install && npm run build` → `npm run start`).

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/yashsudheerdixit/nightreel)

Set `GEMINI_API_KEY` and (optionally) `GROQ_API_KEY` in Render's **Environment Variables** panel.

---

&copy; 2026 NightReel Inc. All rights reserved.
