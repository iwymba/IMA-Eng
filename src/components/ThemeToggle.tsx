"use client";

import { Moon, Sun } from "lucide-react";
import clsx from "clsx";

/** Light / dark switch. Icons swap via CSS, so there is no hydration mismatch. */
export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* private mode */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Light / dark mode"
      className={clsx(
        "grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-fg transition hover:border-primary hover:text-primary",
        className,
      )}
    >
      <Moon className="h-[18px] w-[18px] dark:hidden" />
      <Sun className="hidden h-[18px] w-[18px] dark:block" />
    </button>
  );
}
