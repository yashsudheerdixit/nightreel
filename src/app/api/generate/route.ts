import { NextResponse } from "next/server";
import type { ApiGenerateResponse, CreatorInput, GeneratedKit } from "@/types/release";
import {
  buildDemoFallbackKit,
  sanitizeCreatorInput,
  sanitizeGeneratedKit,
} from "@/lib/sanitize";

const GEMINI_MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"] as const;
const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS = ["openai/gpt-oss-20b", "qwen/qwen3.8-27b"] as const;

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    tagline: { type: "STRING" },
    pressBio: { type: "STRING" },
    accentColor: { type: "STRING" },
    socialPosts: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          platform: { type: "STRING", enum: ["Instagram", "X", "YouTube"] },
          angle: { type: "STRING" },
          copy: { type: "STRING" },
          hashtags: { type: "ARRAY", items: { type: "STRING" } },
        },
        required: ["platform", "angle", "copy", "hashtags"],
      },
    },
    launchChecklist: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          day: { type: "STRING" },
          task: { type: "STRING" },
          detail: { type: "STRING" },
        },
        required: ["day", "task", "detail"],
      },
    },
  },
  required: [
    "tagline",
    "pressBio",
    "accentColor",
    "socialPosts",
    "launchChecklist",
  ],
};

function buildPrompt(input: CreatorInput): string {
  const medium =
    input.releaseType === "music"
      ? "independent music release"
      : "independent film / short film release";

  return [
    `You are an elite creative director and music/film publicist.`,
    `Generate a launch release page copy and 7-day promo kit for this ${medium}.`,
    ``,
    `Project Details:`,
    `- Release Type: ${input.releaseType === "music" ? "Music Release" : "Film / Short Release"}`,
    `- Title: ${input.title}`,
    `- Pitch: ${input.pitch}`,
    `- Vibe / Genre: ${input.vibe || "Independent"}`,
    `- Release Date: ${input.releaseDate || "Upcoming"}`,
    `- Streaming / Trailer URL: ${input.mediaUrl || "Not provided yet"}`,
    ``,
    `Return a single JSON object with these exact keys:`,
    `1. "tagline": string (8-16 words, punchy editorial hero tagline).`,
    `2. "pressBio": string (two crisp paragraphs totaling ~75-120 words separated by \\n\\n).`,
    `3. "accentColor": string (a dark-mode-friendly vibrant hex color like "#F59E0B" or "#38BDF8").`,
    `4. "socialPosts": array of 3 objects for "Instagram", "X", and "YouTube", each with { "platform", "angle", "copy", "hashtags": string[] }.`,
    `5. "launchChecklist": array of 7 objects for "Day -7", "Day -6", "Day -5", "Day -4", "Day -3", "Day -1", "Release Day", each with { "day", "task", "detail" }.`,
    ``,
    `Return valid JSON only.`,
  ].join("\n");
}

function extractJsonText(rawText: string): unknown {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  const jsonSlice = fenced ? fenced[1] : trimmed;
  return JSON.parse(jsonSlice);
}

async function tryGeminiGeneration(
  apiKey: string,
  input: CreatorInput
): Promise<{ kit?: GeneratedKit; failureReason?: string }> {
  let lastReason = "Gemini request failed";

  for (const model of GEMINI_MODELS) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: buildPrompt(input) }],
            },
          ],
          generationConfig: {
            temperature: 0.8,
            responseMimeType: "application/json",
            responseSchema: RESPONSE_SCHEMA,
          },
        }),
        signal: AbortSignal.timeout(16000),
      });

      if (!response.ok) {
        lastReason =
          response.status === 429
            ? `Gemini (${model}) rate limit reached`
            : `Gemini (${model}) returned status ${response.status}`;
        if (response.status === 404 || response.status === 429 || response.status >= 500) {
          continue;
        }
        return { failureReason: lastReason };
      }

      const data = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        lastReason = `Gemini (${model}) returned an empty response`;
        continue;
      }

      const parsed = extractJsonText(rawText);
      return { kit: sanitizeGeneratedKit(parsed, input) };
    } catch {
      lastReason = `Gemini (${model}) timed out or returned invalid JSON`;
    }
  }

  return { failureReason: lastReason };
}

async function tryGroqGeneration(
  apiKey: string,
  input: CreatorInput
): Promise<{ kit?: GeneratedKit; failureReason?: string }> {
  let lastReason = "Groq fallback failed";

  for (const model of GROQ_MODELS) {
    try {
      const response = await fetch(GROQ_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.75,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content:
                "You output strictly valid JSON objects matching the requested schema.",
            },
            {
              role: "user",
              content: buildPrompt(input),
            },
          ],
        }),
        signal: AbortSignal.timeout(16000),
      });

      if (!response.ok) {
        lastReason = `Groq (${model}) returned status ${response.status}`;
        if (
          response.status === 404 ||
          response.status === 429 ||
          response.status >= 500
        ) {
          continue;
        }
        return { failureReason: lastReason };
      }

      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const rawText = data.choices?.[0]?.message?.content;
      if (!rawText) {
        lastReason = `Groq (${model}) returned an empty response`;
        continue;
      }

      const parsed = extractJsonText(rawText);
      return { kit: sanitizeGeneratedKit(parsed, input) };
    } catch {
      lastReason = `Groq (${model}) timed out or returned invalid JSON`;
    }
  }

  return { failureReason: lastReason };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const input = sanitizeCreatorInput(body);
  if (!input.title || !input.pitch) {
    return NextResponse.json(
      { error: "Project Title and 2-sentence pitch are required." },
      { status: 400 }
    );
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim() || "";
  const groqKey = process.env.GROQ_API_KEY?.trim() || "";
  const failureNotes: string[] = [];

  if (geminiKey) {
    const geminiResult = await tryGeminiGeneration(geminiKey, input);
    if (geminiResult.kit) {
      const payload: ApiGenerateResponse = {
        kit: geminiResult.kit,
        source: "gemini",
      };
      return NextResponse.json(payload);
    }
    if (geminiResult.failureReason) {
      failureNotes.push(geminiResult.failureReason);
    }
  }

  if (groqKey) {
    const groqResult = await tryGroqGeneration(groqKey, input);
    if (groqResult.kit) {
      const payload: ApiGenerateResponse = {
        kit: groqResult.kit,
        source: "groq",
        notice:
          failureNotes.length > 0
            ? `${failureNotes[0]} — switched automatically to the Groq fallback provider.`
            : "Generated using the Groq fallback provider.",
      };
      return NextResponse.json(payload);
    }
    if (groqResult.failureReason) {
      failureNotes.push(groqResult.failureReason);
    }
  }

  const notice =
    failureNotes.length > 0
      ? `${failureNotes.join("; ")} — loaded a structured demo fallback kit.`
      : "Server AI key is not configured yet — showing a tailored demo kit so you can explore the full NightReel experience.";

  const payload: ApiGenerateResponse = {
    kit: buildDemoFallbackKit(input),
    source: "demo-fallback",
    notice,
  };
  return NextResponse.json(payload);
}
