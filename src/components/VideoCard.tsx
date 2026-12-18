"use client";

import { useState } from "react";
import clsx from "clsx";
import { Play } from "lucide-react";
import type { ParsedVideo, Platform } from "@/lib/video";
import { FacebookIcon, TikTokIcon, YouTubeIcon } from "./ui/icons";

const platformMeta: Record<Platform, { label: string; icon: typeof YouTubeIcon; badge: string }> = {
  youtube: { label: "YouTube", icon: YouTubeIcon, badge: "bg-[#FF0000] text-white" },
  facebook: { label: "Facebook", icon: FacebookIcon, badge: "bg-[#1877F2] text-white" },
  tiktok: { label: "TikTok", icon: TikTokIcon, badge: "bg-black text-white" },
};

/**
 * A "facade": shows a thumbnail + play button and only loads the real player
 * when tapped. Keeps the page light on mobile data.
 */
export function VideoCard({ video, fallbackThumb }: { video: ParsedVideo; fallbackThumb?: string }) {
  const [playing, setPlaying] = useState(false);
  const meta = platformMeta[video.platform];
  const Icon = meta.icon;
  const thumb = video.thumb ?? fallbackThumb;

  return (
    <figure className="overflow-hidden rounded-3xl border border-line bg-card shadow-soft">
      <div className={clsx("relative bg-black", video.vertical ? "aspect-[9/16]" : "aspect-video")}>
        {playing ? (
          <iframe
            src={video.embed}
            title={video.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title}`}
            className="group absolute inset-0 h-full w-full outline-none focus-visible:ring-4 focus-visible:ring-primary/50 focus-visible:ring-inset"
          >
            {thumb ? (
              // eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, no need for the image optimiser
              <img
                src={thumb}
                alt=""
                loading="lazy"
                decoding="async"
                className={clsx(
                  "absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                  !video.thumb && "opacity-60 blur-[2px]",
                )}
              />
            ) : (
              <span className="absolute inset-0 bg-gradient-to-br from-brand to-brand-strong" />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
            <span className={clsx("absolute top-3 left-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow", meta.badge)}>
              <Icon className="h-3.5 w-3.5" /> {meta.label}
            </span>
            <span className="absolute top-1/2 left-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-slate-900 shadow-lift transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
              <Play className="ml-1 h-7 w-7 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex items-center justify-between gap-3 px-4 py-3">
        <span className="line-clamp-2 text-sm font-semibold text-fg">{video.title}</span>
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-full px-2 py-1 text-xs font-medium text-muted transition hover:text-primary"
        >
          Open ↗
        </a>
      </figcaption>
    </figure>
  );
}
