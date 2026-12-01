import type {
  ChecklistItem,
  CreatorInput,
  GeneratedKit,
  ReleaseType,
  SocialPlatform,
  SocialPost,
} from "@/types/release";

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const EXPECTED_PLATFORMS: SocialPlatform[] = ["Instagram", "X", "YouTube"];

export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function cleanMultilineText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""))
    .join("\n")
    .trim()
    .slice(0, maxLength);
}

/**
 * Ensures any user-supplied URL uses http: or https: to prevent javascript: XSS.
 */
export function sanitizeMediaUrl(value: unknown): string {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  if (!trimmed) return "";

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return "";
  } catch {
    return "";
  }
}

export function sanitizeHexColor(
  value: unknown,
  releaseType: ReleaseType
): string {
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (HEX_COLOR_RE.test(trimmed)) {
      return trimmed.toUpperCase();
    }
  }
  return releaseType === "music" ? "#E86A33" : "#38BDF8";
}

export function sanitizeCreatorInput(raw: unknown): CreatorInput {
  const obj = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
  const releaseType: ReleaseType = obj.releaseType === "film" ? "film" : "music";

  return {
    releaseType,
    title: cleanText(obj.title, 100),
    pitch: cleanMultilineText(obj.pitch, 600),
    vibe: cleanText(obj.vibe, 80),
    releaseDate: cleanText(obj.releaseDate, 20),
    mediaUrl: sanitizeMediaUrl(obj.mediaUrl),
  };
}

function normalizePlatform(value: unknown, fallback: SocialPlatform): SocialPlatform {
  if (typeof value !== "string") return fallback;
  const lower = value.toLowerCase();
  if (lower.includes("insta")) return "Instagram";
  if (lower.includes("youtube") || lower.includes("yt")) return "YouTube";
  if (lower === "x" || lower.includes("twitter")) return "X";
  return fallback;
}

export function buildDemoFallbackKit(input: CreatorInput): GeneratedKit {
  const title = input.title || (input.releaseType === "music" ? "Midnight Tape" : "Untitled Reel");
  const vibe = input.vibe || (input.releaseType === "music" ? "Indie Electronic" : "Independent Cinema");
  const pitch =
    input.pitch ||
    (input.releaseType === "music"
      ? "An intimate independent single crafted for late-night headphones and analog warmth."
      : "An independent short film built with stark atmosphere, human tension, and tactile sound design.");
  const releaseLabel = input.releaseDate || "soon";
  const ctaLink = input.mediaUrl ? `\n\nLink: ${input.mediaUrl}` : "";
  const isMusic = input.releaseType === "music";

  const tagline = isMusic
    ? `${title} — Analog warmth pressed into a late-night signal.`
    : `${title} — Every frame carries a signal from the edge.`;

  const pressBio = isMusic
    ? `${title} is an independent ${vibe.toLowerCase()} release arriving ${releaseLabel}. ${pitch}\n\nDesigned as a focused, unhurried listen, the track pairs tactile studio textures with an intimate sonic palette that rewards repeat midnight plays.`
    : `${title} is an independent ${vibe.toLowerCase()} project premiering ${releaseLabel}. ${pitch}\n\nDriven by restrained pacing and evocative visual world-building, the film invites audiences into a taut, atmospheric experience crafted outside the studio system.`;

  const socialPosts: SocialPost[] = [
    {
      platform: "Instagram",
      angle: "Visual Carousel / Reel Caption",
      copy: isMusic
        ? `It finally has a date. "${title}" drops ${releaseLabel}.\n\n${pitch}\n\nSave this post if you're queuing it up for your next night drive.${ctaLink}`
        : `First look at "${title}" — premiering ${releaseLabel}.\n\n${pitch}\n\nSwipe for stills from set and tap the link in bio to bookmark the premiere.${ctaLink}`,
      hashtags: isMusic
        ? ["#IndieMusic", "#NewRelease", "#StudioSession", "#LoFiVibes"]
        : ["#IndieFilm", "#ShortFilm", "#Cinematography", "#Filmmaking"],
    },
    {
      platform: "X",
      angle: "Sharp Launch Announcement",
      copy: isMusic
        ? `New single "${title}" lands ${releaseLabel}. ${vibe} built from scratch.\n\nNo filler, just the raw take. Pre-save / stream here:${input.mediaUrl ? ` ${input.mediaUrl}` : " link in thread"}`
        : `"${title}" premieres ${releaseLabel}. An independent ${vibe.toLowerCase()} short.\n\nWatch the teaser & set a reminder:${input.mediaUrl ? ` ${input.mediaUrl}` : " link in bio"}`,
      hashtags: isMusic ? ["#NewMusic", "#IndieArtist"] : ["#IndieFilm", "#ShortFilm"],
    },
    {
      platform: "YouTube",
      angle: "Community & Premiere Description",
      copy: isMusic
        ? `Welcome to the official release page for "${title}" (Out ${releaseLabel}).\n\nAbout the track:\n${pitch}\n\nTurn on notifications for the premiere visualizer and drop your favorite timestamp in the comments.${ctaLink}`
        : `Official Premiere — "${title}" (${vibe} | ${releaseLabel}).\n\nSynopsis:\n${pitch}\n\nJoin the live premiere chat and share your thoughts in the comments after the credits roll.${ctaLink}`,
      hashtags: isMusic
        ? ["#OfficialAudio", "#Visualizer", "#IndependentMusic"]
        : ["#ShortFilmPremiere", "#IndieCinema", "#SciFiShort"],
    },
  ];

  const launchChecklist: ChecklistItem[] = [
    {
      id: "day-7",
      day: "Day -7",
      task: isMusic ? "Lock master audio, cover art & pre-save link" : "Finalize festival cut, captions & poster art",
      detail: `Verify "${title}" metadata, ISRC/credits, and high-res 16:9 + 9:16 assets are ready in one folder.`,
    },
    {
      id: "day-6",
      day: "Day -6",
      task: "Publish release landing page & test CTA link",
      detail: "Export your NightReel HTML page and confirm mobile layout + streaming/trailer URL redirect cleanly.",
    },
    {
      id: "day-5",
      day: "Day -5",
      task: isMusic ? "Send press kit to 10 indie blogs & playlist curators" : "Send private screener & press bio to indie film newsletters",
      detail: "Lead with your 2-sentence pitch, press bio, and release date embargo.",
    },
    {
      id: "day-4",
      day: "Day -4",
      task: "Post behind-the-scenes studio / set teaser",
      detail: `Share a 15-second raw process clip highlighting the ${vibe} aesthetic on Instagram Reels and YouTube Shorts.`,
    },
    {
      id: "day-3",
      day: "Day -3",
      task: "Schedule X thread & community countdown reminder",
      detail: "Pin the launch post with your release page link so curious followers can bookmark it.",
    },
    {
      id: "day-1",
      day: "Day -1",
      task: "24-hour final call to close supporters & email list",
      detail: "Remind fans and collaborators to turn on premiere notifications for tomorrow's drop.",
    },
    {
      id: "day-0",
      day: "Release Day",
      task: `Go live with "${title}" & reply to every early comment`,
      detail: "Publish Instagram, X, and YouTube posts within the first 2 hours to build early momentum.",
    },
  ];

  return {
    tagline,
    pressBio,
    accentColor: isMusic ? "#F59E0B" : "#38BDF8",
    socialPosts,
    launchChecklist,
  };
}

