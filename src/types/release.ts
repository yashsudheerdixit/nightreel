export type ReleaseType = "music" | "film";

export type SocialPlatform = "Instagram" | "X" | "YouTube";

export type GenerationSource = "gemini" | "groq" | "demo-fallback";

export interface CreatorInput {
  releaseType: ReleaseType;
  title: string;
  pitch: string;
  vibe: string;
  releaseDate: string; // YYYY-MM-DD
  mediaUrl: string;
}

export interface SocialPost {
  platform: SocialPlatform;
  angle: string;
  copy: string;
  hashtags: string[];
}

export interface ChecklistItem {
  id: string;
  day: string;
  task: string;
  detail: string;
}

export interface GeneratedKit {
  tagline: string;
  pressBio: string;
  accentColor: string;
  socialPosts: SocialPost[];
  launchChecklist: ChecklistItem[];
}

export interface ApiGenerateResponse {
  kit: GeneratedKit;
  source: GenerationSource;
  notice?: string;
}

export interface StudioProjectState {
  input: CreatorInput;
  kit: GeneratedKit;
  completedChecklistIds: string[];
  source: GenerationSource;
  notice?: string;
  updatedAt: string;
}
