import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Container } from "@/components/layout/Container";
import { Box, BoxGrid } from "@/components/ui/Box";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Tag } from "@/components/ui/Tag";
import { SITE_CONTENT } from "@/data/content";
import { cn } from "@/lib/cn";
import { usePageMeta } from "@/lib/usePageMeta";
import { NotFoundPage } from "./NotFoundPage";

export function WorkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = SITE_CONTENT.projects.findIndex(
    (item) => item.slug === slug,
  );
  const foundProject = projectIndex !== -1 ? SITE_CONTENT.projects[projectIndex] : null;

  usePageMeta({
    title: foundProject ? foundProject.title : "404 — Project Not Found",
    description: foundProject
      ? foundProject.summary
      : "The requested case study could not be found.",
    path: slug ? `/work/${slug}` : "/work",
  });

  if (!foundProject) {
    return <NotFoundPage />;
  }

  const project = foundProject;
  const nextProject =
    SITE_CONTENT.projects[(projectIndex + 1) % SITE_CONTENT.projects.length];

  const storySections = [
    {
      index: "01",
      label: "challenge",
      title: "Problem & Constraints",
      body: project.story.challenge,
    },
    {
      index: "02",
      label: "approach",
      title: "Architecture & Craft",
      body: project.story.approach,
    },
    {
      index: "03",
      label: "result",
      title: "Measured Impact",
      body: project.story.result,
    },
  ];

  return (
    <div>
      {/* 1. DARK GRADIENT HEADER + LARGE HERO PLACEHOLDER */}
      <GradientBackdrop variant="hero" className="-mt-16 pt-16">
        <Container tone="dark">
          <div className="px-6 pt-12 pb-16 sm:px-10 sm:pt-16 sm:pb-20">
            <Reveal index={0}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/work"
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-blue-300 transition-colors hover:text-white"
                >
                  <ArrowLeft
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-150 motion-safe:group-hover:-translate-x-1"
                  />
                  <span>All work</span>
                </Link>

                <div className="flex items-center gap-2.5">
                  <Tag variant="bracket" tone="dark">
                    {project.category}
                  </Tag>
                  <Tag variant="outline" tone="dark">
                    {project.year}
                  </Tag>
                </div>
              </div>
            </Reveal>

            <Reveal index={1}>
              <h1 className="mt-8 max-w-4xl font-display text-4xl leading-[1.06] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
                <span className="font-dot font-normal text-blue-300">
                  {project.index}
                </span>{" "}
                <span className="font-bold">{project.title}</span>
              </h1>
            </Reveal>

            <Reveal index={2}>
              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                {project.summary}
              </p>
            </Reveal>

            {/* Large Hero Image Placeholder */}
            <Reveal index={3}>
              <div className="mt-12 overflow-hidden border border-line-dark bg-blue-950">
                <img
                  src={project.heroImage}
                  alt={`${project.title} flagship visual`}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-dark bg-blue-950/90 px-4 py-3 font-code text-[11px] text-white/70">
                  <span>
                    CASE_{project.index} // {project.client.toUpperCase()}
                  </span>
                  <span className="text-blue-300">{project.metrics}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </GradientBackdrop>

      {/* 2. METADATA TABLE & CASE STORY (CREAM) */}
      <section
        aria-label="Project specifications and story"
        data-surface="light"
        className="border-t border-line-light bg-cream py-20 text-ink sm:py-24"
      >
        <Container tone="light">
          {/* Bordered Mono Metadata Table */}
          <div className="border-b border-line-light px-6 pb-6 sm:px-10">
            <SectionLabel tone="light" index="01">
              project metadata
            </SectionLabel>
          </div>

          <BoxGrid cols={4} tone="light">
            <Box tone="light" padding="sm" label="client">
              <p className="font-display text-lg font-medium tracking-[-0.02em] text-ink">
                {project.client}
              </p>
            </Box>
            <Box tone="light" padding="sm" label="year">
              <p className="font-dot text-3xl text-brand-blue">
                {project.year}
              </p>
            </Box>
            <Box tone="light" padding="sm" label="role">
              <p className="font-sans text-sm font-bold leading-snug text-ink">
                {project.role}
              </p>
            </Box>
            <Box tone="light" padding="sm" label="team">
              <ul className="space-y-1 font-mono text-xs uppercase tracking-[0.06em] text-ink/85">
                {project.team.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            </Box>
          </BoxGrid>

          <BoxGrid cols={1} tone="light">
            <Box tone="light" padding="sm" label="stack">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.stack.map((tech) => (
                  <Tag key={tech} variant="outline" tone="light">
                    {tech}
                  </Tag>
                ))}
              </div>
            </Box>
          </BoxGrid>

          {/* Story: Challenge / Approach / Result */}
          <div className="border-b border-line-light px-6 pt-16 pb-8 sm:px-10">
            <Reveal>
              <SectionLabel tone="light" index="02">
                case narrative
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] text-ink sm:text-4xl">
                <span className="font-light">From brief to</span>{" "}
                <span className="font-bold">measurable outcome</span>
              </h2>
            </Reveal>
          </div>

          <BoxGrid cols={3} tone="light">
            {storySections.map((part, idx) => (
              <Reveal key={part.index} index={idx} className="h-full">
                <Box
                  tone="light"
                  padding="lg"
                  corners
                  label={part.label}
                  index={part.index}
                  className="h-full"
                >
                  <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl">
                    {part.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-ink/80 sm:text-base">
                    {part.body}
                  </p>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>

          {/* Mixed-Size Image Gallery */}
          <div className="border-b border-line-light px-6 pt-16 pb-8 sm:px-10">
            <Reveal>
              <SectionLabel tone="light" index="03">
                visual artifacts
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] text-ink sm:text-4xl">
                <span className="font-light">System</span>{" "}
                <span className="font-bold">Deliverables</span>
              </h2>
            </Reveal>
          </div>

          <div
            data-tone="light"
            className="box-grid grid-cols-1 lg:grid-cols-12"
          >
            {project.gallery.map((item, idx) => {
              const spanClass =
                item.span === "full"
                  ? "lg:col-span-12"
                  : item.span === "wide"
                    ? "lg:col-span-7"
                    : "lg:col-span-5";

              return (
                <Reveal
                  key={`${item.caption}-${idx}`}
                  index={idx}
                  className={cn("h-full", spanClass)}
                >
                  <Box tone="light" padding="sm" corners className="h-full">
                    <div className="overflow-hidden border border-line-light bg-blue-950">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          "w-full object-cover",
                          item.span === "full"
                            ? "aspect-[16/8]"
                            : "aspect-[16/10]",
                        )}
                      />
                    </div>
                    <p className="mt-4 font-code text-xs text-ink/70">
                      {item.caption}
                    </p>
                  </Box>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. NEXT PROJECT BAND (DARK CTA) */}
      <GradientBackdrop
        variant="cta"
        className="border-t border-line-dark py-16 sm:py-24"
      >
        <Container tone="dark">
          <Box
            tone="dark"
            padding="lg"
            corners
            label="next project"
            index={nextProject.index}
            to={`/work/${nextProject.slug}`}
          >
            <div className="flex flex-col justify-between gap-6 py-4 lg:flex-row lg:items-end">
              <div>
                <div className="flex items-center gap-2.5">
                  <Tag variant="bracket" tone="dark">
                    {nextProject.category}
                  </Tag>
                  <span className="font-mono text-xs uppercase tracking-[0.08em] text-white/60">
                    {nextProject.year}
                  </span>
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
                  {nextProject.title}
                </h2>
                <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-white/75 sm:text-base">
                  {nextProject.summary}
                </p>
              </div>

              <span className="font-mono text-xs uppercase tracking-[0.08em] text-blue-300">
                [ view case study ]
              </span>
            </div>
          </Box>
        </Container>
      </GradientBackdrop>
    </div>
  );
}
