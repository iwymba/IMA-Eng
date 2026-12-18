"use client";

import Image from "next/image";
import clsx from "clsx";
import { motion } from "motion/react";
import { Expand } from "lucide-react";
import { useState } from "react";
import { Lightbox, type LightboxItem } from "./ui/Lightbox";

export type GalleryItem = LightboxItem & { span?: "tall" | "wide"; position?: string };

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="mt-8 grid grid-flow-dense auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[250px] sm:gap-4 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.button
            key={item.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`View photo: ${item.caption}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className={clsx(
              "group relative overflow-hidden rounded-3xl border border-line bg-card-2 text-left shadow-soft outline-none focus-visible:ring-4 focus-visible:ring-primary/40",
              item.span === "tall" && "row-span-2",
              item.span === "wide" && "col-span-2",
            )}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes={item.span === "wide" ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
              className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
              style={{ objectPosition: item.position ?? "50% 25%" }}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/0 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="absolute top-3 right-3 grid h-9 w-9 scale-90 place-items-center rounded-full bg-white/90 text-slate-900 opacity-100 shadow-soft transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 sm:opacity-0">
              <Expand className="h-4 w-4" />
            </span>
            <span className="absolute right-4 bottom-4 left-4 translate-y-1 text-sm font-semibold text-white drop-shadow transition-transform duration-500 group-hover:translate-y-0 sm:text-base">
              {item.caption}
            </span>
          </motion.button>
        ))}
      </div>

      <Lightbox items={items} index={open} onChange={setOpen} />
    </>
  );
}
