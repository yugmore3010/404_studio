import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { AGENCY_NAME, SITE_CONTENT } from "@/data/content";
import { Box, BoxGrid } from "@/components/ui/Box";
import { Container } from "./Container";

export function Footer() {
  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <footer
      data-surface="light"
      className="border-t border-line-light bg-cream text-ink"
    >
      <Container tone="light">
        <BoxGrid cols={4} tone="light">
          {/* Column 1: Brand summary */}
          <Box tone="light" padding="md" corners>
            <div className="flex flex-col justify-between gap-8">
              <div>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink hover:text-brand-blue"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 bg-brand-blue"
                  />
                  <span>{AGENCY_NAME}</span>
                </Link>
                <p className="mt-4 text-sm leading-relaxed text-ink/75">
                  {SITE_CONTENT.brand.description}
                </p>
              </div>

              <div className="font-code text-[11px] text-ink/55">
                <div>{SITE_CONTENT.brand.location}</div>
                <div className="mt-1">{SITE_CONTENT.brand.coordinates}</div>
              </div>
            </div>
          </Box>

          {/* Column 2: Navigation */}
          <Box
            tone="light"
            padding="md"
            label="navigation"
          >
            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              {SITE_CONTENT.nav.items.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex items-center justify-between border-b border-line-light pb-2.5 font-mono text-xs uppercase tracking-[0.08em] text-ink/85 transition-colors hover:border-brand-blue hover:text-brand-blue"
                >
                  <span>
                    <span className="mr-2 text-ink/40">{item.number}</span>
                    {item.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 opacity-40 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              ))}
              {import.meta.env.DEV ? (
                <Link
                  to={SITE_CONTENT.nav.styleguideLink.to}
                  className="group flex items-center justify-between pt-1 font-mono text-xs uppercase tracking-[0.08em] text-brand-blue transition-colors hover:text-blue-700"
                >
                  <span>
                    <span className="mr-2 text-brand-blue/50">05</span>
                    {SITE_CONTENT.nav.styleguideLink.label}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              ) : null}
            </nav>
          </Box>

          {/* Column 3: Socials */}
          <Box tone="light" padding="md" label="connect">
            <ul className="flex flex-col gap-3">
              {SITE_CONTENT.footer.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between border-b border-line-light pb-2.5 transition-colors hover:border-brand-blue"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink/85 group-hover:text-brand-blue">
                      {social.label}
                    </span>
                    <span className="font-code text-[11px] text-ink/50 group-hover:text-brand-blue">
                      {social.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Box>

          {/* Column 4: Direct & Back to Top */}
          <Box tone="light" padding="md" label="direct" corners>
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/55">
                  New inquiries
                </p>
                <a
                  href={`mailto:${SITE_CONTENT.brand.email}`}
                  className="mt-2 inline-block break-all font-display text-base font-medium tracking-[-0.02em] text-ink underline decoration-line-light underline-offset-4 transition-colors hover:text-brand-blue hover:decoration-brand-blue"
                >
                  {SITE_CONTENT.brand.email}
                </a>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="group inline-flex w-full items-center justify-between rounded-xs border border-line-light px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors duration-200 hover:border-brand-blue hover:bg-brand-blue hover:text-white cursor-pointer"
                >
                  <span>{SITE_CONTENT.footer.backToTopLabel}</span>
                  <ArrowUp
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </div>
          </Box>
        </BoxGrid>

        {/* Mono legal line */}
        <div className="flex flex-col items-start justify-between gap-3 px-6 py-5 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
            {SITE_CONTENT.footer.legalLine}
          </p>
          <span className="font-code text-[11px] text-ink/50">
            SYS_V1.0 // GRID_12_1280
          </span>
        </div>
      </Container>
    </footer>
  );
}
