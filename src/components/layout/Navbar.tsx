import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { Container } from "./Container";

interface NavbarProps {
  tone?: "dark" | "light";
}

export function Navbar({ tone = "dark" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Escape key & scroll lock for mobile full-screen menu
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isDarkSurface = tone === "dark";

  return (
    <>
      <header
        data-surface={isDarkSurface ? "dark" : "light"}
        className={cn(
          "sticky top-0 z-40 w-full transition-colors duration-200",
          isDarkSurface
            ? scrolled
              ? "border-b border-line-dark bg-blue-950/85 text-white backdrop-blur-md"
              : "border-b border-transparent bg-transparent text-white"
            : scrolled
              ? "border-b border-line-light bg-cream/90 text-ink backdrop-blur-md"
              : "border-b border-line-light bg-cream/85 text-ink backdrop-blur-md",
        )}
      >
        <Container
          tone={isDarkSurface ? "dark" : "light"}
          guides={true}
          innerClassName="flex h-16 items-center justify-between px-4 sm:px-6"
        >
          <Wordmark
            variant="button"
            transparentOverHero={isDarkSurface && !scrolled}
          />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 md:flex"
          >
            {SITE_CONTENT.nav.items.map((item) => {
              const isActive =
                location.pathname === item.to ||
                (item.to !== "/" && location.pathname.startsWith(`${item.to}/`));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-xs border px-2.5 py-1 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150",
                    isActive
                      ? isDarkSurface
                        ? "border-white bg-white font-medium text-brand-blue"
                        : "border-brand-blue bg-white font-medium text-brand-blue"
                      : isDarkSurface
                        ? "border-transparent text-white/80 hover:border-line-dark hover:text-white"
                        : "border-transparent text-ink/75 hover:border-line-light hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Button
                to={SITE_CONTENT.nav.cta.to}
                variant="primary"
                size="sm"
              >
                {SITE_CONTENT.nav.cta.label}
              </Button>
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-xs border transition-colors duration-150 md:hidden cursor-pointer",
                isDarkSurface
                  ? "border-line-dark text-white hover:border-brand-blue"
                  : "border-line-light text-ink hover:border-brand-blue",
              )}
            >
              {mobileOpen ? (
                <X aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Menu aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            data-surface="dark"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-blue-950 text-white md:hidden"
          >
            {/* Top Bar */}
            <div className="border-b border-line-dark">
              <Container
                tone="dark"
                innerClassName="flex h-16 items-center justify-between px-4"
              >
                <Wordmark
                  variant="button"
                  onClick={() => setMobileOpen(false)}
                />

                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xs border border-line-dark text-white hover:border-brand-blue cursor-pointer"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              </Container>
            </div>

            {/* Big Unbounded Numbered Links */}
            <Container tone="dark" className="flex-1 overflow-y-auto">
              <nav aria-label="Mobile primary" className="flex flex-col">
                {SITE_CONTENT.nav.items.map((item, idx) => {
                  const isActive =
                    location.pathname === item.to ||
                    (item.to !== "/" &&
                      location.pathname.startsWith(`${item.to}/`));
                  return (
                    <motion.div
                      key={item.to}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.24,
                        delay: prefersReducedMotion ? 0 : idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="border-b border-line-dark"
                    >
                      <Link
                        to={item.to}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className="group flex items-baseline justify-between px-4 py-6 transition-colors hover:bg-brand-blue/15"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs uppercase tracking-[0.08em] text-blue-300">
                            {item.number}
                          </span>
                          <span
                            className={cn(
                              "font-display text-3xl font-light tracking-[-0.02em] group-hover:text-blue-300",
                              isActive ? "font-medium text-white" : "text-white",
                            )}
                          >
                            {item.label}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "font-mono text-[11px] uppercase tracking-[0.08em]",
                            isActive
                              ? "rounded-xs border border-white bg-white px-2 py-0.5 text-brand-blue"
                              : "text-white/40 group-hover:text-white",
                          )}
                        >
                          {isActive ? "[ active ]" : "[ open ]"}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="p-4 pt-8">
                <Button
                  to={SITE_CONTENT.nav.cta.to}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  {SITE_CONTENT.nav.cta.label}
                </Button>
              </div>
            </Container>

            {/* Bottom Metadata Strip */}
            <div className="border-t border-line-dark">
              <Container
                tone="dark"
                innerClassName="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-4 py-4 font-mono text-[11px] uppercase tracking-[0.08em] text-white/60"
              >
                <a
                  href={`mailto:${SITE_CONTENT.brand.email}`}
                  className="hover:text-white"
                >
                  {SITE_CONTENT.brand.email}
                </a>
                <span>{SITE_CONTENT.brand.coordinates}</span>
              </Container>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
