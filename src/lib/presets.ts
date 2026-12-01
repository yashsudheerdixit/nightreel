import type { CreatorInput } from "@/types/release";

/**
 * Returns an ISO date string (YYYY-MM-DD) offset from today so sample
 * presets always demonstrate a live future countdown.
 */
function getFutureDate(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export interface SamplePreset {
  id: string;
  label: string;
  badge: string;
  input: CreatorInput;
}

export function getSamplePresets(): SamplePreset[] {
  return [
    {
      id: "indie-lofi-single",
      label: "Indie Lo-Fi Single",
      badge: "Music",
      input: {
        releaseType: "music",
        title: "2:14 AM at Shibuya Crossing",
        pitch:
          "Recorded on a dusty four-track cassette deck during a rainy winter layover in Tokyo. Warm analog keys, vinyl crackle, and bittersweet guitar loops built for late-night drives.",
        vibe: "Indie Lo-Fi / Analog Chillhop",
        releaseDate: getFutureDate(12),
        mediaUrl: "https://open.spotify.com",
      },
    },
    {
      id: "scifi-short-film",
      label: "Sci-Fi Short Film",
      badge: "Film",
      input: {
        releaseType: "film",
        title: "GLASS ORBIT",
        pitch:
          "An isolated orbital archivist discovers a corrupted transmission from a moon colony that vanished thirty years ago. Shot on anamorphic lenses with practical miniatures and an ambient modular synth score.",
        vibe: "Atmospheric Sci-Fi / Slow-Burn Thriller",
        releaseDate: getFutureDate(18),
        mediaUrl: "https://vimeo.com",
      },
    },
  ];
}
