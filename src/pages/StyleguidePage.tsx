import { useEffect, useState } from "react";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Container } from "@/components/layout/Container";
import { Box, BoxGrid } from "@/components/ui/Box";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Tag } from "@/components/ui/Tag";
import { Wordmark } from "@/components/ui/Wordmark";
import { AGENCY_NAME, SITE_CONTENT } from "@/data/content";

interface ColorTokenSpec {
  name: string;
  cssVar: string;
  swatchClass: string;
  onDarkText?: boolean;
  role: string;
}

const COLOR_TOKENS: ColorTokenSpec[] = [
  {
    name: "brand-blue",
    cssVar: "--color-brand-blue",
    swatchClass: "bg-brand-blue",
    onDarkText: true,
    role: "Primary CTA, active state, hover border, gradient core",
  },
  {
    name: "blue-950",
    cssVar: "--color-blue-950",
    swatchClass: "bg-blue-950",
    onDarkText: true,
    role: "Deep navy base for dark sections & hero backdrop",
  },
  {
    name: "blue-900",
    cssVar: "--color-blue-900",
    swatchClass: "bg-blue-900",
    onDarkText: true,
    role: "Mid-deep atmospheric layer & dark solid tags",
  },
  {
    name: "blue-700",
    cssVar: "--color-blue-700",
    swatchClass: "bg-blue-700",
    onDarkText: true,
    role: "Secondary glow ring & hover emphasis",
  },
  {
    name: "blue-300",
    cssVar: "--color-blue-300",
    swatchClass: "bg-blue-300",
    onDarkText: false,
    role: "Soft secondary glow, dark-mode focus ring & mono accents",
  },
  {
    name: "blue-100",
    cssVar: "--color-blue-100",
    swatchClass: "bg-blue-100",
    onDarkText: false,
    role: "Light surface solid tag fill & subtle highlight",
  },
  {
    name: "cream",
    cssVar: "--color-cream",
    swatchClass: "bg-cream border border-line-light",
    onDarkText: false,
    role: "Editorial light section canvas & footer surface",
  },
  {
    name: "ink",
    cssVar: "--color-ink",
    swatchClass: "bg-ink",
    onDarkText: true,
    role: "Primary text & outline borders on light surfaces",
  },
  {
    name: "white",
    cssVar: "--color-white",
    swatchClass: "bg-white border border-line-light",
    onDarkText: false,
    role: "Dark-surface text & inverted button background",
  },
  {
    name: "line-light",
    cssVar: "--color-line-light",
    swatchClass: "bg-line-light border border-line-light",
    onDarkText: false,
    role: "1px ruled borders & container guides on light/cream",
  },
  {
    name: "line-dark",
    cssVar: "--color-line-dark",
    swatchClass: "bg-blue-950 border border-line-dark relative overflow-hidden",
    onDarkText: true,
    role: "1px ruled borders & container guides on deep navy",
  },
];

function useCssTokenValues(vars: string[]): Record<string, string> {
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    const computed = getComputedStyle(document.documentElement);
    const next: Record<string, string> = {};
    for (const cssVar of vars) {
      next[cssVar] = computed.getPropertyValue(cssVar).trim();
    }
    setValues(next);
  }, [vars]);

  return values;
}

const CSS_VARS = COLOR_TOKENS.map((token) => token.cssVar);

