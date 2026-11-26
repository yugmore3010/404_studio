import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Container } from "@/components/layout/Container";
import { Box } from "@/components/ui/Box";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Tag } from "@/components/ui/Tag";
import {
  SITE_CONTENT,
  WORK_FILTERS,
  type ProjectCategory,
} from "@/data/content";
import { cn } from "@/lib/cn";
import { usePageMeta } from "@/lib/usePageMeta";

type FilterValue = "all" | ProjectCategory;

function isValidFilter(value: string | null): value is FilterValue {
  return WORK_FILTERS.some((filter) => filter.id === value);
}

export function WorkPage() {
  usePageMeta({
    title: "Work",
    description: SITE_CONTENT.workPage.subtext,
    path: "/work",
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();

  const rawCategory = searchParams.get("category");
  const activeFilter: FilterValue = isValidFilter(rawCategory)
    ? rawCategory
    : "all";

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      all: SITE_CONTENT.projects.length,
      web: 0,
      design: 0,
      brand: 0,
      dev: 0,
    };
    for (const project of SITE_CONTENT.projects) {
      map[project.category] += 1;
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return SITE_CONTENT.projects;
    return SITE_CONTENT.projects.filter(
      (project) => project.category === activeFilter,
    );
  }, [activeFilter]);

  const handleFilterChange = (nextFilter: FilterValue) => {
    if (nextFilter === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: nextFilter });
    }
  };

  return (
    <div>
      {/* 1. HEADER & FILTER BAR (DARK) */}
      <GradientBackdrop variant="hero" className="-mt-16 pt-16">
        <Container tone="dark">
          <div className="px-6 py-16 sm:px-10 sm:py-24">
            <Reveal index={0}>
              <SectionLabel tone="dark" index="01">
                {SITE_CONTENT.workPage.eyebrow}
              </SectionLabel>
            </Reveal>

            <Reveal index={1}>
              <h1 className="mt-8 max-w-4xl font-display text-4xl leading-[1.05] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
                <span className="font-light">
                  {SITE_CONTENT.workPage.headlineLight}
                </span>{" "}
                <span className="font-dot font-normal text-blue-300">
                  [{String(filteredProjects.length).padStart(2, "0")}]
                </span>{" "}
                <span className="font-bold">
                  {SITE_CONTENT.workPage.headlineBold}
                </span>
              </h1>
            </Reveal>

            <Reveal index={2}>
              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                {SITE_CONTENT.workPage.subtext}
              </p>
            </Reveal>

            {/* Filter Chips in JetBrains Mono */}
            <Reveal index={3}>
              <div
                role="group"
                aria-label="Filter projects by discipline"
                className="mt-10 flex flex-wrap items-center gap-2.5"
              >
                {WORK_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleFilterChange(filter.id)}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-xs border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150 cursor-pointer",
                        isActive
                          ? "border-brand-blue bg-brand-blue text-white"
                          : "border-line-dark bg-blue-950/50 text-white/80 hover:border-brand-blue hover:text-white",
                      )}
                    >
                      <span>{filter.label}</span>
                      <span
                        className={cn(
                          "text-[11px]",
                          isActive ? "text-blue-100" : "text-blue-300/75",
                        )}
                      >
                        [{String(counts[filter.id]).padStart(2, "0")}]
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </Container>
      </GradientBackdrop>

      {/* 2. PROJECT BOX GRID (CREAM) */}
      <section
        aria-label="Project archive grid"
        data-surface="light"
        className="border-t border-line-light bg-cream py-16 text-ink sm:py-24"
      >
        <Container tone="light">
          <LayoutGroup>
            <div
              data-tone="light"
              className="box-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout={!prefersReducedMotion}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.97 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.96 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full"
                  >
                    <Box
                      tone="light"
                      padding="sm"
                      corners
                      label={project.category}
                      index={project.index}
                      to={`/work/${project.slug}`}
                      className="h-full"
                    >
                      <div>
                        {/* Thumbnail with Hover / Focus Overlay */}
                        <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden border border-line-light bg-blue-950">
                          <img
                            src={project.heroImage}
                            alt={`${project.title} preview`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                          />

                          <div
                            aria-hidden="true"
                            className="absolute inset-0 flex flex-col justify-between bg-blue-950/85 p-5 opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                          >
                            <div className="flex items-center justify-between">
                              <Tag variant="bracket" tone="dark">
                                {project.category}
                              </Tag>
                              <span className="flex h-8 w-8 items-center justify-center rounded-xs bg-brand-blue text-white">
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                              </span>
                            </div>

                            <div>
                              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-blue-300">
                                Open case study
                              </p>
                              <p className="mt-1 font-display text-xl font-medium tracking-[-0.02em] text-white">
                                {project.title}
                              </p>
                            </div>
                          </div>
                        </div>

                        <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink">
                          {project.title}
                        </h2>
                        <p className="mt-2 line-clamp-2 font-sans text-sm leading-relaxed text-ink/75">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-line-light pt-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
                        <span>{project.client}</span>
                        <span>{project.year}</span>
                      </div>
                    </Box>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </LayoutGroup>
        </Container>
      </section>
    </div>
  );
}
