import { photos, site, socials, videos } from "@/lib/site";
import { parseVideo, type ParsedVideo } from "@/lib/video";
import { resolvePhoto } from "./ui/Photo";
import { SectionHeading } from "./ui/SectionHeading";
import type { GalleryItem } from "./GalleryGrid";
import { GalleryTabs } from "./GalleryTabs";

export function Gallery() {
  // Only photos that actually exist in /public/images are shown.
  const items: GalleryItem[] = photos.gallery.flatMap((g) => {
    const src = resolvePhoto(g.file);
    if (!src) return [];
    return [
      {
        src,
        caption: g.caption,
        alt: `${site.tutor}: ${g.caption}`,
        span: "span" in g ? g.span : undefined,
        position: "position" in g ? g.position : undefined,
      },
    ];
  });

  // Links that can't be recognised are skipped instead of showing a broken player.
  const parsed: ParsedVideo[] = videos.flatMap((v) => {
    const p = parseVideo(v);
    return p ? [p] : [];
  });

  // Facebook / TikTok don't offer public thumbnails, so use his photo behind the play button.
  const fallbackThumb = resolvePhoto(photos.about) ?? undefined;

  // Put video-first channels first in the fallback list.
  const order = ["youtube", "facebook", "tiktok", "instagram"];
  const channels = [...socials].sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));

  return (
    <section id="gallery" className="bg-bg py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="On screen and in class"
          intro="Watch his lessons and seminar clips, or tap any photo to view it full screen."
        />
        <GalleryTabs photos={items} videos={parsed} channels={channels} fallbackThumb={fallbackThumb} />
      </div>
    </section>
  );
}
