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

export interface HomeStatItem {
  index: string;
  label: string;
  target: number;
  suffix?: string;
  padZero?: boolean;
  detail: string;
}

export interface ProcessStepItem {
  index: string;
  stepTag: string;
  title: string;
  description: string;
}

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export interface TeamMemberSocial {
  platform: "github" | "x" | "linkedin";
  href: string;
}

export interface TeamMemberPlaceholder {
  index: string;
  name: string;
  role: string;
  focus: string;
  initials: string;
  portraitSeed: "a" | "b" | "c" | "d";
  socials: TeamMemberSocial[];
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
    statsBand: {
      index: "04",
      eyebrow: "telemetry",
      headlineLight: "Measured",
      headlineBold: "Output",
      items: [
        {
          index: "01",
          label: "projects",
          target: 24,
          suffix: "+",
          detail: "Flagship sites, product builds, and design systems shipped.",
        },
        {
          index: "02",
          label: "collaborators",
          target: 14,
          detail: "Specialist writers, 3D artists, and engineers in our network.",
        },
        {
          index: "03",
          label: "clients",
          target: 18,
          detail: "Seed-to-Series B startups and independent research labs.",
        },
        {
          index: "04",
          label: "years",
          target: 3,
          padZero: true,
          suffix: "+",
          detail: "Focused studio practice across North America and Europe.",
        },
      ] satisfies HomeStatItem[],
    },
    teamPreview: {
      index: "05",
      eyebrow: "makers",
      headlineLight: "Built by",
      headlineBold: "Principals",
      subtext:
        "Four senior partners working hands-on from first wireframe to production deploy.",
      ctaLabel: "Meet the full team",
      ctaTo: "/team",
    },
    process: {
      index: "06",
      eyebrow: "process",
      headlineLight: "Step 01",
      headlineBold: "to Step 05",
      subtext:
        "A disciplined five-stage cadence engineered to keep scope sharp and momentum continuous.",
      steps: [
        {
          index: "01",
          stepTag: "step 01",
          title: "Discovery",
          description:
            "Audit product goals, technical constraints, and audience positioning before drawing a grid.",
        },
        {
          index: "02",
          stepTag: "step 02",
          title: "Design",
          description:
            "Establish typographic hierarchy, interactive prototypes, and tokenized UI foundations.",
        },
        {
          index: "03",
          stepTag: "step 03",
          title: "Build",
          description:
            "Implement clean React + TypeScript components with strict accessibility and motion budgets.",
        },
        {
          index: "04",
          stepTag: "step 04",
          title: "Launch",
          description:
            "Run cross-viewport QA, Core Web Vitals tuning, and seamless edge deployment.",
        },
        {
          index: "05",
          stepTag: "step 05",
          title: "Support",
          description:
            "Iterate on live telemetry, ship new modules, and train internal product teams.",
        },
      ] satisfies ProcessStepItem[],
    },
    faq: {
      index: "07",
      eyebrow: "faq",
      headlineLight: "Working",
      headlineBold: "Questions",
      subtext:
        "Clear answers on timelines, team structure, and how we collaborate with existing engineering orgs.",
      items: [
        {
          index: "01",
          question: "What does a typical engagement timeline look like?",
          answer:
            "Marketing flagships and design systems typically ship in 5 to 8 weeks. Full product frontends or multi-surface platforms run 8 to 14 weeks with weekly live staging previews.",
        },
        {
          index: "02",
          question: "Who will actually work on our project day to day?",
          answer:
            "You work directly with the four principals listed on this site—never handed off to junior account layers. Every sprint includes direct Slack access and weekly working demos.",
        },
        {
          index: "03",
          question: "Do you handle both visual design and production frontend code?",
          answer:
            "Yes. Our value comes from unifying art direction and engineering under one roof so typography, motion timing, and accessibility survive intact into production.",
        },
        {
          index: "04",
          question: "Can you integrate into our existing React or TypeScript codebase?",
          answer:
            "Routinely. We work via pull requests inside your repository, align with your CI/CD and linting rules, and leave clean documentation for your internal team.",
        },
        {
          index: "05",
          question: "How are engagements structured and priced?",
          answer:
            "We offer fixed-scope sprint packages for defined launches or monthly embedded retainers for evolving product teams. Reach out with your target window for a concise breakdown.",
        },
      ] satisfies FaqItem[],
    },
    ctaBand: {
      index: "08",
      eyebrow: "start a build",
      headlineLight: "Have a system",
      headlineBold: "worth engineering?",
      subtext:
        "Tell us what you are shipping next. We reply within one business day with availability and an honest scope.",
      chatLabel: "Prefer to chat?",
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
      initials: "M1",
      portraitSeed: "a",
      socials: [
        { platform: "github", href: "https://github.com" },
        { platform: "x", href: "https://x.com" },
        { platform: "linkedin", href: "https://linkedin.com" },
      ],
    },
    {
      index: "02",
      name: "Member Two",
      role: "Art Director & Typography Lead",
      focus: "Editorial Grids, Brand Systems, Motion",
      initials: "M2",
      portraitSeed: "b",
      socials: [
        { platform: "x", href: "https://x.com" },
        { platform: "linkedin", href: "https://linkedin.com" },
      ],
    },
    {
      index: "03",
      name: "Member Three",
      role: "Staff Frontend Engineer",
      focus: "Performance, Accessibility, React",
      initials: "M3",
      portraitSeed: "c",
      socials: [
        { platform: "github", href: "https://github.com" },
        { platform: "linkedin", href: "https://linkedin.com" },
      ],
    },
    {
      index: "04",
      name: "Member Four",
      role: "Design Engineer & AI Systems",
      focus: "Interactive Prototypes, LLM Tooling",
      initials: "M4",
      portraitSeed: "d",
      socials: [
        { platform: "github", href: "https://github.com" },
        { platform: "x", href: "https://x.com" },
      ],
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
