import type { CreatorInput, GeneratedKit } from "@/types/release";
import { escapeHtml, sanitizeHexColor, sanitizeMediaUrl } from "@/lib/sanitize";

function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return "Coming Soon";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Generates a self-contained, responsive dark-mode HTML release landing page.
 * All dynamic user/model content is HTML-escaped and URLs are protocol-validated.
 */
export function buildStandaloneReleaseHtml(
  input: CreatorInput,
  kit: GeneratedKit
): string {
  const safeTitle = escapeHtml(input.title || "Untitled Release");
  const safeTagline = escapeHtml(kit.tagline);
  const safeVibe = escapeHtml(
    input.vibe ||
      (input.releaseType === "music" ? "Independent Music" : "Independent Film")
  );
  const safeBadge =
    input.releaseType === "music" ? "MUSIC RELEASE" : "FILM / SHORT RELEASE";
  const safeDateLabel = escapeHtml(formatDisplayDate(input.releaseDate));
  const safeIsoDate = escapeHtml(input.releaseDate || "");
  const safeAccent = sanitizeHexColor(kit.accentColor, input.releaseType);
  const safeUrl = sanitizeMediaUrl(input.mediaUrl);
  const ctaLabel =
    input.releaseType === "music" ? "Stream / Pre-Save" : "Watch Trailer / Film";

  const bioParagraphs = kit.pressBio
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("\n          ");

  const ctaMarkup = safeUrl
    ? `<a class="cta-btn" href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} &rarr;</a>`
    : `<span class="cta-btn cta-muted">${escapeHtml(ctaLabel)} &mdash; Link Coming Soon</span>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle} — NightReel</title>
  <style>
    :root {
      --accent: ${safeAccent};
      --bg: #000000;
      --surface: rgba(22, 22, 26, 0.78);
      --border: rgba(255, 255, 255, 0.1);
      --text: #f5f5f7;
      --muted: #a1a1a6;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", Inter, sans-serif;
      background:
        radial-gradient(circle at 50% -15%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 56%),
        var(--bg);
      color: var(--text);
      line-height: 1.65;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 28px 16px;
      -webkit-font-smoothing: antialiased;
    }
    .container {
      width: 100%;
      max-width: 780px;
      margin: 40px auto;
      background: var(--surface);
      backdrop-filter: blur(28px) saturate(160%);
      -webkit-backdrop-filter: blur(28px) saturate(160%);
      border: 1px solid var(--border);
      border-radius: 28px;
      padding: clamp(28px, 5vw, 56px);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.08),
        0 32px 90px rgba(0, 0, 0, 0.7);
    }
    .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      margin-bottom: 24px;
      font-size: 12px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid color-mix(in srgb, var(--accent) 40%, transparent);
      background: color-mix(in srgb, var(--accent) 14%, transparent);
      color: var(--text);
      font-weight: 600;
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--accent);
      display: inline-block;
    }
    .vibe {
      color: var(--muted);
    }
    h1 {
      font-size: clamp(2.1rem, 5.2vw, 3.6rem);
      line-height: 1.06;
      letter-spacing: -0.035em;
      font-weight: 700;
      margin-bottom: 14px;
    }
    .tagline {
      font-size: clamp(1.08rem, 2.2vw, 1.38rem);
      color: #d2d2d7;
      margin-bottom: 32px;
      max-width: 60ch;
      letter-spacing: -0.015em;
    }
    .countdown-wrap {
      margin-bottom: 32px;
      padding: 20px;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .countdown-label {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--muted);
      margin-bottom: 14px;
    }
    .countdown-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }
    .unit {
      text-align: center;
      padding: 14px 8px;
      border-radius: 14px;
      background: rgba(0, 0, 0, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.06);
    }
    .unit-val {
      font-variant-numeric: tabular-nums;
      font-size: clamp(1.4rem, 3vw, 2.1rem);
      font-weight: 600;
      letter-spacing: -0.02em;
      color: var(--text);
    }
    .unit-name {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--muted);
      margin-top: 3px;
    }
    .out-now {
      font-size: 1rem;
      font-weight: 600;
      color: var(--accent);
    }
    .bio {
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding-top: 26px;
      margin-bottom: 32px;
      color: #d2d2d7;
      font-size: 1rem;
    }
    .bio p + p { margin-top: 14px; }
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .cta-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 13px 26px;
      border-radius: 999px;
      background: #f5f5f7;
      color: #000000;
      font-weight: 600;
      font-size: 0.95rem;
      text-decoration: none;
      transition: transform 0.15s ease, opacity 0.15s ease;
    }
    .cta-btn:hover { transform: translateY(-1px); opacity: 0.92; }
    .cta-muted {
      background: rgba(255, 255, 255, 0.08);
      color: var(--muted);
      cursor: default;
    }
    .date-note {
      font-size: 0.85rem;
      color: var(--muted);
    }
    footer {
      text-align: center;
      font-size: 12px;
      color: #6e6e73;
      margin-top: 14px;
    }
    @media (max-width: 520px) {
      .countdown-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
  </style>
</head>
<body>
  <main class="container">
    <div class="meta-row">
      <span class="pill"><span class="dot"></span> ${safeBadge}</span>
      <span class="vibe">${safeVibe}</span>
    </div>

    <h1>${safeTitle}</h1>
    <p class="tagline">${safeTagline}</p>

    <section class="countdown-wrap" aria-label="Release Countdown">
      <div class="countdown-label">Release Countdown &bull; ${safeDateLabel}</div>
      <div id="countdown-root" data-release-date="${safeIsoDate}">
        <div class="out-now">Calculating release schedule...</div>
      </div>
    </section>

    <section class="bio" aria-label="Press Bio">
      ${bioParagraphs}
    </section>

    <div class="actions">
      ${ctaMarkup}
      <span class="date-note">Release Date: ${safeDateLabel}</span>
    </div>
  </main>

  <footer>Crafted with NightReel</footer>

  <script>
    (function () {
      var root = document.getElementById("countdown-root");
      if (!root) return;
      var dateStr = root.getAttribute("data-release-date");
      if (!dateStr) {
        root.innerHTML = '<div class="out-now">Release Date TBA</div>';
        return;
      }
      var target = new Date(dateStr + "T00:00:00").getTime();
      if (isNaN(target)) {
        root.innerHTML = '<div class="out-now">Out Soon</div>';
        return;
      }
      function pad(n) { return String(n).padStart(2, "0"); }
      function render() {
        var diff = target - Date.now();
        if (diff <= 0) {
          root.innerHTML = '<div class="out-now">OUT NOW &bull; AVAILABLE TO STREAM</div>';
          return;
        }
        var days = Math.floor(diff / 86400000);
        var hours = Math.floor((diff % 86400000) / 3600000);
        var mins = Math.floor((diff % 3600000) / 60000);
        var secs = Math.floor((diff % 60000) / 1000);
        root.innerHTML =
          '<div class="countdown-grid">' +
            '<div class="unit"><div class="unit-val">' + pad(days) + '</div><div class="unit-name">Days</div></div>' +
            '<div class="unit"><div class="unit-val">' + pad(hours) + '</div><div class="unit-name">Hours</div></div>' +
            '<div class="unit"><div class="unit-val">' + pad(mins) + '</div><div class="unit-name">Mins</div></div>' +
            '<div class="unit"><div class="unit-val">' + pad(secs) + '</div><div class="unit-name">Secs</div></div>' +
          '</div>';
      }
      render();
      setInterval(render, 1000);
    })();
  </script>
</body>
</html>`;
}
