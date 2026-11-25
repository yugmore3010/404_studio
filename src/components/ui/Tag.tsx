import { type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { SurfaceTone } from "./SectionLabel";

export type TagVariant = "bracket" | "outline" | "solid";

interface TagProps {
  children: ReactNode;
  variant?: TagVariant;
  tone?: SurfaceTone;
  className?: string;
}

export function Tag({
  children,
  variant = "outline",
  tone = "light",
  className,
}: TagProps) {
  const isDark = tone === "dark";

  if (variant === "bracket") {
    return (
      <span
        className={cn(
          "inline-flex items-center font-mono text-[11px] uppercase tracking-[0.08em]",
          isDark ? "text-blue-300" : "text-brand-blue",
          className,
        )}
      >
        [ {children} ]
      </span>
    );
  }

  if (variant === "solid") {
    return (
      <span
        className={cn(
          "inline-flex items-center rounded-xs px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em]",
          isDark
            ? "border border-blue-700 bg-blue-900/75 text-blue-100"
            : "bg-blue-100 text-blue-900",
          className,
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xs border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em]",
        isDark
          ? "border-line-dark text-white/85"
          : "border-line-light text-ink/80",
        className,
      )}
    >
      {children}
    </span>
  );
}
