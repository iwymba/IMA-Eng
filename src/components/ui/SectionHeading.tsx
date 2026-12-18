import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, intro, align = "left", className }: Props) {
  return (
    <Reveal className={clsx("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className="inline-flex items-center rounded-full bg-primary-soft px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-heading text-[1.85rem] font-bold sm:mt-5 sm:text-4xl leading-tight tracking-tight text-balance text-fg lg:text-[2.75rem]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">{intro}</p>}
    </Reveal>
  );
}
