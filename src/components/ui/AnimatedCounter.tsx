import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  padZero?: boolean;
  durationMs?: number;
  className?: string;
}

/**
 * Counts smoothly from 0 to `target` once when scrolled into view.
 * Reserves the final string's exact width to prevent layout shift and
 * renders statically when prefers-reduced-motion is active.
 */
export function AnimatedCounter({
  target,
  suffix = "",
  padZero = false,
  durationMs = 1100,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(
    prefersReducedMotion ? target : 0,
  );

  const formatValue = (value: number): string => {
    const rounded = Math.round(value);
    const formatted = padZero && rounded < 10 ? `0${rounded}` : String(rounded);
    return `${formatted}${suffix}`;
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }
    if (!inView) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [durationMs, inView, prefersReducedMotion, target]);

  const finalText = formatValue(target);
  const currentText = prefersReducedMotion ? finalText : formatValue(displayValue);

  return (
    <span
      ref={ref}
      className={cn("inline-grid tabular-nums", className)}
    >
      {/* Reserve final text width to prevent horizontal layout shift */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {finalText}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {currentText}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}
