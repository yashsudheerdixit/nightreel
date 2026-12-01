"use client";

import { useState } from "react";
import { Check, CheckSquare, Copy, Square } from "lucide-react";
import type { GeneratedKit, SocialPost } from "@/types/release";

interface PromoKitPanelProps {
  kit: GeneratedKit;
  completedChecklistIds: string[];
  onToggleChecklist: (id: string) => void;
}

export function PromoKitPanel({
  kit,
  completedChecklistIds,
  onToggleChecklist,
}: PromoKitPanelProps) {
  const [copiedPlatform, setCopiedPlatform] = useState<string | null>(null);

  async function handleCopyPost(post: SocialPost) {
    const fullText = `${post.copy}\n\n${post.hashtags.join(" ")}`.trim();
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedPlatform(post.platform);
      window.setTimeout(() => {
        setCopiedPlatform((prev) => (prev === post.platform ? null : prev));
      }, 2000);
    } catch {
      setCopiedPlatform(null);
    }
  }

  const completedCount = kit.launchChecklist.filter((item) =>
    completedChecklistIds.includes(item.id)
  ).length;
  const totalCount = kit.launchChecklist.length;
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Social Posts Section */}
      <section aria-label="Social Media Posts" className="space-y-3">
        <div>
          <h2 className="text-sm font-semibold tracking-[-0.01em] text-[#f5f5f7]">
            Platform-Ready Social Copy
          </h2>
          <p className="text-xs text-zinc-400">
            Tailored launch posts for Instagram, X, and YouTube.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5">
          {kit.socialPosts.map((post) => {
            const isCopied = copiedPlatform === post.platform;
            return (
              <article
                key={post.platform}
                className="apple-glass rounded-[22px] border border-white/[0.08] p-5 transition duration-200 hover:border-white/20"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold text-black"
                      style={{ backgroundColor: kit.accentColor }}
                    >
                      {post.platform}
                    </span>
                    <span className="text-xs text-zinc-400">{post.angle}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyPost(post)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-zinc-200 transition duration-200 hover:border-white/20 hover:bg-white/[0.12]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-200">
                  {post.copy}
                </p>

                {post.hashtags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {post.hashtags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 7-Day Launch Checklist Section */}
      <section
        aria-label="7-Day Launch Checklist"
        className="apple-glass rounded-[24px] border border-white/[0.08] p-5 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold tracking-[-0.01em] text-[#f5f5f7]">
              7-Day Launch Countdown Checklist
            </h2>
            <p className="text-xs text-zinc-400">
              Track your rollout tasks. Progress saves automatically.
            </p>
          </div>
          <span className="text-xs font-medium tabular-nums text-zinc-300">
            {completedCount}/{totalCount} done ({progressPercent}%)
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: kit.accentColor,
            }}
          />
        </div>

        <ul className="space-y-2.5">
          {kit.launchChecklist.map((item) => {
            const checked = completedChecklistIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => onToggleChecklist(item.id)}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition duration-200 ${
                    checked
                      ? "border-white/[0.05] bg-white/[0.02] opacity-65"
                      : "border-white/[0.08] bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                  }`}
                >
                  {checked ? (
                    <CheckSquare
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: kit.accentColor }}
                    />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-200">
                        {item.day}
                      </span>
                      <span
                        className={`text-sm font-medium ${
                          checked ? "text-zinc-400 line-through" : "text-[#f5f5f7]"
                        }`}
                      >
                        {item.task}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
