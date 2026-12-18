import type { Video } from "./site";

export type Platform = "youtube" | "facebook" | "tiktok";

export type ParsedVideo = Video & {
  platform: Platform;
  /** iframe src, loaded only after the visitor taps play */
  embed: string;
  /** thumbnail, when the platform offers a public one (YouTube only) */
  thumb?: string;
};

function youtubeId(url: URL) {
  if (url.hostname === "youtu.be") return url.pathname.slice(1).split("/")[0];
  const v = url.searchParams.get("v");
  if (v) return v;
  const m = url.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{6,})/);
  return m?.[1];
}

/** Turns a pasted YouTube / Facebook / TikTok link into embed data. Returns null for links it can't play. */
export function parseVideo(video: Video): ParsedVideo | null {
  let url: URL;
  try {
    url = new URL(video.url.trim());
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\.|^m\./, "");

  if (host === "youtube.com" || host === "youtu.be" || host === "youtube-nocookie.com") {
    const id = youtubeId(url);
    if (!id) return null;
    return {
      ...video,
      vertical: video.vertical ?? url.pathname.startsWith("/shorts/"),
      platform: "youtube",
      embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`,
      thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  }

  if (host === "facebook.com" || host === "fb.watch") {
    const vertical = video.vertical ?? url.pathname.includes("/reel");
    return {
      ...video,
      vertical,
      platform: "facebook",
      embed: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(video.url.trim())}&show_text=false&autoplay=true&width=${vertical ? 360 : 640}`,
    };
  }

  if (host === "tiktok.com") {
    const id = url.pathname.match(/\/video\/(\d+)/)?.[1];
    if (!id) return null;
    return {
      ...video,
      vertical: true,
      platform: "tiktok",
      embed: `https://www.tiktok.com/player/v1/${id}?autoplay=1&rel=0`,
    };
  }

  return null;
}
