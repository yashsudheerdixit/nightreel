# NightReel

**AI Release Page & Promo Kit Studio turning a two-sentence brief into an artist-owned release site, countdown, 7-day rollout plan, and standalone `.html` export.**

[Live Demo](https://nightreel.onrender.com) | [Preview Screenshots](#demo-preview) | [![NightReel CI](https://github.com/yashsudheerdixit/nightreel/actions/workflows/ci.yml/badge.svg)](https://github.com/yashsudheerdixit/nightreel/actions/workflows/ci.yml)

![Next.js 15](https://img.shields.io/badge/Next.js-15-000000?style=flat&logo=next.js&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38BDF8?style=flat&logo=tailwindcss&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=flat)

<a id="demo-preview"></a>

![NightReel Release Studio Preview](docs/assets/nightreel-studio.png)

> **Live App:** https://nightreel.onrender.com (supports instant 1-click Music & Film presets and graceful fallback mode even without server LLM keys).

---

## Problem & Engineering Highlights

Independent musicians and filmmakers rely on generic link-in-bio pages instead of owning their launch storytelling. **NightReel** delivers an end-to-end dark-studio workbench built with strict client/server separation:

- **Resilient Multi-Provider AI Pipeline (`src/app/api/generate/route.ts`):** Keeps `GEMINI_API_KEY` and `GROQ_API_KEY` strictly server-side, cascading across Gemini (`gemini-3.8-flash` → `gemini-3.5-flash-lite`) → Groq (`openai/gpt-oss-20b` → `qwen/qwen3.8-27b`) → structured deterministic fallback (`buildDemoFallbackKit`) so public visitors never hit HTTP 500 errors.
- **Sanitization & XSS-Safe Export (`src/lib/sanitize.ts`, `src/lib/exportHtml.ts`):** Validates release inputs, enforces safe streaming/trailer URLs, sanitizes JSON outputs from LLMs, and exports an escaped, zero-dependency standalone `.html` launch page with an embedded live countdown timer.
- **GPU-Friendly Three.js Vinyl Stage (`src/components/AmbientStage.tsx`):** Lightweight WebGL turntable platter and harmonic waveform tuned for integrated GPUs (capped DPR, capability detection, background-tab pause) paired with a scroll-driven hardware teardown (`SignalScrollStory.tsx`).
- **Inline Studio Workbench & Rollout Tracker (`src/components/StudioWorkbench.tsx`):** Live countdown (`Days / Hours / Mins / Secs`), click-to-edit hero tagline and press notes, copyable Instagram/X/YouTube launch posts, and `localStorage`-backed 7-day checklist.

![NightReel Hero Opening & Hardware Stage](docs/assets/nightreel-hero.png)

---

## Architecture

```mermaid
flowchart LR
  UI["Studio Workbench UI\n(CreatorForm + ReleasePreview + PromoKitPanel)"] -->|"1-Click Presets\n(src/lib/presets.ts)"| UI
  UI -->|"POST /api/generate"| API["Next.js Route Handler\n(src/app/api/generate/route.ts)"]
  API -->|"1. Primary JSON Mode"| GEM["Gemini Models\n(3.8-flash -> 3.5-flash-lite)"]
  GEM -.->|"On 429/Timeout"| GROQ["Groq Fallback\n(gpt-oss-20b -> qwen3.8-27b)"]
  GROQ -.->|"If Keys Unset / Failed"| DEMO["Deterministic Fallback\n(buildDemoFallbackKit)"]
  GEM & GROQ & DEMO --> SAN["Sanitizer & URL Guard\n(src/lib/sanitize.ts)"]
  SAN -->|"Typed GeneratedKit"| UI
  UI -->|"Standalone .HTML"| EXP["Self-Contained HTML Exporter\n(src/lib/exportHtml.ts)"]
```

---

## Verified Build & CI Output

Verified locally and on GitHub Actions against production build & live endpoints:

| Check | Command | Verified Result |
| --- | --- | --- |
| **TypeScript Strict Check** | `npx tsc --noEmit` | `0` errors (`TypeScript 5.8.3`) |
| **Next.js Production Build** | `npm run build` | Compiled in `7.2s`, `5 / 5` static/dynamic routes built cleanly (`Next.js 15.5.29`) |
| **Responsive Viewport Check** | Playwright Chromium (`1440x900` & `390x844`) | `0` horizontal overflow on mobile (`MOBILE_OVERFLOW: false`), preset generation rendered |
| **Live Production App & API** | `POST https://nightreel.onrender.com/api/generate` | HTTP `200 OK`, returns valid `{ kit, source }` JSON payload |

---

## Quick Start

1. **Clone & install dependencies:**
   ```bash
   git clone https://github.com/yashsudheerdixit/nightreel.git
   cd nightreel
   npm install
   ```
2. **Configure optional server API keys:**
   ```bash
   cp .env.example .env.local
   ```
   *(App and `/api/generate` demo fallback work immediately even if `GEMINI_API_KEY` and `GROQ_API_KEY` are left blank.)*
3. **Run development or production server:**
   ```bash
   npm run build && npm run start
   ```

## Recent UI & Security Updates
- **Editorial Redesign:** Instrument Serif display typography, cohesive obsidian/indigo/sky palette, spinning vinyl LP hero sleeve, hairline editorial `#for-artists` grid & `#workflow` ledger.
- **60fps Scroll Story:** Zero-rerender GPU-composited `SignalScrollStory` with solid opaque stages and live momentum bar.
- **Guided Studio UX:** Simplified 3-step `CreatorForm` with live `your-release.html` draft preview; output tabs appear once a release is generated.
- **Security Hardening:** Next.js HTTP security headers (HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and `devIndicators: false`.