export function StyleguidePage() {
  const tokenValues = useCssTokenValues(CSS_VARS);

  return (
    <div>
      {/* 01. HERO + GRADIENT BACKDROP (extends behind sticky Navbar via -mt-16) */}
      <GradientBackdrop variant="hero" className="-mt-16 pt-16">
        <Container tone="dark">
          <div className="px-6 py-16 sm:px-10 sm:py-24 lg:py-28">
            <Reveal index={0}>
              <SectionLabel tone="dark" index="00">
                {SITE_CONTENT.styleguide.label.replace(/^\[ | \]$/g, "")}
              </SectionLabel>
            </Reveal>

            <Reveal index={1}>
              <h1 className="mt-8 max-w-4xl font-display text-4xl leading-[1.06] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
                <span className="font-light">{SITE_CONTENT.styleguide.titleLight}</span>{" "}
                <span className="font-dot font-bold text-blue-300">meets</span>{" "}
                <span className="font-bold">{SITE_CONTENT.styleguide.titleBold}.</span>
              </h1>
            </Reveal>

            <Reveal index={2}>
              <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-white/75 sm:text-lg">
                {SITE_CONTENT.styleguide.subtitle}
              </p>
            </Reveal>

            <Reveal index={3}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Button href="#colors" variant="primary" size="md">
                  Explore tokens
                </Button>
                <Button href="#gradients" variant="outline" tone="dark" size="md">
                  Gradient variants
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Anchor Bar */}
          <BoxGrid cols={4} tone="dark" className="border-t border-line-dark">
            {[
              { idx: "01", label: "Color tokens", href: "#colors" },
              { idx: "02", label: "Typography", href: "#typography" },
              { idx: "03", label: "Buttons & Tags", href: "#controls" },
              { idx: "04", label: "Box & Gradients", href: "#boxes" },
            ].map((item) => (
              <Box
                key={item.idx}
                tone="dark"
                padding="sm"
                index={item.idx}
                href={item.href}
              >
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-white">
                  {item.label}
                </span>
              </Box>
            ))}
          </BoxGrid>
        </Container>
      </GradientBackdrop>

      {/* 02. COLOR SWATCHES (CREAM SURFACE) */}
      <section
        id="colors"
        data-surface="light"
        className="border-t border-line-light bg-cream py-20 text-ink sm:py-24"
      >
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="light" index="01">
                color tokens
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-4xl">
                <span className="font-light">Palette</span>{" "}
                <span className="font-bold">Architecture</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75">
                All color tokens live in <code className="font-code">src/styles/globals.css</code>{" "}
                via Tailwind v4 <code className="font-code">@theme</code>. Components consume semantic
                theme utilities with zero hardcoded hex values.
              </p>
            </Reveal>
          </div>

          <BoxGrid cols={3} tone="light">
            {COLOR_TOKENS.map((token, idx) => (
              <Reveal key={token.name} index={idx % 3}>
                <Box
                  tone="light"
                  padding="sm"
                  label={token.name}
                  index={String(idx + 1).padStart(2, "0")}
                  className="h-full"
                >
                  <div
                    className={`mb-5 flex h-24 w-full items-end justify-between rounded-xs p-3 ${token.swatchClass}`}
                  >
                    {token.name === "line-dark" ? (
                      <div
                        aria-hidden="true"
                        className="absolute inset-3 border border-line-dark"
                      />
                    ) : null}
                    <span
                      className={`relative z-10 font-code text-[11px] ${
                        token.onDarkText ? "text-white/90" : "text-ink/85"
                      }`}
                    >
                      {tokenValues[token.cssVar] || token.cssVar}
                    </span>
                  </div>
                  <p className="font-code text-[11px] text-ink/55">{token.cssVar}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{token.role}</p>
                </Box>
              </Reveal>
            ))}
            <Reveal index={2}>
              <Box
                tone="light"
                padding="sm"
                label="surface-rhythm"
                index="12"
                corners
                className="h-full"
              >
                <div className="mb-5 flex h-24 w-full items-center justify-between border border-line-light p-3">
                  <span className="font-dot text-3xl text-brand-blue">0–4px</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink/60">
                    No shadows
                  </span>
                </div>
                <p className="font-code text-[11px] text-ink/55">blue-950 ↔ cream</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  Sections alternate between deep atmospheric blue and warm cream for rhythmic contrast.
                </p>
              </Box>
            </Reveal>
          </BoxGrid>
        </Container>
      </section>

      {/* 03. TYPOGRAPHY & WEIGHTS (DARK SECTION) */}
      <GradientBackdrop variant="section" id="typography" className="border-t border-line-dark py-20 sm:py-24">
        <Container tone="dark">
          <div className="border-b border-line-dark px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="dark" index="02">
                typography &amp; weights
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] text-white sm:text-4xl">
                <span className="font-light">Self-hosted</span>{" "}
                <span className="font-bold">Type Specimen</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
                Five @fontsource families configured with <code className="font-code">font-display: swap</code>{" "}
                and preloaded critical latin weights.
              </p>
            </Reveal>
          </div>

          <BoxGrid cols={1} tone="dark">
            {/* Unbounded */}
            <Box tone="dark" padding="lg" label="font-display // Unbounded" index="300–700" corners>
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-display text-3xl leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl">
                    <span className="font-light">Digital products</span>{" "}
                    <span className="font-bold">built with rigor.</span>
                  </p>
                  <p className="mt-4 font-code text-xs text-blue-300">
                    Mixed weight headline: Unbounded 300 (Light) + Unbounded 700 (Bold), tracking -0.02em
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-5">
                  {[
                    { weight: "300", cls: "font-light", label: "Light" },
                    { weight: "400", cls: "font-normal", label: "Regular" },
                    { weight: "500", cls: "font-medium", label: "Medium" },
                    { weight: "700", cls: "font-bold", label: "Bold" },
                  ].map((w) => (
                    <div key={w.weight} className="border border-line-dark p-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/50">
                        {w.weight}
                      </span>
                      <p className={`mt-2 font-display text-xl text-white ${w.cls}`}>Aa</p>
                      <p className="mt-1 font-code text-[11px] text-blue-300">{w.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Box>

            {/* Doto */}
            <Box tone="dark" padding="lg" label="font-dot // Doto" index="200 / 400 / 700">
              <div className="grid gap-8 md:grid-cols-3">
                {SITE_CONTENT.stats.map((stat, i) => {
                  const weightCls =
                    i === 0 ? "font-extralight" : i === 1 ? "font-normal" : "font-bold";
                  const weightNum = i === 0 ? "200" : i === 1 ? "400" : "700";
                  return (
                    <div key={stat.label} className="border border-line-dark p-5">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-white/50">
                        <span>Weight {weightNum}</span>
                        <span>0{i + 1}</span>
                      </div>
                      <p className={`mt-4 font-dot text-5xl text-blue-300 sm:text-6xl ${weightCls}`}>
                        {stat.value}
                      </p>
                      <p className="mt-3 font-mono text-xs uppercase tracking-[0.08em] text-white">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/65">{stat.detail}</p>
                    </div>
                  );
                })}
              </div>
            </Box>
          </BoxGrid>

          <BoxGrid cols={3} tone="dark">
            {/* Inter */}
            <Box tone="dark" padding="md" label="font-sans // Inter" index="400 / 700">
              <p className="font-sans text-base font-normal leading-relaxed text-white/85">
                Inter 400 handles editorial paragraphs, case study narratives, and form descriptions
                with balanced x-height and crisp legibility.
              </p>
              <p className="mt-4 font-sans text-base font-bold text-white">
                Inter 700 provides clear UI emphasis inside body copy and tabular labels.
              </p>
            </Box>

            {/* JetBrains Mono */}
            <Box tone="dark" padding="md" label="font-mono // JetBrains Mono" index="200–500">
              <div className="space-y-3 uppercase tracking-[0.08em]">
                <p className="font-mono text-[11px] font-extralight text-white/60">
                  200 // Metadata readout
                </p>
                <p className="font-mono text-xs font-light text-white/75">
                  300 // [ bracket label ]
                </p>
                <p className="font-mono text-xs font-normal text-blue-300">
                  400 // 01 / 02 / 03 index
                </p>
                <p className="font-mono text-[13px] font-medium text-white">
                  500 // Primary button label
                </p>
              </div>
            </Box>

            {/* IBM Plex Mono */}
            <Box tone="dark" padding="md" label="font-code // IBM Plex Mono" index="400">
              <pre className="overflow-x-auto border border-line-dark bg-blue-950/80 p-4 font-code text-xs leading-relaxed text-blue-100">
{`const system = {
  grid: "12-col / 1280px",
  radius: "0px–4px",
  glow: "var(--color-brand-blue)",
};`}
              </pre>
              <p className="mt-3 font-code text-[11px] text-white/60">
                Technical captions, coordinate telemetry, and inline snippets.
              </p>
            </Box>
          </BoxGrid>
        </Container>
      </GradientBackdrop>

      {/* 04. BUTTONS & TAGS (LIGHT + DARK COMPARISON) */}
      <section
        id="controls"
        data-surface="light"
        className="border-t border-line-light bg-cream py-20 text-ink sm:py-24"
      >
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="light" index="03">
                buttons &amp; tags
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-4xl">
                <span className="font-light">Interactive</span>{" "}
                <span className="font-bold">Controls</span>
              </h2>
            </Reveal>
          </div>

          <BoxGrid cols={2} tone="light">
            {/* Light Surface Controls */}
            <Box tone="light" padding="lg" label="light surface // cream" corners>
              <div className="space-y-8">
                <div>
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/55">
                    Button variants &amp; sizes
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="lg">
                      Primary Large
                    </Button>
                    <Button variant="primary" size="md">
                      Primary Default
                    </Button>
                    <Button variant="primary" size="sm">
                      Small
                    </Button>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button variant="outline" tone="light" size="md">
                      Outline Light
                    </Button>
                    <Button variant="ghost" tone="light" size="md" withArrow>
                      Ghost Action
                    </Button>
                  </div>
                </div>

                <div className="border-t border-line-light pt-6">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/55">
                    Wordmark Button &amp; Plain (font-brand)
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Wordmark variant="button" />
                    <span className="inline-flex items-center justify-center rounded-xs border border-brand-blue bg-white px-3.5 py-2 font-brand text-sm font-bold tracking-[-0.02em] text-brand-blue">
                      {AGENCY_NAME} (Hover)
                    </span>
                    <Wordmark variant="plain" />
                  </div>
                </div>

                <div className="border-t border-line-light pt-6">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/55">
                    Tag variants
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Tag variant="bracket" tone="light">
                      web
                    </Tag>
                    <Tag variant="outline" tone="light">
                      design system
                    </Tag>
                    <Tag variant="solid" tone="light">
                      featured
                    </Tag>
                  </div>
                </div>
              </div>
            </Box>

            {/* Dark Surface Controls */}
            <Box
              tone="dark"
              padding="lg"
              label="dark surface // blue-950"
              corners
              className="bg-blue-950"
            >
              <div data-surface="dark" className="space-y-8">
                <div>
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-white/60">
                    Button variants (hover inverts primary)
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="lg">
                      Primary Large
                    </Button>
                    <Button variant="primary" size="md">
                      Primary Default
                    </Button>
                    <Button variant="primary" size="sm">
                      Small
                    </Button>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Button variant="outline" tone="dark" size="md">
                      Outline Dark
                    </Button>
                    <Button variant="ghost" tone="dark" size="md" withArrow>
                      Ghost Dark
                    </Button>
                  </div>
                </div>

                <div className="border-t border-line-dark pt-6">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-white/60">
                    Wordmark on Transparent Hero (Default + Hover)
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Wordmark variant="button" transparentOverHero />
                    <span className="inline-flex items-center justify-center rounded-xs border border-brand-blue bg-white px-3.5 py-2 font-brand text-sm font-bold tracking-[-0.02em] text-brand-blue">
                      {AGENCY_NAME} (Hover)
                    </span>
                  </div>
                </div>

                <div className="border-t border-line-dark pt-6">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-white/60">
                    Tag variants
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Tag variant="bracket" tone="dark">
                      engineering
                    </Tag>
                    <Tag variant="outline" tone="dark">
                      architecture
                    </Tag>
                    <Tag variant="solid" tone="dark">
                      v1.0 live
                    </Tag>
                  </div>
                </div>
              </div>
            </Box>
          </BoxGrid>
        </Container>
      </section>

      {/* 05. BOX SYSTEM: LIGHT & DARK VARIANTS */}
      <section
        id="boxes"
        data-surface="light"
        className="border-t border-line-light bg-cream pb-20 text-ink sm:pb-24"
      >
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="light" index="04">
                ruled box system
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-4xl">
                <span className="font-light">Collapsed</span>{" "}
                <span className="font-bold">Grid Modules</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75">
                Adjacent boxes collapse borders into a single ruled sheet. Hovering or focusing
                interactive boxes shifts the border to brand-blue and slides in the arrow indicator.
              </p>
            </Reveal>
          </div>

          <BoxGrid cols={3} tone="light">
            {SITE_CONTENT.projects.map((project, idx) => (
              <Reveal key={project.id} index={idx}>
                <Box
                  tone="light"
                  padding="lg"
                  corners
                  interactive
                  label={project.category}
                  index={project.index}
                  className="h-full"
                >
                  <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/55">
                    {project.client} // {project.year}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink/80">
                    {project.summary}
                  </p>
                  <div className="mt-6 border-t border-line-light pt-4 font-code text-xs text-brand-blue">
                    {project.metrics}
                  </div>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>
        </Container>
      </section>

      {/* Dark Box Variant inside Section Gradient */}
      <GradientBackdrop variant="section" className="border-t border-line-dark py-20 sm:py-24">
        <Container tone="dark">
          <div className="border-b border-line-dark px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="dark" index="05">
                dark box variant
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] text-white sm:text-4xl">
                <span className="font-light">Team &amp;</span>{" "}
                <span className="font-bold">Dark Grid</span>
              </h2>
            </Reveal>
          </div>

          <BoxGrid cols={2} tone="dark">
            {SITE_CONTENT.team.slice(0, 4).map((member, idx) => (
              <Reveal key={member.index} index={idx}>
                <Box
                  tone="dark"
                  padding="lg"
                  corners
                  interactive
                  label="senior"
                  index={member.index}
                  className="h-full"
                >
                  <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-white">
                    {member.name}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-blue-300">
                    {member.role}
                  </p>
                  <p className="mt-6 border-t border-line-dark pt-4 font-code text-xs text-white/70">
                    {member.focus}
                  </p>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>
        </Container>
      </GradientBackdrop>

      {/* 06. THREE GRADIENT VARIANTS SHOWCASE */}
      <section
        id="gradients"
        data-surface="light"
        className="border-t border-line-light bg-cream py-20 text-ink sm:py-24"
      >
        <Container tone="light">
          <div className="border-b border-line-light px-6 py-10 sm:px-10">
            <Reveal>
              <SectionLabel tone="light" index="06">
                signature gradient
              </SectionLabel>
              <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-4xl">
                <span className="font-light">Three Backdrop</span>{" "}
                <span className="font-bold">Variants</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75">
                Pure CSS glowing radial bulb (<code className="font-code">hero</code>,{" "}
                <code className="font-code">section</code>, <code className="font-code">cta</code>)
                over <code className="font-code">blue-950</code> with radial-masked 1px grid and
                4% SVG film-grain noise.
              </p>
            </Reveal>
          </div>

          <BoxGrid cols={3} tone="light">
            {(
              [
                {
                  variant: "hero",
                  index: "01",
                  desc: "High-intensity bottom-center glow for opening hero bands.",
                },
                {
                  variant: "section",
                  index: "02",
                  desc: "Calmer horizon luminosity for mid-page technical content.",
                },
                {
                  variant: "cta",
                  index: "03",
                  desc: "Focused core behind closing conversion and contact bands.",
                },
              ] as const
            ).map((item, idx) => (
              <Reveal key={item.variant} index={idx}>
                <Box
                  tone="light"
                  padding="sm"
                  label={`variant="${item.variant}"`}
                  index={item.index}
                  className="h-full"
                >
                  <GradientBackdrop
                    variant={item.variant}
                    className="flex h-56 flex-col justify-between border border-line-dark p-6"
                  >
                    <Tag variant="bracket" tone="dark">
                      {item.variant}
                    </Tag>
                    <div>
                      <p className="font-dot text-3xl text-white">0{idx + 1}</p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-blue-300">
                        GradientBackdrop
                      </p>
                    </div>
                  </GradientBackdrop>
                  <p className="mt-4 text-sm leading-relaxed text-ink/80">{item.desc}</p>
                </Box>
              </Reveal>
            ))}
          </BoxGrid>
        </Container>
      </section>

      {/* Closing CTA Band using GradientBackdrop variant="cta" */}
      <GradientBackdrop variant="cta" className="border-t border-line-dark py-20 sm:py-24">
        <Container tone="dark" innerClassName="px-6 py-12 sm:px-10">
          <Reveal>
            <SectionLabel tone="dark" index="07">
              closing cta band
            </SectionLabel>
            <div className="mt-6 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <h2 className="max-w-2xl font-display text-3xl leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl">
                  <span className="font-light">{SITE_CONTENT.footer.heading.split(" ").slice(0, 3).join(" ")}</span>{" "}
                  <span className="font-bold">{SITE_CONTENT.footer.heading.split(" ").slice(3).join(" ")}</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                  {SITE_CONTENT.footer.subheading}
                </p>
              </div>
              <Button to="/contact" variant="primary" size="lg">
                {SITE_CONTENT.nav.cta.label}
              </Button>
            </div>
          </Reveal>
        </Container>
      </GradientBackdrop>
    </div>
  );
}
