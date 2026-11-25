export const AGENCY_NAME = "AgencyName";

export interface NavItem {
  number: string;
  label: string;
  to: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface HeroFact {
  text: string;
}

export type ThumbnailPattern =
  | "grid"
  | "radial"
  | "bars"
  | "matrix"
  | "wave"
  | "frame";

export interface ProjectPlaceholder {
  id: string;
  slug: string;
  index: string;
  title: string;
  client: string;
  category: string;
  year: string;
  maker: string;
  summary: string;
  metrics: string;
  thumbnailPattern: ThumbnailPattern;
}

export interface PillarPlaceholder {
  index: string;
  label: string;
  title: string;
  description: string;
}

export type CapabilityIconName =
  | "globe"
  | "pen-tool"
  | "layers"
  | "code"
  | "activity"
  | "cpu";

export interface CapabilityPlaceholder {
  index: string;
  tag: string;
  title: string;
  description: string;
  icon: CapabilityIconName;
}

export interface TeamMemberPlaceholder {
  index: string;
  name: string;
  role: string;
  focus: string;
}

export interface StatPlaceholder {
  value: string;
  label: string;
  detail: string;
}

export const SITE_CONTENT = {
  brand: {
    name: AGENCY_NAME,
    tagline: "Digital Systems & Creative Engineering",
    description:
      "An independent creative technology studio crafting resilient web platforms, design systems, and tactile digital products.",
    email: "hello@agencyname.com",
    location: "Montreal / Zurich — Remote",
    coordinates: "45.5017° N / 73.5673° W",
    copyrightYear: "2026",
  },
  nav: {
    items: [
      { number: "01", label: "Work", to: "/work" },
      { number: "02", label: "Team", to: "/team" },
      { number: "03", label: "Studio", to: "/studio" },
      { number: "04", label: "Contact", to: "/contact" },
    ] satisfies NavItem[],
    cta: {
      label: "Get in touch",
      to: "/contact",
    },
    styleguideLink: {
      label: "Styleguide",
      to: "/styleguide",
    },
  },
  home: {
    hero: {
      eyebrow: "Portfolio 2026",
      headlineLead: "Crafting",
      headlineAccent: "resilient",
      headlineTail: "digital systems.",
      subtext:
        "We partner with ambitious founders and product teams to design crisp interfaces, scalable design systems, and high-speed web engineering.",
      primaryCta: {
        label: "View our work",
        to: "/work",
      },
      secondaryCta: {
        label: "Meet the team",
        to: "/team",
      },
      facts: [
        { text: "12 projects" },
        { text: "4 makers" },
        { text: "since 2024" },
        { text: "2 timezones" },
      ] satisfies HeroFact[],
    },
    selectedWork: {
      index: "01",
      eyebrow: "selected work",
      headlineLight: "Recent",
      headlineBold: "Case Studies",
      subtext:
        "Hover or pause to inspect individual builds. Each module opens its full technical case study.",
    },
    statement: {
      index: "02",
      eyebrow: "our discipline",
      headlineLight: "Sharp Editorial Systems.",
      headlineBold: "Resilient Web Engineering.",
      pillars: [
        {
          index: "01",
          label: "how we work",
          title: "Senior teams, zero layers",
          description:
            "Every engagement is led directly by principal designers and engineers working in tight weekly ship cycles.",
        },
        {
          index: "02",
          label: "what we value",
          title: "Clarity over ornament",
          description:
            "We favor structured typographic grids, purposeful motion, and interfaces that remain fast under real load.",
        },
        {
          index: "03",
          label: "what we build",
          title: "End-to-end digital craft",
          description:
            "From brand foundations and interactive product sites to multi-platform React architectures and AI tooling.",
        },
      ] satisfies PillarPlaceholder[],
    },
    capabilities: {
      index: "03",
      eyebrow: "capabilities",
      headlineLight: "Core",
      headlineBold: "Disciplines",
      subtext:
        "Six integrated practices connecting visual direction directly to production code.",
      items: [
        {
          index: "01",
          tag: "web",
          title: "Web",
          description:
            "Responsive marketing architectures and editorial flagships tuned for Core Web Vitals.",
          icon: "globe",
        },
        {
          index: "02",
          tag: "design",
          title: "Design",
          description:
            "Tokenized UI systems, grid-first product interfaces, and accessible component libraries.",
          icon: "pen-tool",
        },
        {
          index: "03",
          tag: "branding",
          title: "Branding",
          description:
            "Technical visual identities, typographic direction, and modular design guidelines.",
          icon: "layers",
        },
        {
          index: "04",
          tag: "development",
          title: "Development",
          description:
            "Type-safe React, TypeScript, and edge-ready frontend engineering built for longevity.",
          icon: "code",
        },
        {
          index: "05",
          tag: "motion",
          title: "Motion",
          description:
            "Compositor-first interactions, tactile micro-transitions, and reduced-motion discipline.",
          icon: "activity",
        },
        {
          index: "06",
          tag: "ai",
          title: "AI",
          description:
            "Applied LLM workflows, structured interfaces, and evaluation-driven agent experiences.",
          icon: "cpu",
        },
      ] satisfies CapabilityPlaceholder[],
    },
  },
  footer: {
    heading: "Ready to engineer what comes next?",
    subheading: "Accepting select product and brand engineering engagements for Q2–Q3.",
    columns: {
      navigationTitle: "[ navigation ]",
      connectTitle: "[ connect ]",
      directTitle: "[ direct ]",
    },
    socials: [
      { label: "GitHub", handle: "@agencyname", href: "https://github.com" },
      { label: "X / Twitter", handle: "@agencyname", href: "https://x.com" },
      { label: "LinkedIn", handle: "AgencyName", href: "https://linkedin.com" },
      { label: "Read.cv", handle: "agencyname", href: "https://read.cv" },
    ] satisfies SocialLink[],
    legalLine: `© 2026 ${AGENCY_NAME}. All rights reserved. Built with precision.`,
    backToTopLabel: "Back to top",
  },
  stats: [
    {
      value: "42+",
      label: "Shipped Systems",
      detail: "Production platforms, design systems, and interactive tools.",
    },
    {
      value: "99.9%",
      label: "Core Vitals Target",
      detail: "Sub-second interactive loads and strict accessibility compliance.",
    },
    {
      value: "06",
      label: "Senior Specialists",
      detail: "Principal engineers and art directors working directly with clients.",
    },
  ] satisfies StatPlaceholder[],
  projects: [
    {
      id: "project-alpha",
      slug: "project-alpha",
      index: "01",
      title: "Project Alpha",
      client: "Client Northwind",
      category: "web",
      year: "2026",
      maker: "Member One",
      summary:
        "Modular telemetry console and multi-brand design system engineered for high-frequency logistics operators.",
      metrics: "38% faster task completion",
      thumbnailPattern: "grid",
    },
    {
      id: "project-beta",
      slug: "project-beta",
      index: "02",
      title: "Project Beta",
      client: "Client Meridian",
      category: "design",
      year: "2025",
      maker: "Member Two",
      summary:
        "Editorial commerce architecture and interactive product configurator built on a strict typographic grid.",
      metrics: "1.1s LCP across mobile",
      thumbnailPattern: "radial",
    },
    {
      id: "project-gamma",
      slug: "project-gamma",
      index: "03",
      title: "Project Gamma",
      client: "Client Solis",
      category: "branding",
      year: "2025",
      maker: "Member Three",
      summary:
        "Visual identity, motion language, and developer documentation portal for an open-source hardware lab.",
      metrics: "4.2x developer adoption",
      thumbnailPattern: "bars",
    },
    {
      id: "project-delta",
      slug: "project-delta",
      index: "04",
      title: "Project Delta",
      client: "Client Kestrel",
      category: "development",
      year: "2025",
      maker: "Member Four",
      summary:
        "Real-time financial research workbench with keyboard-first navigation and tokenized dark/light themes.",
      metrics: "60fps table virtualization",
      thumbnailPattern: "matrix",
    },
    {
      id: "project-epsilon",
      slug: "project-epsilon",
      index: "05",
      title: "Project Epsilon",
      client: "Client Vesper",
      category: "motion",
      year: "2024",
      maker: "Member One",
      summary:
        "Spatial storytelling microsite combining choreographed scroll transitions with sub-second static delivery.",
      metrics: "99 Lighthouse performance",
      thumbnailPattern: "wave",
    },
    {
      id: "project-zeta",
      slug: "project-zeta",
      index: "06",
      title: "Project Zeta",
      client: "Client Halcyon",
      category: "ai",
      year: "2026",
      maker: "Member Two",
      summary:
        "Structured prompt-evaluation studio and audit-log interface for enterprise compliance workflows.",
      metrics: "2.8x faster review cycles",
      thumbnailPattern: "frame",
    },
  ] satisfies ProjectPlaceholder[],
  team: [
    {
      index: "01",
      name: "Member One",
      role: "Principal Creative Technologist",
      focus: "Architecture, WebGL, Design Systems",
    },
    {
      index: "02",
      name: "Member Two",
      role: "Art Director & Typography Lead",
      focus: "Editorial Grids, Brand Systems, Motion",
    },
    {
      index: "03",
      name: "Member Three",
      role: "Staff Frontend Engineer",
      focus: "Performance, Accessibility, React",
    },
  ] satisfies TeamMemberPlaceholder[],
  styleguide: {
    label: "[ design system v1.0 ]",
    titleLight: "Precision",
    titleBold: "Foundations",
    subtitle:
      "Living token reference, typographic scale, ruled box architecture, and atmospheric gradient system.",
  },
} as const;
