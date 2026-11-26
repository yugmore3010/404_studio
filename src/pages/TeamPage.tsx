import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { MemberPortrait, MemberSocialLinks } from "@/components/MemberPortrait";
import { Container } from "@/components/layout/Container";
import { Box, BoxGrid } from "@/components/ui/Box";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Tag } from "@/components/ui/Tag";
import { SITE_CONTENT } from "@/data/content";
import { usePageMeta } from "@/lib/usePageMeta";

export function TeamPage() {
  const { teamPage, team, projects } = SITE_CONTENT;

  usePageMeta({
    title: "Team",
    description: teamPage.subtext,
    path: "/team",
  });

  return (
    <div>
      {/* 1. HEADER (DARK) */}
      <GradientBackdrop variant="hero" className="-mt-16 pt-16">
        <Container tone="dark">
          <div className="px-6 py-16 sm:px-10 sm:py-24">
            <Reveal index={0}>
              <SectionLabel tone="dark" index="01">
                {teamPage.eyebrow}
              </SectionLabel>
            </Reveal>

            <Reveal index={1}>
              <h1 className="mt-8 max-w-4xl font-display text-4xl leading-[1.05] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
                <span className="font-light">{teamPage.headlineLight}</span>{" "}
                <span className="font-dot font-normal text-blue-300">
                  [{String(team.length).padStart(2, "0")}]
                </span>{" "}
                <span className="font-bold">{teamPage.headlineBold}</span>
              </h1>
            </Reveal>

            <Reveal index={2}>
              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                {teamPage.subtext}
              </p>
            </Reveal>
          </div>
        </Container>
      </GradientBackdrop>

      {/* 2. MEMBER PROFILES — ONE LARGE BOX PER MEMBER (CREAM) */}
      <section
        aria-label="Team member profiles"
        data-surface="light"
        className="border-t border-line-light bg-cream py-16 text-ink sm:py-24"
      >
        <Container tone="light">
          <BoxGrid cols={1} tone="light">
            {team.map((member, idx) => {
              const selectedProjects = member.selectedProjectSlugs
                .map((slug) => projects.find((p) => p.slug === slug))
                .filter((p): p is (typeof projects)[number] => Boolean(p));

              return (
                <Reveal key={member.index} index={idx}>
                  <Box
                    as="article"
                    tone="light"
                    padding="lg"
                    corners
                    label="principal"
                    index={member.index}
                  >
                    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                      {/* Left column: Portrait + Socials */}
                      <div className="lg:col-span-4">
                        <MemberPortrait member={member} className="mb-5" />
                        <div className="flex items-center justify-between gap-4 border-t border-line-light pt-4">
                          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/55">
                            Connect
                          </span>
                          <MemberSocialLinks member={member} />
                        </div>
                      </div>

                      {/* Right column: Bio, Skills, Selected Projects */}
                      <div className="flex flex-col justify-between gap-8 lg:col-span-8">
                        <div>
                          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
                            {member.name}
                          </h2>
                          <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-brand-blue">
                            {member.role}
                          </p>
                          <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-ink/80">
                            {member.bio}
                          </p>

                          {/* Skills as Mono Tags */}
                          <div className="mt-7">
                            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/55">
                              [ skills ]
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {member.skills.map((skill) => (
                                <Tag key={skill} variant="outline" tone="light">
                                  {skill}
                                </Tag>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Selected Projects linked to /work/:slug */}
                        <div className="border-t border-line-light pt-6">
                          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/55">
                            [ selected projects ]
                          </p>
                          <div className="grid gap-3 sm:grid-cols-3">
                            {selectedProjects.map((project) => (
                              <Link
                                key={project.slug}
                                to={`/work/${project.slug}`}
                                className="group/proj flex items-center justify-between gap-3 border border-line-light bg-white px-4 py-3 transition-colors duration-150 hover:border-brand-blue hover:bg-brand-blue/[0.04]"
                              >
                                <div>
                                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-ink/50">
                                    {project.index} // {project.category}
                                  </span>
                                  <span className="mt-0.5 block font-display text-sm font-medium tracking-[-0.02em] text-ink group-hover/proj:text-brand-blue">
                                    {project.title}
                                  </span>
                                </div>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="h-4 w-4 shrink-0 text-ink/40 transition-all duration-150 group-hover/proj:text-brand-blue motion-safe:group-hover/proj:translate-x-0.5 motion-safe:group-hover/proj:-translate-y-0.5"
                                />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Box>
                </Reveal>
              );
            })}
          </BoxGrid>
        </Container>
      </section>

      {/* 3. WHO MADE WHAT MATRIX (DARK) */}
      <GradientBackdrop
        variant="section"
        className="border-t border-line-dark py-20 sm:py-24"
      >
        <Container tone="dark">
          <div className="border-b border-line-dark px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="dark" index="02">
                {teamPage.matrixEyebrow}
              </SectionLabel>
              <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <h2 className="font-display text-3xl tracking-[-0.02em] text-white sm:text-5xl">
                  <span className="font-light">
                    {teamPage.matrixTitleLight}
                  </span>{" "}
                  <span className="font-bold">{teamPage.matrixTitleBold}</span>
                </h2>
                <p className="max-w-md font-sans text-sm leading-relaxed text-white/75">
                  {teamPage.matrixNote}
                </p>
              </div>
            </Reveal>
          </div>

          <Box tone="dark" padding="none" corners>
            <div
              role="region"
              aria-label="Who made what contribution matrix"
              tabIndex={0}
              className="w-full overflow-x-auto"
            >
              <table className="w-full min-w-[860px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-line-dark">
                    <th
                      scope="col"
                      className="sticky left-0 z-10 min-w-[200px] border-r border-line-dark bg-blue-950 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.08em] text-blue-300"
                    >
                      [ member ]
                    </th>
                    {projects.map((project) => (
                      <th
                        key={project.slug}
                        scope="col"
                        className="border-r border-line-dark px-3 py-4 text-center last:border-r-0"
                      >
                        <Link
                          to={`/work/${project.slug}`}
                          title={project.title}
                          className="group inline-flex flex-col items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-white/75 transition-colors hover:text-blue-300"
                        >
                          <span>{project.index}</span>
                          <span className="text-[10px] text-white/45 group-hover:text-blue-300">
                            {project.title.replace("Project ", "")}
                          </span>
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {team.map((member) => (
                    <tr
                      key={member.index}
                      className="border-b border-line-dark last:border-b-0 transition-colors hover:bg-brand-blue/[0.08]"
                    >
                      <th
                        scope="row"
                        className="sticky left-0 z-10 border-r border-line-dark bg-blue-950/95 px-6 py-5 font-normal"
                      >
                        <span className="block font-display text-sm font-medium text-white">
                          {member.name}
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.08em] text-blue-300/80">
                          {member.initials} // {member.role.split(" ")[0]}
                        </span>
                      </th>
                      {projects.map((project) => {
                        const contributed = project.team.includes(member.name);
                        return (
                          <td
                            key={`${member.index}-${project.slug}`}
                            className="border-r border-line-dark px-3 py-5 text-center last:border-r-0"
                          >
                            {contributed ? (
                              <span className="inline-flex items-center justify-center">
                                <span
                                  aria-hidden="true"
                                  className="h-2.5 w-2.5 rounded-xs bg-brand-blue ring-4 ring-brand-blue/25"
                                />
                                <span className="sr-only">
                                  {member.name} contributed to {project.title}
                                </span>
                              </span>
                            ) : (
                              <span
                                aria-hidden="true"
                                className="font-mono text-xs text-white/20"
                              >
                                ·
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Box>
        </Container>
      </GradientBackdrop>
    </div>
  );
}
