import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Box, BoxGrid } from "@/components/ui/Box";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SITE_CONTENT } from "@/data/content";
import { usePageMeta } from "@/lib/usePageMeta";

export function StudioPage() {
  const {
    eyebrow,
    locationLine,
    titleLight,
    titleBold,
    manifesto,
    valuesSection,
    milestonesSection,
    toolsSection,
    cta,
  } = SITE_CONTENT.studioPage;

  usePageMeta({
    title: "Studio",
    description: `${SITE_CONTENT.brand.name} studio philosophy, values, timeline, and engineering stack.`,
    path: "/studio",
  });

  return (
    <div data-surface="light" className="bg-cream text-ink">
      {/* (a) EDITORIAL HEADER & MANIFESTO */}
      <section aria-labelledby="studio-heading" className="pt-14 pb-20 sm:pt-20 sm:pb-28">
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10 sm:py-14">
            <Reveal index={0}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <SectionLabel tone="light" index="00">
                  {eyebrow}
                </SectionLabel>
                <span className="font-code text-xs text-ink/60">
                  {locationLine}
                </span>
              </div>
            </Reveal>

            <Reveal index={1}>
              <h1
                id="studio-heading"
                className="mt-8 max-w-4xl font-display text-4xl leading-[1.06] tracking-[-0.02em] text-ink sm:text-6xl"
              >
                <span className="font-light">{titleLight}</span>{" "}
                <span className="font-bold">{titleBold}</span>
              </h1>
            </Reveal>
          </div>

          {/* Large Unbounded Light Manifesto Paragraph */}
          <div className="px-6 py-14 sm:px-10 sm:py-20">
            <Reveal index={2}>
              <p className="max-w-5xl font-display text-2xl font-light leading-[1.32] tracking-[-0.02em] text-ink/90 sm:text-4xl lg:text-[2.65rem]">
                {manifesto.lead}
                <strong className="font-bold text-ink">
                  {manifesto.boldOne}
                </strong>
                {manifesto.middle}
                <span className="font-bold text-brand-blue">
                  {manifesto.blueAccent}
                </span>
                {manifesto.tail}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* (b) VALUES — 4 NUMBERED BOXES */}
      <section
        aria-labelledby="studio-values-heading"
        className="border-t border-line-light py-20 sm:py-24"
      >
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="light" index={valuesSection.index}>
                {valuesSection.eyebrow}
              </SectionLabel>
              <h2
                id="studio-values-heading"
                className="mt-4 font-display text-3xl tracking-[-0.02em] text-ink sm:text-5xl"
              >
                <span className="font-light">{valuesSection.titleLight}</span>{" "}
                <span className="font-bold">{valuesSection.titleBold}</span>
              </h2>
            </Reveal>
          </div>

          <BoxGrid cols={2} tone="light">
            {valuesSection.items.map((item, idx) => (
              <Reveal key={item.index} index={idx} className="h-full">
                <Box
                  tone="light"
                  padding="lg"
                  corners
                  label={item.label}
                  index={item.index}
                  className="h-full"
                >
                  <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-ink/80 sm:text-base">
                    {item.description}
                  </p>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>
        </Container>
      </section>

      {/* (c) MILESTONE TIMELINE (2024 TO 2026) WITH DOTO YEAR NUMBERS */}
      <section
        aria-labelledby="studio-milestones-heading"
        className="border-t border-line-light py-20 sm:py-24"
      >
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="light" index={milestonesSection.index}>
                {milestonesSection.eyebrow}
              </SectionLabel>
              <h2
                id="studio-milestones-heading"
                className="mt-4 font-display text-3xl tracking-[-0.02em] text-ink sm:text-5xl"
              >
                <span className="font-light">
                  {milestonesSection.titleLight}
                </span>{" "}
                <span className="font-bold">{milestonesSection.titleBold}</span>
              </h2>
            </Reveal>
          </div>

          <BoxGrid cols={1} tone="light">
            {milestonesSection.items.map((item, idx) => (
              <Reveal key={`${item.year}-${item.quarter}`} index={idx}>
                <Box tone="light" padding="lg" corners>
                  <div className="grid gap-6 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-4">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink/55">
                        {item.quarter}
                      </span>
                      <p className="mt-2 font-dot text-5xl leading-none text-brand-blue sm:text-6xl">
                        {item.year}
                      </p>
                    </div>

                    <div className="border-t border-line-light pt-5 md:col-span-8 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                      <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-2xl font-sans text-sm leading-relaxed text-ink/80 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>
        </Container>
      </section>

      {/* (d) TOOLS / STACK LIST IN JETBRAINS MONO */}
      <section
        aria-labelledby="studio-tools-heading"
        className="border-t border-line-light py-20 sm:py-24"
      >
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="light" index={toolsSection.index}>
                {toolsSection.eyebrow}
              </SectionLabel>
              <h2
                id="studio-tools-heading"
                className="mt-4 font-display text-3xl tracking-[-0.02em] text-ink sm:text-5xl"
              >
                <span className="font-light">{toolsSection.titleLight}</span>{" "}
                <span className="font-bold">{toolsSection.titleBold}</span>
              </h2>
            </Reveal>
          </div>

          <BoxGrid cols={4} tone="light">
            {toolsSection.items.map((tool, idx) => (
              <Reveal key={tool.name} index={idx % 4} className="h-full">
                <Box
                  tone="light"
                  padding="sm"
                  label={tool.category}
                  index={tool.index}
                  className="h-full"
                >
                  <p className="font-mono text-sm font-medium uppercase tracking-[0.08em] text-ink">
                    {tool.name}
                  </p>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-ink/70">
                    {tool.note}
                  </p>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>
        </Container>
      </section>

      {/* (e) CLOSING CTA BOX LINKING TO /contact */}
      <section
        aria-label="Contact studio"
        className="border-t border-line-light py-20 sm:py-24"
      >
        <Container tone="light">
          <Reveal>
            <Box
              tone="light"
              padding="lg"
              corners
              interactive
              label={cta.label}
              index={cta.index}
              to="/contact"
            >
              <div className="flex flex-col justify-between gap-8 py-4 lg:flex-row lg:items-end">
                <div>
                  <h2 className="max-w-2xl font-display text-3xl leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
                    <span className="font-light">{cta.titleLight}</span>{" "}
                    <span className="font-bold">{cta.titleBold}</span>
                  </h2>
                  <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-ink/75 sm:text-base">
                    {cta.description}
                  </p>
                </div>

                <div>
                  <span className="inline-flex items-center gap-2.5 rounded-xs border border-brand-blue bg-brand-blue px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors duration-200 group-hover:bg-white group-hover:text-brand-blue">
                    <span>{cta.buttonLabel}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </div>
            </Box>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
