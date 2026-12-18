"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import { useState } from "react";
import { Lightbox } from "./ui/Lightbox";
import { TiltCard } from "./ui/TiltCard";

/** A poster that tilts on hover and opens full screen on click. */
export function PosterViewer({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <TiltCard>
        <button
          type="button"
          onClick={() => setOpen(0)}
          aria-label={`View full size: ${caption}`}
          className="group relative block aspect-square w-full overflow-hidden rounded-[2rem] border border-line bg-card p-2 shadow-lift outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
        >
          <span className="relative block h-full w-full overflow-hidden rounded-[1.6rem]">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </span>
          <span className="absolute right-5 bottom-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-slate-900 shadow-soft transition group-hover:bg-white">
            <Expand className="h-4 w-4" /> View poster
          </span>
        </button>
      </TiltCard>
      <Lightbox items={[{ src, alt, caption }]} index={open} onChange={setOpen} />
    </>
  );
}
