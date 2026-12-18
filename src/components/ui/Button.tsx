import clsx from "clsx";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "soft";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-on-primary shadow-soft hover:bg-brand-strong",
  outline: "border border-line bg-card text-fg hover:border-primary hover:text-primary",
  soft: "bg-primary-soft text-primary hover:bg-brand hover:text-on-primary",
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
  external?: boolean;
};

export function ButtonLink({ variant = "primary", className, children, external, ...rest }: Props) {
  return (
    <a
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={clsx(
        "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
        styles[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
