"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  releaseDate: string;
  accentColor: string;
}

interface TimeParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isLive: boolean;
  hasDate: boolean;
}

function computeTimeParts(releaseDate: string): TimeParts {
  if (!releaseDate) {
    return {
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
      isLive: false,
      hasDate: false,
    };
  }

  const target = new Date(`${releaseDate}T00:00:00`).getTime();
  if (Number.isNaN(target)) {
    return {
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
      isLive: false,
      hasDate: false,
    };
  }

  const diff = target - Date.now();
  if (diff <= 0) {
    return {
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
      isLive: true,
      hasDate: true,
    };
  }

  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);

  const pad = (n: number) => String(n).padStart(2, "0");

  return {
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    isLive: false,
    hasDate: true,
  };
}

export function CountdownTimer({
  releaseDate,
  accentColor,
}: CountdownTimerProps) {
  const [mounted, setMounted] = useState(false);
  const [parts, setParts] = useState<TimeParts>(() => ({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
    isLive: false,
    hasDate: Boolean(releaseDate),
  }));

  useEffect(() => {
    setMounted(true);
    setParts(computeTimeParts(releaseDate));

    const timer = window.setInterval(() => {
      setParts(computeTimeParts(releaseDate));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [releaseDate]);

  if (!mounted) {
    return (
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
        <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-400">
          Syncing Countdown...
        </div>
      </div>
    );
  }

  if (!parts.hasDate) {
    return (
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
        <div className="text-xs font-medium uppercase tracking-[0.12em] text-zinc-300">
          Release Date TBA
        </div>
      </div>
    );
  }

  if (parts.isLive) {
    return (
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4">
        <div
          className="text-xs font-semibold uppercase tracking-[0.12em]"
          style={{ color: accentColor }}
        >
          Out Now &bull; Available Everywhere
        </div>
      </div>
    );
  }

  const units = [
    { label: "Days", value: parts.days },
    { label: "Hours", value: parts.hours },
    { label: "Mins", value: parts.minutes },
    { label: "Secs", value: parts.seconds },
  ];

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-zinc-400">
          Launch Countdown
        </span>
        <span className="text-[11px] tabular-nums text-zinc-400">
          {releaseDate}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-xl border border-white/[0.06] bg-black/50 px-2 py-3 text-center shadow-inner"
          >
            <div className="text-xl font-semibold tracking-tight tabular-nums text-[#f5f5f7] sm:text-2xl">
              {unit.value}
            </div>
            <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-zinc-500">
              {unit.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
