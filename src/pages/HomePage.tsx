import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  Minus,
  Pause,
  PenTool,
  Play,
  Plus,
} from "lucide-react";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { MemberPortrait, MemberSocialLinks } from "@/components/MemberPortrait";
import { Container } from "@/components/layout/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Box, BoxGrid } from "@/components/ui/Box";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  SITE_CONTENT,
  type CapabilityIconName,
  type ProjectPlaceholder,
} from "@/data/content";
import { cn } from "@/lib/cn";
import { usePageMeta } from "@/lib/usePageMeta";

const CAPABILITY_ICONS: Record<CapabilityIconName, typeof Globe> = {
  globe: Globe,
  "pen-tool": PenTool,
  layers: Layers,
  code: Code2,
  activity: Activity,
  cpu: Cpu,
};

function ProjectThumbnail({
  src,
  index,
  title,
}: {
  src: string;
  index: string;
  title: string;
}) {
  return (
    <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden border border-line-light bg-blue-950">
      <img
        src={src}
        alt={`${title} visual preview`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
      />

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
          src={project.heroImage}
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
  usePageMeta({
    title: `${SITE_CONTENT.brand.name} — ${SITE_CONTENT.brand.tagline}`,
    description: SITE_CONTENT.brand.description,
    path: "/",
  });
  const [marqueePlaying, setMarqueePlaying] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<string | null>("01");
  const prefersReducedMotion = useReducedMotion();
  const faqBaseId = useId();

  const {
    hero,
    selectedWork,
    statement,
    capabilities,
    statsBand,
    teamPreview,
    process,
    faq,
    ctaBand,
  } = SITE_CONTENT.home;

  const isAutoScrolling = marqueePlaying && !prefersReducedMotion;

  return (
    <div>
      {/* 1. HERO SECTION (DARK) */}
      <GradientBackdrop variant="hero" className="-mt-16 pt-16">
        <Container tone="dark">
          <div className="px-6 py-16 sm:px-10 sm:py-24 lg:py-28">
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
        className="border-t border-line-light bg-cream py-20 text-ink sm:py-24"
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
              isAutoScrolling
                ? "overflow-x-clip"
                : "overflow-x-auto snap-x snap-mandatory",
            )}
            role="region"
            aria-label="Selected work project showcase"
          >
            <div
              className="marquee-track"
              data-playing={isAutoScrolling ? "true" : "false"}
            >
              {SITE_CONTENT.projects.slice(0, 6).map((project) => (
                <ProjectMarqueeCard key={project.id} project={project} />
              ))}

              {/* Duplicate track for seamless loop when auto-scrolling */}
              {isAutoScrolling ? (
                <div aria-hidden="true" className="flex">
                  {SITE_CONTENT.projects.slice(0, 6).map((project) => (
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
        className="border-t border-line-dark py-20 sm:py-24"
      >
        <Container tone="dark">
          <div className="border-b border-line-dark px-6 py-12 text-center sm:px-10 sm:py-16">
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
        className="border-t border-line-light bg-cream py-20 text-ink sm:py-24"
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

      {/* 5. STATS BAND — 4 DOTO ANIMATED COUNTERS (DARK) */}
      <GradientBackdrop
        variant="section"
        className="border-t border-line-dark py-20 sm:py-24"
      >
        <Container tone="dark">
          <div className="border-b border-line-dark px-6 py-10 sm:px-10">
            <Reveal index={0}>
              <SectionLabel tone="dark" index={statsBand.index}>
                {statsBand.eyebrow}
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] text-white sm:text-5xl">
                <span className="font-light">{statsBand.headlineLight}</span>{" "}
                <span className="font-bold">{statsBand.headlineBold}</span>
              </h2>
            </Reveal>
          </div>

          <BoxGrid cols={4} tone="dark">
            {statsBand.items.map((stat, idx) => (
              <Reveal key={stat.label} index={idx} className="h-full">
                <Box
                  tone="dark"
                  padding="lg"
                  corners
                  label={stat.label}
                  index={stat.index}
                  className="h-full"
                >
                  <div className="font-dot text-5xl leading-none text-blue-300 sm:text-6xl">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      padZero={stat.padZero}
                    />
                  </div>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-white/75">
                    {stat.detail}
                  </p>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>
        </Container>
      </GradientBackdrop>

      {/* 6. TEAM PREVIEW — 4 MEMBER BOXES (CREAM) */}
      <section
        aria-labelledby="team-preview-heading"
        data-surface="light"
        className="border-t border-line-light bg-cream py-20 text-ink sm:py-24"
      >
        <Container tone="light">
          <div className="flex flex-col justify-between gap-6 border-b border-line-light px-6 py-10 sm:px-10 lg:flex-row lg:items-end">
            <Reveal index={0}>
              <SectionLabel tone="light" index={teamPreview.index}>
                {teamPreview.eyebrow}
              </SectionLabel>
              <h2
                id="team-preview-heading"
                className="mt-4 font-display text-3xl tracking-[-0.02em] text-ink sm:text-5xl"
              >
                <span className="font-light">{teamPreview.headlineLight}</span>{" "}
                <span className="font-bold">{teamPreview.headlineBold}</span>
              </h2>
              <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-ink/75 sm:text-base">
                {teamPreview.subtext}
              </p>
            </Reveal>

            <Reveal index={1}>
              <Button
                to={teamPreview.ctaTo}
                variant="outline"
                tone="light"
                size="md"
              >
                {teamPreview.ctaLabel}
              </Button>
            </Reveal>
          </div>

          {/* 5 equal columns on >=1280px, 3+2 stretched on tablet, 1 column on mobile */}
          <div
            data-tone="light"
            className="box-grid grid-cols-1 sm:grid-cols-6 xl:grid-cols-5"
          >
            {SITE_CONTENT.team.map((member, idx) => (
              <Reveal
                key={member.id}
                index={idx}
                className={cn(
                  "h-full",
                  idx < 3
                    ? "sm:col-span-2 xl:col-span-1"
                    : "sm:col-span-3 xl:col-span-1",
                )}
              >
                <Box
                  as="article"
                  tone="light"
                  padding="sm"
                  corners
                  label="principal"
                  index={member.index}
                  className="h-full hover:border-brand-blue"
                >
                  <div>
                    <MemberPortrait member={member} className="mb-6" />
                    <h3 className="font-display text-lg font-medium tracking-[-0.02em] text-ink xl:text-xl">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-brand-blue">
                      {member.role}
                    </p>
                    <p className="mt-3 font-sans text-xs leading-relaxed text-ink/75">
                      {member.focus}
                    </p>
                  </div>

                  <MemberSocialLinks
                    member={member}
                    className="mt-6 border-t border-line-light pt-4"
                  />
                </Box>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. PROCESS — STEP 01 TO STEP 05 STEPPER (DARK) */}
      <GradientBackdrop
        variant="section"
        className="border-t border-line-dark py-20 sm:py-24"
      >
        <Container tone="dark">
          <div className="border-b border-line-dark px-6 py-10 sm:px-10">
            <Reveal index={0}>
              <SectionLabel tone="dark" index={process.index}>
                {process.eyebrow}
              </SectionLabel>
              <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <h2 className="font-display text-3xl tracking-[-0.02em] text-white sm:text-5xl">
                  <span className="font-light">{process.headlineLight}</span>{" "}
                  <span className="font-bold">{process.headlineBold}</span>
                </h2>
                <p className="max-w-md font-sans text-sm leading-relaxed text-white/75 sm:text-base">
                  {process.subtext}
                </p>
              </div>
            </Reveal>
          </div>

          <BoxGrid cols="1-5" tone="dark">
            {process.steps.map((step, idx) => (
              <Reveal key={step.index} index={idx} className="h-full">
                <Box
                  tone="dark"
                  padding="sm"
                  corners
                  label={step.stepTag}
                  index={step.index}
                  className="h-full"
                >
                  {/* Stepper progression indicator */}
                  <div
                    aria-hidden="true"
                    className="mb-6 flex items-center gap-2"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 bg-brand-blue" />
                    <span className="h-px flex-1 bg-line-dark" />
                    {idx < process.steps.length - 1 ? (
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-blue-300" />
                    ) : (
                      <span className="font-code text-[10px] text-blue-300">
                        END
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-white/75 sm:text-sm">
                    {step.description}
                  </p>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>
        </Container>
      </GradientBackdrop>

      {/* 8. FAQ — 5 ACCORDION BOXES (CREAM) */}
      <section
        aria-labelledby="faq-heading"
        data-surface="light"
        className="border-t border-line-light bg-cream py-20 text-ink sm:py-24"
      >
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10">
            <Reveal index={0}>
              <SectionLabel tone="light" index={faq.index}>
                {faq.eyebrow}
              </SectionLabel>
              <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <h2
                  id="faq-heading"
                  className="font-display text-3xl tracking-[-0.02em] text-ink sm:text-5xl"
                >
                  <span className="font-light">{faq.headlineLight}</span>{" "}
                  <span className="font-bold">{faq.headlineBold}</span>
                </h2>
                <p className="max-w-md font-sans text-sm leading-relaxed text-ink/75 sm:text-base">
                  {faq.subtext}
                </p>
              </div>
            </Reveal>
          </div>

          <BoxGrid cols={1} tone="light">
            {faq.items.map((item, idx) => {
              const isOpen = openFaqIndex === item.index;
              const buttonId = `${faqBaseId}-btn-${item.index}`;
              const panelId = `${faqBaseId}-panel-${item.index}`;

              return (
                <Reveal key={item.index} index={idx}>
                  <div
                    className={cn(
                      "ruled-box relative border transition-colors duration-200",
                      isOpen
                        ? "border-brand-blue bg-brand-blue/[0.04]"
                        : "border-line-light hover:border-brand-blue/60",
                    )}
                  >
                    {/* Active brand-blue edge indicator */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 left-0 w-[3px] transition-colors duration-200",
                        isOpen ? "bg-brand-blue" : "bg-transparent",
                      )}
                    />

                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenFaqIndex(isOpen ? null : item.index)
                        }
                        className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left sm:px-8 sm:py-7 cursor-pointer"
                      >
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                          <span
                            className={cn(
                              "font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-200",
                              isOpen ? "text-brand-blue" : "text-ink/50",
                            )}
                          >
                            [ {item.index} ]
                          </span>
                          <span
                            className={cn(
                              "font-display text-lg font-medium tracking-[-0.02em] transition-colors duration-200 sm:text-xl",
                              isOpen ? "text-brand-blue" : "text-ink",
                            )}
                          >
                            {item.question}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xs border transition-colors duration-200",
                            isOpen
                              ? "border-brand-blue bg-brand-blue text-white"
                              : "border-line-light bg-white text-ink",
                          )}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1, height: "auto" }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0, height: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.24,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-line-light px-6 py-5 sm:px-8 sm:pl-24">
                            <p className="max-w-3xl font-sans text-sm leading-relaxed text-ink/80 sm:text-base">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </BoxGrid>
        </Container>
      </section>

      {/* 9. CLOSING CTA BAND (DARK) */}
      <GradientBackdrop
        variant="cta"
        className="border-t border-line-dark py-20 sm:py-24"
      >
        <Container tone="dark">
          <div className="px-6 py-12 sm:px-10 sm:py-16">
            <Reveal index={0}>
              <SectionLabel tone="dark" index={ctaBand.index}>
                {ctaBand.eyebrow}
              </SectionLabel>
            </Reveal>

            <Reveal index={1}>
              <h2 className="mt-6 max-w-4xl font-display text-4xl leading-[1.06] tracking-[-0.02em] text-white sm:text-6xl">
                <span className="font-light">{ctaBand.headlineLight}</span>{" "}
                <span className="font-bold">{ctaBand.headlineBold}</span>
              </h2>
            </Reveal>

            <Reveal index={2}>
              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                {ctaBand.subtext}
              </p>
            </Reveal>

            <Reveal index={3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button
                  href={`mailto:${SITE_CONTENT.brand.email}`}
                  variant="primary"
                  size="lg"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                    <span>{SITE_CONTENT.brand.email}</span>
                  </span>
                </Button>
                <Button to="/contact" variant="outline" tone="dark" size="lg">
                  Project brief form
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Prefer to chat? Social Links Bar */}
          <div className="border-t border-line-dark">
            <div className="flex flex-col justify-between gap-4 px-6 py-6 sm:px-10 lg:flex-row lg:items-center">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-blue-300">
                [ {ctaBand.chatLabel} ]
              </span>

              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
                {SITE_CONTENT.footer.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center justify-between gap-3 rounded-xs border border-line-dark bg-blue-950/60 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:border-brand-blue hover:bg-brand-blue"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-blue-300 transition-transform duration-150 group-hover:text-white motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </GradientBackdrop>
    </div>
  );
}
