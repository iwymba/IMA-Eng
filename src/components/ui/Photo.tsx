import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import clsx from "clsx";

const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

/** Finds /public/images/<name>.<ext> and returns its public URL, or null. */
export function resolvePhoto(name: string): string | null {
  for (const ext of EXTENSIONS) {
    const rel = `/images/${name}${ext}`;
    try {
      if (fs.existsSync(path.join(process.cwd(), "public", rel))) return rel;
    } catch {
      /* ignore */
    }
  }
  return null;
}

type PhotoProps = {
  name: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Focal point of the image, e.g. "50% 20%" keeps faces in frame. */
  position?: string;
  /** "contain" shows the whole image (posters); default "cover" fills the frame. */
  fit?: "cover" | "contain";
};

/**
 * Server component: renders the photo if it exists in /public/images,
 * otherwise a soft placeholder so the layout never breaks.
 */
export function Photo({
  name,
  alt,
  className,
  imgClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  position = "50% 25%",
  fit = "cover",
}: PhotoProps) {
  const src = resolvePhoto(name);

  return (
    <div className={clsx("relative overflow-hidden bg-card-2", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          quality={85}
          className={clsx(fit === "contain" ? "object-contain" : "object-cover", imgClassName)}
          style={{ objectPosition: position }}
        />
      ) : (
        <Placeholder name={name} alt={alt} />
      )}
    </div>
  );
}

function Placeholder({ name, alt }: { name: string; alt: string }) {
  const isDev = process.env.NODE_ENV !== "production";
  return (
    <div role="img" aria-label={alt} className="absolute inset-0 bg-gradient-to-br from-primary-soft via-card-2 to-soft">
      <svg
        viewBox="0 0 200 250"
        className="absolute inset-x-0 bottom-0 mx-auto h-[80%] w-auto text-primary/15"
        aria-hidden
      >
        <circle cx="100" cy="78" r="40" fill="currentColor" />
        <path d="M20 250c0-56 36-96 80-96s80 40 80 96z" fill="currentColor" />
      </svg>
      {isDev && (
        <span className="absolute top-3 left-3 rounded-md bg-fg/70 px-2 py-1 font-mono text-[10px] text-bg">
          add /public/images/{name}.jpg
        </span>
      )}
    </div>
  );
}
