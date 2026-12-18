"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Images, PlayCircle } from "lucide-react";
import clsx from "clsx";
import type { SocialKey } from "@/lib/site";
import type { ParsedVideo } from "@/lib/video";
import { GalleryGrid, type GalleryItem } from "./GalleryGrid";
import { VideoCard } from "./VideoCard";
import { socialIcons } from "./ui/icons";

type Tab = "videos" | "photos";

type Channel = { key: SocialKey; label: string; handle: string; href: string };

const channelStyle: Record<SocialKey, { bg: string; cta: string }> = {
  youtube: { bg: "bg-[#FF0000]", cta: "Watch on YouTube" },
  facebook: { bg: "bg-[#1877F2]", cta: "Watch on Facebook" },
  tiktok: { bg: "bg-black dark:bg-white/10", cta: "Watch on TikTok" },
  instagram: { bg: "bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5]", cta: "See reels on Instagram" },
};

export function GalleryTabs({
  photos,
  videos,
  channels,
  fallbackThumb,
}: {
  photos: GalleryItem[];
  videos: ParsedVideo[];
  channels: Channel[];
  fallbackThumb?: string;
}) {
  const [tab, setTab] = useState<Tab>(videos.length > 0 ? "videos" : "photos");

  const tabs = [
    { id: "videos" as const, label: "Videos", count: videos.length, icon: PlayCircle },
    { id: "photos" as const, label: "Photos", count: photos.length, icon: Images },
  ];

  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Gallery" className="flex w-full rounded-full border border-line bg-card p-1 shadow-soft sm:inline-flex sm:w-auto">
        {tabs.map(({ id, label, count, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={clsx(
              "relative flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:flex-none",
              tab === id ? "text-on-primary" : "text-muted hover:text-fg",
            )}
          >
            {tab === id && (
              <motion.span
                layoutId="gallery-pill"
                className="absolute inset-0 rounded-full bg-brand"
                transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
              />
            )}
            <Icon className="relative h-4 w-4" />
            <span className="relative">{label}</span>
            {count > 0 && (
              <span
                className={clsx(
                  "relative rounded-full px-1.5 text-xs",
                  tab === id ? "bg-on-primary/20" : "bg-soft",
                )}
              >
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          role="tabpanel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          {tab === "photos" ? (
            <GalleryGrid items={photos} />
          ) : videos.length > 0 ? (
            <>
              {/* Swipeable row on phones, grid from tablet up */}
              <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:items-start md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
                {videos.map((v) => (
                  <div
                    key={v.url}
                    className={clsx(
                      "shrink-0 snap-center md:w-auto",
                      v.vertical ? "w-[68%] sm:w-[45%]" : "w-[86%] sm:w-[70%]",
                    )}
                  >
                    <VideoCard video={v} fallbackThumb={fallbackThumb} />
                  </div>
                ))}
              </div>
              {videos.length > 1 && (
                <p className="mt-2 text-center text-xs text-muted md:hidden">Swipe to see more videos →</p>
              )}
            </>
          ) : (
            <div className="mt-8">
              <p className="mb-5 text-muted">Watch Ruwan&apos;s latest lessons, tips and seminar clips on his channels.</p>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {channels.map((c) => {
                  const Icon = socialIcons[c.key];
                  const style = channelStyle[c.key];
                  return (
                    <a
                      key={c.key}
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col rounded-3xl border border-line bg-card p-4 shadow-soft transition hover:-translate-y-1 hover:border-primary hover:shadow-lift sm:p-6"
                    >
                      <span className={clsx("grid h-12 w-12 place-items-center rounded-2xl text-white", style.bg)}>
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="mt-4 font-heading font-bold text-fg">{c.label}</span>
                      <span className="mt-0.5 truncate text-sm text-muted">{c.handle}</span>
                      <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary">
                        <span className="sm:hidden">Watch</span>
                        <span className="hidden sm:inline">{style.cta}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
