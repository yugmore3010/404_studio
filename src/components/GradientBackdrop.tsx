import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type GradientVariant = "hero" | "section" | "cta";

interface GradientBackdropProps {
  variant?: GradientVariant;
  children?: ReactNode;
  className?: string;
  id?: string;
}

const VARIANT_CLASSES: Record<
  GradientVariant,
  {
    primaryGlow: string;
    secondaryGlow: string;
    gridOpacity: string;
  }
> = {
  hero: {
    primaryGlow:
      "bottom-[-28%] left-1/2 -translate-x-1/2 w-[135%] max-w-[1600px] h-[95%] opacity-95",
    secondaryGlow:
      "bottom-[-15%] left-[58%] -translate-x-1/2 w-[85%] max-w-[1000px] h-[65%] opacity-60",
    gridOpacity: "opacity-100",
  },
  section: {
    primaryGlow:
      "bottom-[-45%] left-1/2 -translate-x-1/2 w-[120%] max-w-[1400px] h-[85%] opacity-75",
    secondaryGlow:
      "top-[-25%] right-[-10%] w-[70%] max-w-[820px] h-[60%] opacity-35",
    gridOpacity: "opacity-75",
  },
  cta: {
    primaryGlow:
      "bottom-[-35%] left-1/2 -translate-x-1/2 w-[110%] max-w-[1300px] h-[100%] opacity-100",
    secondaryGlow:
      "bottom-[-10%] left-[42%] -translate-x-1/2 w-[65%] max-w-[760px] h-[65%] opacity-55",
    gridOpacity: "opacity-90",
  },
};

export function GradientBackdrop({
  variant = "hero",
  children,
  className,
  id,
}: GradientBackdropProps) {
  const noiseFilterId = useId();
  const styles = VARIANT_CLASSES[variant];

  return (
    <div
      id={id}
      data-surface="dark"
      className={cn(
        "relative isolate overflow-hidden bg-blue-950 text-white",
        className,
      )}
    >
      {/* Atmospheric glowing bulb layers (pure CSS using theme tokens) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Deep ambient base radial */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 50% 100%, color-mix(in srgb, var(--color-blue-900) 72%, transparent) 0%, transparent 72%)",
          }}
        />

        {/* Primary glowing brand-blue core */}
        <div
          className={cn("gradient-glow-primary absolute", styles.primaryGlow)}
          style={{
            background:
              "radial-gradient(ellipse 55% 58% at 50% 72%, var(--color-brand-blue) 0%, color-mix(in srgb, var(--color-blue-700) 68%, transparent) 38%, color-mix(in srgb, var(--color-blue-900) 35%, transparent) 64%, transparent 80%)",
            filter: "blur(42px)",
          }}
        />

        {/* Softer secondary blue-300 highlight */}
        <div
          className={cn(
            "gradient-glow-secondary absolute",
            styles.secondaryGlow,
          )}
          style={{
            background:
              "radial-gradient(circle at 50% 55%, color-mix(in srgb, var(--color-blue-300) 58%, transparent) 0%, color-mix(in srgb, var(--color-brand-blue) 22%, transparent) 45%, transparent 74%)",
            filter: "blur(56px)",
          }}
        />

        {/* Faint 1px grid pattern fading toward edges */}
        <div
          className={cn(
            "gradient-grid-overlay absolute inset-0",
            styles.gridOpacity,
          )}
        />

        {/* 4% SVG film-grain noise overlay */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.04] mix-blend-overlay"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id={noiseFilterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter={`url(#${noiseFilterId})`} />
        </svg>
      </div>

      {children}
    </div>
  );
}
