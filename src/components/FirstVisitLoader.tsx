import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AGENCY_NAME } from "@/data/content";

const STORAGE_KEY = "agency_intro_seen_v1";
const COUNT_DURATION_MS = 700;

export function FirstVisitLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return window.sessionStorage.getItem(STORAGE_KEY) !== "1";
  });
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible || prefersReducedMotion) {
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      }
      setVisible(false);
      return;
    }

    window.sessionStorage.setItem(STORAGE_KEY, "1");
    let rafId = 0;
    let closeTimer = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / COUNT_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - ratio, 2.4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        closeTimer = window.setTimeout(dismiss, 80);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(closeTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [prefersReducedMotion, visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Loading ${AGENCY_NAME}`}
          data-surface="dark"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-blue-950 p-6 text-white sm:p-10"
        >
          {/* Ambient radial glow + faint grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 50% 85%, color-mix(in srgb, var(--color-brand-blue) 45%, transparent) 0%, transparent 72%)",
            }}
          />
          <div
            aria-hidden="true"
            className="gradient-grid-overlay pointer-events-none absolute inset-0 -z-10"
          />

          <div className="flex items-center justify-between border-b border-line-dark pb-4">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.08em]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 bg-brand-blue"
              />
              <span>{AGENCY_NAME}</span>
            </span>

            <button
              type="button"
              onClick={dismiss}
              className="rounded-xs border border-line-dark px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-blue-300 transition-colors hover:border-brand-blue hover:text-white cursor-pointer"
            >
              [ skip ]
            </button>
          </div>

          <div className="my-auto flex flex-col items-start justify-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-blue-300">
              [ initializing system ]
            </span>
            <p className="mt-4 font-dot text-7xl leading-none tabular-nums text-white sm:text-9xl">
              {String(progress).padStart(3, "0")}
            </p>
          </div>

          <div className="border-t border-line-dark pt-4">
            <div className="h-px w-full bg-line-dark">
              <div
                className="h-full bg-brand-blue transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
