import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { SurfaceTone } from "./SectionLabel";

export type BoxPadding = "none" | "sm" | "md" | "lg";

export type BoxGridCols = 1 | 2 | 3 | 4 | "2-3" | "2-4" | "1-5";

interface BoxGridProps {
  children: ReactNode;
  tone?: SurfaceTone;
  cols?: BoxGridCols;
  className?: string;
}

const GRID_COL_CLASSES: Record<BoxGridCols, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  "2-3": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  "2-4": "grid-cols-2 lg:grid-cols-4",
  "1-5": "grid-cols-1 lg:grid-cols-5",
};

export function BoxGrid({
  children,
  tone = "light",
  cols = 3,
  className,
}: BoxGridProps) {
  return (
    <div
      data-tone={tone}
      className={cn("box-grid", GRID_COL_CLASSES[cols], className)}
    >
      {children}
    </div>
  );
}

interface BoxProps {
  children: ReactNode;
  tone?: SurfaceTone;
  padding?: BoxPadding;
  corners?: boolean;
  label?: string;
  index?: string;
  interactive?: boolean;
  to?: string;
  href?: string;
  onClick?: () => void;
  tabIndex?: number;
  className?: string;
  as?: "div" | "article" | "section";
}

const PADDING_CLASSES: Record<BoxPadding, string> = {
  none: "p-0",
  sm: "p-6",
  md: "p-8",
  lg: "p-8 md:p-10",
};

function CornerTicks({
  tone,
  interactive,
}: {
  tone: SurfaceTone;
  interactive: boolean;
}) {
  const tickColor =
    tone === "dark"
      ? cn("bg-white/40", interactive && "group-hover:bg-brand-blue")
      : cn("bg-ink/35", interactive && "group-hover:bg-brand-blue");

  const corners = [
    "top-0 left-0",
    "top-0 right-0",
    "bottom-0 left-0",
    "bottom-0 right-0",
  ] as const;

  return (
    <div aria-hidden="true" className="pointer-events-none">
      {corners.map((pos) => (
        <span key={pos} className={cn("absolute z-10 h-0 w-0", pos)}>
          <span
            className={cn(
              "absolute left-1/2 top-1/2 h-[9px] w-px -translate-x-1/2 -translate-y-1/2 transition-colors duration-200",
              tickColor,
            )}
          />
          <span
            className={cn(
              "absolute left-1/2 top-1/2 h-px w-[9px] -translate-x-1/2 -translate-y-1/2 transition-colors duration-200",
              tickColor,
            )}
          />
        </span>
      ))}
    </div>
  );
}

export function Box({
  children,
  tone = "light",
  padding = "md",
  corners = false,
  label,
  index,
  interactive = false,
  to,
  href,
  onClick,
  tabIndex,
  className,
  as: Component = "div",
}: BoxProps) {
  const isDark = tone === "dark";
  const isInteractive = Boolean(interactive || to || href || onClick);

  const classes = cn(
    "ruled-box group relative flex flex-col justify-between border transition-colors duration-200",
    PADDING_CLASSES[padding],
    isDark ? "border-line-dark text-white" : "border-line-light text-ink",
    isInteractive && "ruled-box-interactive",
    isInteractive &&
      (isDark
        ? "hover:border-brand-blue hover:bg-brand-blue/[0.14]"
        : "hover:border-brand-blue hover:bg-brand-blue/[0.04]"),
    (to || href || onClick) && "cursor-pointer",
    className,
  );

  const hasHeaderMeta = Boolean(label || index || isInteractive);

  const inner = (
    <>
      {corners ? (
        <CornerTicks tone={tone} interactive={isInteractive} />
      ) : null}

      {hasHeaderMeta ? (
        <div className="mb-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {label ? (
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.08em]",
                  isDark ? "text-blue-300" : "text-brand-blue",
                )}
              >
                [ {label} ]
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2.5">
            {index ? (
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.08em]",
                  isDark ? "text-white/50" : "text-ink/50",
                )}
              >
                {index}
              </span>
            ) : null}
            {isInteractive ? (
              <ArrowUpRight
                aria-hidden="true"
                className={cn(
                  "ruled-box-arrow h-4 w-4 shrink-0",
                  isDark ? "text-blue-300" : "text-brand-blue",
                )}
              />
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="flex-1">{children}</div>
    </>
  );

  if (to) {
    return (
      <Link to={to} tabIndex={tabIndex} className={classes}>
        {inner}
      </Link>
    );
  }

  if (href) {
    const isExternal = href.startsWith("http");
    return (
      <a
        href={href}
        tabIndex={tabIndex}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer noopener" : undefined}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        tabIndex={tabIndex}
        onClick={onClick}
        className={cn(classes, "text-left")}
      >
        {inner}
      </button>
    );
  }

  return <Component className={classes}>{inner}</Component>;
}
