import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SurfaceTone = "light" | "dark";

interface SectionLabelProps {
  children: ReactNode;
  index?: string;
  tone?: SurfaceTone;
  className?: string;
}

export function SectionLabel({
  children,
  index,
  tone = "light",
  className,
}: SectionLabelProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.08em]",
        isDark ? "text-blue-300" : "text-ink/70",
        className,
      )}
    >
      {index ? (
        <span
          className={cn(
            "inline-flex items-center border px-1.5 py-0.5 text-[11px]",
            isDark
              ? "border-line-dark text-white"
              : "border-line-light text-ink",
          )}
        >
          {index}
        </span>
      ) : null}
      <span>[ {children} ]</span>
    </div>
  );
}
