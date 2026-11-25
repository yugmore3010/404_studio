import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Activity,
  Code2,
  Cpu,
  Globe,
  Layers,
  Pause,
  PenTool,
  Play,
} from "lucide-react";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Container } from "@/components/layout/Container";
import { Box, BoxGrid } from "@/components/ui/Box";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  SITE_CONTENT,
  type CapabilityIconName,
  type ProjectPlaceholder,
  type ThumbnailPattern,
} from "@/data/content";
import { cn } from "@/lib/cn";

const CAPABILITY_ICONS: Record<CapabilityIconName, typeof Globe> = {
  globe: Globe,
  "pen-tool": PenTool,
  layers: Layers,
  code: Code2,
  activity: Activity,
  cpu: Cpu,
};

function ProjectThumbnail({
  pattern,
  index,
  title,
}: {
  pattern: ThumbnailPattern;
  index: string;
  title: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${title} visual preview`}
      className="relative mb-5 aspect-[16/10] w-full overflow-hidden border border-line-light bg-blue-950"
    >
      {/* Atmospheric core glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-85"
        style={{
          background:
            "radial-gradient(ellipse 75% 70% at 50% 90%, var(--color-brand-blue) 0%, color-mix(in srgb, var(--color-blue-900) 65%, transparent) 48%, transparent 82%)",
        }}
      />

      {/* Pattern-specific architectural placeholder geometry */}
      <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center p-5">
        {pattern === "grid" ? (
          <div className="grid h-full w-full grid-cols-3 grid-rows-2 border border-line-dark">
            <div className="border-b border-r border-line-dark" />
            <div className="border-b border-r border-line-dark bg-brand-blue/30" />
            <div className="border-b border-line-dark" />
            <div className="border-r border-line-dark" />
            <div className="border-r border-line-dark" />
            <div className="bg-blue-300/20" />
          </div>
        ) : null}

        {pattern === "radial" ? (
          <div className="relative flex h-full w-full items-center justify-center border border-line-dark">
            <div className="h-24 w-24 rounded-full border border-blue-300/50" />
            <div className="absolute h-12 w-12 rounded-full border border-white/60 bg-brand-blue/40" />
          </div>
        ) : null}

        {pattern === "bars" ? (
          <div className="flex h-full w-full items-end gap-2 border border-line-dark p-3">
            <div className="h-1/3 flex-1 bg-white/15" />
            <div className="h-2/3 flex-1 bg-blue-300/35" />
            <div className="h-full flex-1 bg-brand-blue/80" />
            <div className="h-1/2 flex-1 bg-white/25" />
          </div>
        ) : null}

        {pattern === "matrix" ? (
          <div className="grid h-full w-full grid-cols-4 grid-rows-3 gap-1.5 border border-line-dark p-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "border border-line-dark",
                  i === 5 || i === 10 ? "bg-brand-blue/70" : i % 3 === 0 ? "bg-blue-300/25" : "",
                )}
              />
            ))}
          </div>
        ) : null}

        {pattern === "wave" ? (
          <div className="flex h-full w-full flex-col justify-between border border-line-dark p-3">
            <div className="h-px w-full bg-white/25" />
            <div className="h-px w-4/5 self-end bg-blue-300/60" />
            <div className="h-1.5 w-2/3 bg-brand-blue" />
            <div className="h-px w-3/4 bg-white/25" />
          </div>
        ) : null}

        {pattern === "frame" ? (
          <div className="relative flex h-full w-full items-center justify-center border border-line-dark p-4">
            <div className="h-full w-full border border-blue-300/40 bg-blue-900/40" />
            <span className="absolute font-dot text-2xl text-white">AI // {index}</span>
          </div>
        ) : null}
      </div>

      {/* Bottom telemetry bar */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-line-dark bg-blue-950/75 px-3 py-1.5 backdrop-blur-xs">
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-blue-300">
          CASE_{index}
        </span>
        <span className="font-code text-[10px] text-white/70">PREVIEW</span>
      </div>
    </div>
  );
}

function ProjectMarqueeCard({
  project,
  decorative = false,
}: {
  project: ProjectPlaceholder;
  decorative?: boolean;
}) {
  return (
    <Box
      tone="light"
      padding="sm"
      corners
      label={project.category}
      index={project.index}
      to={`/work/${project.slug}`}
      tabIndex={decorative ? -1 : undefined}
      className="h-full w-[290px] shrink-0 sm:w-[340px] lg:w-[380px] snap-start border-t-0 border-l-0 border-b border-r border-line-light"
    >
      <div>
        <ProjectThumbnail
          pattern={project.thumbnailPattern}
          index={project.index}
          title={project.title}
        />

        <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 font-sans text-xs leading-relaxed text-ink/75 sm:text-sm">
          {project.summary}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line-light pt-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/65">
        <span>{project.maker}</span>
        <span className="text-ink/45">{project.year}</span>
      </div>
    </Box>
  );
}

export function HomePage() {
  const [marqueePlaying, setMarqueePlaying] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const { hero, selectedWork, statement, capabilities } = SITE_CONTENT.home;

  const isAutoScrolling = marqueePlaying && !prefersReducedMotion;

  return (
    <div>
      {/* 1. HERO SECTION */}
      <GradientBackdrop variant="hero" className="-mt-16 pt-16">
        <Container tone="dark">
          <div className="px-6 py-16 sm:px-10 sm:py-24 lg:py-32">
            <Reveal index={0}>
              <SectionLabel tone="dark">{hero.eyebrow}</SectionLabel>
            </Reveal>

            <Reveal index={1}>
              <h1 className="mt-8 max-w-5xl font-display text-4xl leading-[1.05] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                <span className="font-light">{hero.headlineLead}</span>{" "}
                <span className="font-dot font-normal text-blue-300">
                  {hero.headlineAccent}
                </span>{" "}
                <span className="font-bold">{hero.headlineTail}</span>
              </h1>
            </Reveal>

            <Reveal index={2}>
              <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                {hero.subtext}
              </p>
            </Reveal>

            <Reveal index={3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button to={hero.primaryCta.to} variant="primary" size="lg">
                  {hero.primaryCta.label}
                </Button>
                <Button
                  to={hero.secondaryCta.to}
                  variant="ghost"
                  tone="dark"
                  size="lg"
                  withArrow
                >
                  {hero.secondaryCta.label}
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Bottom Hero Mono Facts Strip */}
          <BoxGrid cols="2-4" tone="dark" className="border-t border-line-dark">
            {hero.facts.map((fact) => (
              <div
                key={fact.text}
                className="ruled-box flex items-center justify-between px-5 py-4 sm:px-6"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/80">
                  [ {fact.text} ]
                </span>
              </div>
            ))}
          </BoxGrid>
        </Container>
      </GradientBackdrop>

      {/* 2. SELECTED WORK — AUTO-MARQUEE ROW (CREAM) */}
      <section
        aria-labelledby="selected-work-heading"
        data-surface="light"
        className="border-t border-line-light bg-cream pt-16 pb-20 text-ink sm:pt-24 sm:pb-24"
      >
        <Container tone="light">
          <div className="flex flex-col justify-between gap-6 border-b border-line-light px-6 py-10 sm:px-10 lg:flex-row lg:items-end">
            <Reveal>
              <SectionLabel tone="light" index={selectedWork.index}>
                {selectedWork.eyebrow}
              </SectionLabel>
              <h2
                id="selected-work-heading"
                className="mt-4 font-display text-3xl tracking-[-0.02em] text-ink sm:text-5xl"
              >
                <span className="font-light">{selectedWork.headlineLight}</span>{" "}
                <span className="font-bold">{selectedWork.headlineBold}</span>
              </h2>
              <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-ink/75 sm:text-base">
                {selectedWork.subtext}
              </p>
            </Reveal>

            <Reveal index={1}>
              <div className="flex flex-wrap items-center gap-3">
                {!prefersReducedMotion ? (
                  <button
                    type="button"
                    onClick={() => setMarqueePlaying((prev) => !prev)}
                    aria-label={
                      marqueePlaying
                        ? "Pause selected work marquee"
                        : "Play selected work marquee"
                    }
                    className="inline-flex items-center gap-2 rounded-xs border border-line-light bg-transparent px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-brand-blue hover:text-brand-blue cursor-pointer"
                  >
                    {marqueePlaying ? (
                      <>
                        <Pause aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>[ pause ]</span>
                      </>
                    ) : (
                      <>
                        <Play aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>[ play ]</span>
                      </>
                    )}
                  </button>
                ) : null}

                <Button to="/work" variant="outline" tone="light" size="sm">
                  All projects
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Horizontal Marquee / Scroll Viewport */}
          <div
            className={cn(
              "marquee-viewport relative",
              isAutoScrolling ? "overflow-x-clip" : "overflow-x-auto snap-x snap-mandatory",
            )}
            role="region"
            aria-label="Selected work project showcase"
          >
            <div
              className="marquee-track"
              data-playing={isAutoScrolling ? "true" : "false"}
            >
              {SITE_CONTENT.projects.map((project) => (
                <ProjectMarqueeCard key={project.id} project={project} />
              ))}

              {/* Duplicate track for seamless loop when auto-scrolling */}
              {isAutoScrolling ? (
                <div aria-hidden="true" className="flex">
                  {SITE_CONTENT.projects.map((project) => (
                    <ProjectMarqueeCard
                      key={`${project.id}-dup`}
                      project={project}
                      decorative
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. STATEMENT SECTION + 3 NUMBERED BOXES (DARK) */}
      <GradientBackdrop
        variant="section"
        className="border-t border-line-dark py-20 sm:py-28"
      >
        <Container tone="dark">
          <div className="border-b border-line-dark px-6 py-14 text-center sm:px-10 sm:py-20">
            <Reveal index={0} className="flex justify-center">
              <SectionLabel tone="dark" index={statement.index}>
                {statement.eyebrow}
              </SectionLabel>
            </Reveal>

            <Reveal index={1}>
              <h2 className="mx-auto mt-8 max-w-4xl font-display text-3xl leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
                <span className="font-light">{statement.headlineLight}</span>{" "}
                <span className="font-bold">{statement.headlineBold}</span>
              </h2>
            </Reveal>
          </div>

          <BoxGrid cols={3} tone="dark">
            {statement.pillars.map((pillar, idx) => (
              <Reveal key={pillar.index} index={idx} className="h-full">
                <Box
                  tone="dark"
                  padding="lg"
                  corners
                  label={pillar.label}
                  index={pillar.index}
                  className="h-full"
                >
                  <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-white sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-white/75 sm:text-base">
                    {pillar.description}
                  </p>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>
        </Container>
      </GradientBackdrop>

      {/* 4. CAPABILITIES — 2x3 BOX GRID (CREAM) */}
      <section
        aria-labelledby="capabilities-heading"
        data-surface="light"
        className="border-t border-line-light bg-cream py-20 text-ink sm:py-28"
      >
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10">
            <Reveal index={0}>
              <SectionLabel tone="light" index={capabilities.index}>
                {capabilities.eyebrow}
              </SectionLabel>
              <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <h2
                  id="capabilities-heading"
                  className="font-display text-3xl tracking-[-0.02em] text-ink sm:text-5xl"
                >
                  <span className="font-light">{capabilities.headlineLight}</span>{" "}
                  <span className="font-bold">{capabilities.headlineBold}</span>
                </h2>
                <p className="max-w-md font-sans text-sm leading-relaxed text-ink/75 sm:text-base">
                  {capabilities.subtext}
                </p>
              </div>
            </Reveal>
          </div>

          <BoxGrid cols="2-3" tone="light">
            {capabilities.items.map((item, idx) => {
              const Icon = CAPABILITY_ICONS[item.icon];
              return (
                <Reveal key={item.tag} index={idx} className="h-full">
                  <Box
                    tone="light"
                    padding="lg"
                    corners
                    interactive
                    label={item.tag}
                    index={item.index}
                    className="h-full"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xs border border-line-light bg-white text-brand-blue transition-colors duration-200 group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-ink/75">
                      {item.description}
                    </p>
                  </Box>
                </Reveal>
              );
            })}
          </BoxGrid>
        </Container>
      </section>
    </div>
  );
}