/**
 * Validates and normalizes parsed JSON from Gemini against our strict UI contract.
 * Falls back field-by-field to deterministic defaults so partial model outputs never crash.
 */
export function sanitizeGeneratedKit(
  raw: unknown,
  input: CreatorInput
): GeneratedKit {
  const fallback = buildDemoFallbackKit(input);
  if (typeof raw !== "object" || raw === null) {
    return fallback;
  }

  const obj = raw as Record<string, unknown>;

  const tagline = cleanText(obj.tagline, 180) || fallback.tagline;
  const pressBio = cleanMultilineText(obj.pressBio, 1400) || fallback.pressBio;
  const accentColor = sanitizeHexColor(obj.accentColor, input.releaseType);

  const rawPosts = Array.isArray(obj.socialPosts) ? obj.socialPosts : [];
  const socialPosts: SocialPost[] = EXPECTED_PLATFORMS.map((expectedPlatform, index) => {
    const candidate =
      rawPosts.find(
        (item) =>
          typeof item === "object" &&
          item !== null &&
          normalizePlatform((item as Record<string, unknown>).platform, expectedPlatform) ===
            expectedPlatform
      ) ?? rawPosts[index];

    if (typeof candidate !== "object" || candidate === null) {
      return fallback.socialPosts[index];
    }

    const postObj = candidate as Record<string, unknown>;
    const hashtags = Array.isArray(postObj.hashtags)
      ? postObj.hashtags
          .map((tag) => cleanText(tag, 32))
          .filter(Boolean)
          .map((tag) => (tag.startsWith("#") ? tag : `#${tag.replace(/^#+/, "")}`))
          .slice(0, 5)
      : fallback.socialPosts[index].hashtags;

    return {
      platform: expectedPlatform,
      angle: cleanText(postObj.angle, 80) || fallback.socialPosts[index].angle,
      copy: cleanMultilineText(postObj.copy, 800) || fallback.socialPosts[index].copy,
      hashtags: hashtags.length > 0 ? hashtags : fallback.socialPosts[index].hashtags,
    };
  });

  const rawChecklist = Array.isArray(obj.launchChecklist) ? obj.launchChecklist : [];
  const launchChecklist: ChecklistItem[] = fallback.launchChecklist.map((fbItem, index) => {
    const candidate = rawChecklist[index];
    if (typeof candidate !== "object" || candidate === null) {
      return fbItem;
    }
    const itemObj = candidate as Record<string, unknown>;
    return {
      id: fbItem.id,
      day: cleanText(itemObj.day, 24) || fbItem.day,
      task: cleanText(itemObj.task, 140) || fbItem.task,
      detail: cleanText(itemObj.detail, 260) || fbItem.detail,
    };
  });

  return {
    tagline,
    pressBio,
    accentColor,
    socialPosts,
    launchChecklist,
  };
}

/**
 * Escapes HTML special characters to prevent XSS in downloaded standalone HTML exports.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
