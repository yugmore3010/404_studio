export const AGENCY_NAME = "404 Studio";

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

export type ProjectCategory = "web" | "design" | "brand" | "dev";

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  span: "full" | "wide" | "narrow";
}

export interface ProjectStory {
  challenge: string;
  approach: string;
  result: string;
}

export interface ProjectPlaceholder {
  id: string;
  slug: string;
  index: string;
  title: string;
  client: string;
  category: ProjectCategory;
  role: string;
  year: string;
  maker: string;
  team: string[];
  summary: string;
  metrics: string;
  stack: string[];
  heroImage: string;
  story: ProjectStory;
  gallery: ProjectGalleryItem[];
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
  id: string;
  slug: string;
  index: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  skills: string[];
  selectedProjectSlugs: string[];
  initials: string;
  portraitSeed: "a" | "b" | "c" | "d" | "e";
  socials: TeamMemberSocial[];
}

export interface StudioValueItem {
  index: string;
  label: string;
  title: string;
  description: string;
}

export interface StudioMilestoneItem {
  year: string;
  quarter: string;
  title: string;
  description: string;
}

export interface StudioToolItem {
  index: string;
  category: string;
  name: string;
  note: string;
}

export interface StatPlaceholder {
  value: string;
  label: string;
  detail: string;
}

export const WORK_FILTERS: Array<{ id: "all" | ProjectCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "design", label: "Design" },
  { id: "brand", label: "Brand" },
  { id: "dev", label: "Dev" },
];

export const SITE_CONTENT = {
  brand: {
    name: AGENCY_NAME,
    tagline: "Digital Systems & Creative Engineering",
    description:
      "An independent creative technology studio crafting resilient web platforms, design systems, and tactile digital products.",
    email: "hello@404studio.com",
    whatsapp: "+1 (514) 555-0148",
    whatsappHref: "https://wa.me/15145550148",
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
        { text: "5 makers" },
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
          target: 5,
          padZero: true,
          detail: "Core partners and discipline leads building every release.",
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
        "Five senior partners working hands-on from first wireframe to production deploy.",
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
            "You work directly with the five principals listed on this site—never handed off to junior account layers. Every sprint includes direct Slack access and weekly working demos.",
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
  workPage: {
    eyebrow: "selected archive",
    headlineLight: "Selected",
    headlineBold: "Work.",
    subtext:
      "Twelve production builds across web platforms, design systems, technical brand identities, and frontend engineering.",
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
      { label: "GitHub", handle: "@404studio", href: "https://github.com" },
      { label: "X / Twitter", handle: "@404studio", href: "https://x.com" },
      { label: "LinkedIn", handle: AGENCY_NAME, href: "https://linkedin.com" },
      { label: "Read.cv", handle: "404studio", href: "https://read.cv" },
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
      value: "05",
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
      role: "Web Architecture & Telemetry UI",
      year: "2026",
      maker: "Abhishek Yadav",
      team: ["Abhishek Yadav", "Sanjeev Aluwala"],
      summary:
        "Modular telemetry console and multi-brand flagship engineered for high-frequency logistics operators.",
      metrics: "38% faster task completion",
      stack: ["React 18", "TypeScript", "Tailwind v4", "WebSockets"],
      heroImage: "/images/projects/project-01-hero.svg",
      story: {
        challenge:
          "Northwind's legacy dispatch portal fragmented live fleet telemetry across four slow views, forcing operators to switch tabs during peak routing windows.",
        approach:
          "We unified the command surface onto a 12-column ruled grid with keyboard-driven filtering, streaming status cells, and strict color-token contrast.",
        result:
          "Dispatchers cut route-resolution time by 38% in field trials while maintaining sub-100ms interaction latency on mid-tier hardware.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Alpha modular console grid architecture",
          caption: "FIG 01 // Multi-pane dispatch workspace layout",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Project Alpha live latency telemetry ring",
          caption: "FIG 02 // Real-time throughput curve",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Project Alpha light editorial reporting view",
          caption: "FIG 03 // Print-ready operator summary cards",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Project Alpha typographic scale specification",
          caption: "FIG 04 // Tabular mono hierarchy & alert states",
          span: "wide",
        },
      ],
    },
    {
      id: "project-beta",
      slug: "project-beta",
      index: "02",
      title: "Project Beta",
      client: "Client Meridian",
      category: "design",
      role: "Design System & Configurator UX",
      year: "2026",
      maker: "Yug More",
      team: ["Yug More", "Sangram Ghorpade"],
      summary:
        "Editorial commerce architecture and interactive hardware configurator built on a strict typographic grid.",
      metrics: "1.1s LCP across mobile",
      stack: ["Figma Tokens", "React", "Framer Motion", "CSS Grid"],
      heroImage: "/images/projects/project-02-hero.svg",
      story: {
        challenge:
          "Meridian needed one cohesive design language spanning editorial launches, technical spec sheets, and a custom modular hardware builder.",
        approach:
          "We authored 64 semantic tokens, built interactive specification tables, and paired crisp line borders with zero-shift motion previews.",
        result:
          "Checkout completion rose 27% on mobile and engineering onboarding time dropped by half across three product squads.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Project Beta editorial typography specimen",
          caption: "FIG 01 // Display and mono spec sheet pairing",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Beta component token matrix",
          caption: "FIG 02 // Dark-surface configurator shell",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Project Beta Core Web Vitals benchmark",
          caption: "FIG 03 // Mobile LCP optimization profile",
          span: "full",
        },
      ],
    },
    {
      id: "project-gamma",
      slug: "project-gamma",
      index: "03",
      title: "Project Gamma",
      client: "Client Solis",
      category: "brand",
      role: "Brand Identity & Docs Portal",
      year: "2025",
      maker: "Sanjeev Aluwala",
      team: ["Yug More", "Sanjeev Aluwala", "Siddesh More"],
      summary:
        "Visual identity, motion language, and developer documentation portal for an open-source hardware lab.",
      metrics: "4.2x developer adoption",
      stack: ["Brand Guidelines", "MDX", "Vite", "SVG Motion"],
      heroImage: "/images/projects/project-03-hero.svg",
      story: {
        challenge:
          "Solis had strong open-source firmware adoption but lacked a recognizable visual system to anchor hardware releases and technical docs.",
        approach:
          "We designed a blueprint-inspired identity built around electric cobalt accents, dot-matrix numerals, and copy-pasteable hardware schematics.",
        result:
          "Documentation engagement quadrupled within two quarters and partner SDK contributions increased 4.2x.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Project Gamma identity telemetry emblem",
          caption: "FIG 01 // Brand geometry & signal bars",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Gamma developer portal grid",
          caption: "FIG 02 // Interactive API & firmware index",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Project Gamma cream documentation layout",
          caption: "FIG 03 // High-contrast reading surface",
          span: "full",
        },
      ],
    },
    {
      id: "project-delta",
      slug: "project-delta",
      index: "04",
      title: "Project Delta",
      client: "Client Kestrel",
      category: "dev",
      role: "Frontend Architecture & Virtualization",
      year: "2025",
      maker: "Sangram Ghorpade",
      team: ["Sanjeev Aluwala", "Sangram Ghorpade"],
      summary:
        "Real-time financial research workbench with keyboard-first navigation and tokenized dark/light themes.",
      metrics: "60fps table virtualization",
      stack: ["React 18", "TypeScript", "TanStack Virtual", "Web Workers"],
      heroImage: "/images/projects/project-04-hero.svg",
      story: {
        challenge:
          "Analysts queried 50,000+ instrument rows per workspace, causing main-thread stalls during rapid keyboard filtering and sorting.",
        approach:
          "We moved index filtering into a dedicated Web Worker and built a virtualized grid with deterministic cell heights and zero-alloc updates.",
        result:
          "Sustained 60fps scrolling on large datasets and eliminated input lag across all analyst keyboard shortcuts.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Delta virtualized matrix workbench",
          caption: "FIG 01 // Multi-column research grid",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Project Delta light theme report drawer",
          caption: "FIG 02 // Dual-surface export panel",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Project Delta frame-time distribution",
          caption: "FIG 03 // Sub-16ms frame budget telemetry",
          span: "full",
        },
      ],
    },
    {
      id: "project-epsilon",
      slug: "project-epsilon",
      index: "05",
      title: "Project Epsilon",
      client: "Client Vesper",
      category: "web",
      role: "Editorial Web & Scroll Choreography",
      year: "2025",
      maker: "Abhishek Yadav",
      team: ["Abhishek Yadav", "Yug More", "Siddesh More"],
      summary:
        "Spatial storytelling microsite combining choreographed scroll transitions with sub-second static delivery.",
      metrics: "99 Lighthouse performance",
      stack: ["React", "Framer Motion", "Vite", "Self-hosted Fonts"],
      heroImage: "/images/projects/project-05-hero.svg",
      story: {
        challenge:
          "Vesper wanted a launch film experience for a spatial audio release without shipping heavy video payloads on cellular connections.",
        approach:
          "We replaced multi-megabyte video loops with layered CSS radial lighting, compositor-only motion curves, and lightweight SVG vector waves.",
        result:
          "Achieved 99 Lighthouse Performance on mobile while doubling average time-on-page compared to their prior release.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Project Epsilon acoustic wave diagram",
          caption: "FIG 01 // Harmonic motion curve mapping",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Project Epsilon editorial chapter opener",
          caption: "FIG 02 // Cream chapter & release notes",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Epsilon audio spec breakdown",
          caption: "FIG 03 // Spatial channel routing spec",
          span: "full",
        },
      ],
    },
    {
      id: "project-zeta",
      slug: "project-zeta",
      index: "06",
      title: "Project Zeta",
      client: "Client Halcyon",
      category: "design",
      role: "AI Evaluation UI & Design System",
      year: "2026",
      maker: "Siddesh More",
      team: ["Sangram Ghorpade", "Siddesh More"],
      summary:
        "Structured prompt-evaluation studio and audit-log interface for enterprise compliance workflows.",
      metrics: "2.8x faster review cycles",
      stack: ["Design System", "React", "TypeScript", "Diff Engine"],
      heroImage: "/images/projects/project-06-hero.svg",
      story: {
        challenge:
          "Compliance teams reviewed hundreds of model outputs daily inside plain JSON dumps with no visual diffing or provenance markers.",
        approach:
          "We created a ruled side-by-side comparison grid highlighting citations, confidence thresholds, and keyboard-triaged approval states.",
        result:
          "Audit throughput improved 2.8x while cutting reviewer misclassifications during quarterly SOC2 checks.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Project Zeta structured audit diff panel",
          caption: "FIG 01 // Side-by-side citation diffing",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Project Zeta pass-rate telemetry",
          caption: "FIG 02 // Regression run scoring",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Project Zeta mono log typography",
          caption: "FIG 03 // Audit log readability spec",
          span: "full",
        },
      ],
    },
    {
      id: "project-eta",
      slug: "project-eta",
      index: "07",
      title: "Project Eta",
      client: "Client Boreal",
      category: "brand",
      role: "Technical Identity & Web Flagship",
      year: "2025",
      maker: "Yug More",
      team: ["Abhishek Yadav", "Yug More"],
      summary:
        "Architectural visual identity and investor portal for an autonomous grid-storage infrastructure company.",
      metrics: "3.4x inbound enterprise demos",
      stack: ["Identity System", "React", "Tailwind v4", "SVG Art"],
      heroImage: "/images/projects/project-07-hero.svg",
      story: {
        challenge:
          "Boreal was transitioning from research spin-out to commercial utility contracts and needed an authoritative digital presence.",
        approach:
          "We anchored the brand in structural elevation diagrams, disciplined cream white-space, and live substation capacity readouts.",
        result:
          "Qualified enterprise demo requests grew 3.4x within 60 days of the Series A announcement.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Project Eta grid storage brand book",
          caption: "FIG 01 // Elevation grid & mono wordmark",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Eta capacity readout screen",
          caption: "FIG 02 // Substation telemetry overview",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Project Eta partner dossier layout",
          caption: "FIG 03 // Technical spec sheet template",
          span: "full",
        },
      ],
    },
    {
      id: "project-theta",
      slug: "project-theta",
      index: "08",
      title: "Project Theta",
      client: "Client Vector",
      category: "dev",
      role: "Design-to-Code Token Pipeline",
      year: "2026",
      maker: "Sanjeev Aluwala",
      team: ["Sanjeev Aluwala", "Sangram Ghorpade", "Siddesh More"],
      summary:
        "Automated multi-theme CSS token compiler and live visual regression playground for distributed product teams.",
      metrics: "100% token parity",
      stack: ["TypeScript", "Style Dictionary", "Tailwind v4", "Vite"],
      heroImage: "/images/projects/project-08-hero.svg",
      story: {
        challenge:
          "Vector maintained separate dark console and cream editorial surfaces whose spacing and border tokens frequently drifted out of sync.",
        approach:
          "We built a single-source token compiler emitting Tailwind v4 @theme definitions alongside an interactive side-by-side preview matrix.",
        result:
          "Eliminated manual CSS overrides and guaranteed strict visual parity across four customer-facing applications.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Project Theta dual light and dark surface preview",
          caption: "FIG 01 // Cream vs. deep navy parity matrix",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Theta compiler architecture",
          caption: "FIG 02 // Automated @theme token pipeline",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Project Theta type scale verification",
          caption: "FIG 03 // Cross-surface contrast assertions",
          span: "full",
        },
      ],
    },
    {
      id: "project-iota",
      slug: "project-iota",
      index: "09",
      title: "Project Iota",
      client: "Client Stratum",
      category: "web",
      role: "Marketing Platform & Case Archive",
      year: "2024",
      maker: "Abhishek Yadav",
      team: ["Abhishek Yadav", "Sanjeev Aluwala"],
      summary:
        "Modular B2B marketing platform with instant URL-synced filtering and static edge caching.",
      metrics: "0.8s global TTFB",
      stack: ["React Router", "TypeScript", "Vite", "Edge CDN"],
      heroImage: "/images/projects/project-09-hero.svg",
      story: {
        challenge:
          "Stratum's previous CMS-heavy site suffered slow page transitions and broken shareable filter URLs for regional sales teams.",
        approach:
          "We re-architected the archive as a typed static bundle with URL query-param state, accessible filter chips, and crisp layout transitions.",
        result:
          "Global TTFB dropped below 0.8s and regional teams gained shareable, deep-linked solution views.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Iota isometric layered routing",
          caption: "FIG 01 // Layered archive filtering views",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Project Iota edge latency distribution",
          caption: "FIG 02 // Edge cache hit telemetry",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Project Iota regional solution cards",
          caption: "FIG 03 // Shareable query-synced cards",
          span: "full",
        },
      ],
    },
    {
      id: "project-kappa",
      slug: "project-kappa",
      index: "10",
      title: "Project Kappa",
      client: "Client Helix",
      category: "design",
      role: "Instrument UI & Accessibility Audit",
      year: "2025",
      maker: "Sangram Ghorpade",
      team: ["Yug More", "Sangram Ghorpade", "Siddesh More"],
      summary:
        "High-contrast lab telemetry interface engineered for WCAG AA compliance under low-light laboratory conditions.",
      metrics: "Zero a11y audit defects",
      stack: ["WCAG 2.2 AA", "Figma", "React", "Reduced Motion"],
      heroImage: "/images/projects/project-10-hero.svg",
      story: {
        challenge:
          "Benchtop lab operators struggled with low-contrast gray text and hover-only tooltips on touch-enabled diagnostic displays.",
        approach:
          "We rebuilt the palette around deep navy and crisp cobalt accents, enlarged hit targets, and surfaced focus/touch metadata natively.",
        result:
          "Passed third-party WCAG 2.2 AA certification with zero critical findings and reduced operator input errors.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Project Kappa contrast and node layout",
          caption: "FIG 01 // Diagnostic crosshair alignment",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Project Kappa legible tabular readout",
          caption: "FIG 02 // Low-light typographic scale",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Kappa touch target specification",
          caption: "FIG 03 // Keyboard & touch state matrix",
          span: "full",
        },
      ],
    },
    {
      id: "project-lambda",
      slug: "project-lambda",
      index: "11",
      title: "Project Lambda",
      client: "Client Cobalt",
      category: "dev",
      role: "Interactive Pipeline Builder",
      year: "2026",
      maker: "Siddesh More",
      team: ["Abhishek Yadav", "Sanjeev Aluwala", "Siddesh More"],
      summary:
        "Visual CI/CD workflow inspector with live node diagnostics and zero-runtime-overhead SVG connectors.",
      metrics: "52% faster incident triage",
      stack: ["React 18", "TypeScript", "SVG", "State Machines"],
      heroImage: "/images/projects/project-11-hero.svg",
      story: {
        challenge:
          "Engineering teams could not trace failing build stages quickly inside nested log streams during release freezes.",
        approach:
          "We designed a deterministic stage-by-stage box stepper paired with instant log anchors and keyboard step traversal.",
        result:
          "Cut average deployment failure triage by 52% across 140 weekly active engineers.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Lambda horizontal pipeline stages",
          caption: "FIG 01 // Step-by-step build stage nodes",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Project Lambda diagnostic summary card",
          caption: "FIG 02 // Clean incident report layout",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Project Lambda triage speed improvement",
          caption: "FIG 03 // Release pipeline recovery metrics",
          span: "full",
        },
      ],
    },
    {
      id: "project-mu",
      slug: "project-mu",
      index: "12",
      title: "Project Mu",
      client: "Client Monograph",
      category: "brand",
      role: "Editorial Brand & Publication System",
      year: "2024",
      maker: "Yug More",
      team: ["Yug More", "Siddesh More"],
      summary:
        "Digital monograph identity, grid-driven reading system, and archival index for an architectural research press.",
      metrics: "68% higher issue retention",
      stack: ["Editorial Grid", "Unbounded", "Inter", "Static Archive"],
      heroImage: "/images/projects/project-12-hero.svg",
      story: {
        challenge:
          "Monograph's quarterly essays lived inside static PDFs that broke completely on mobile viewports and lacked searchable citations.",
        approach:
          "We translated their Swiss print grid to the web using warm cream reading surfaces, numbered footnotes, and cross-linked index cards.",
        result:
          "Reader completion through full long-form essays jumped 68%, turning archival issues into their top referral channel.",
      },
      gallery: [
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Project Mu Swiss editorial layout",
          caption: "FIG 01 // Long-form essay typographic grid",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Project Mu archival issue index",
          caption: "FIG 02 // Cross-referenced citation cards",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Project Mu dark cover showcase",
          caption: "FIG 03 // Quarterly release cover system",
          span: "full",
        },
      ],
    },
  ] satisfies ProjectPlaceholder[],
  team: [
    {
      id: "abhishek-yadav",
      slug: "abhishek-yadav",
      index: "01",
      name: "Abhishek Yadav",
      role: "Principal Creative Technologist",
      focus: "Architecture, WebGL, Design Systems",
      bio: "Leads technical architecture and interactive systems across client flagships. Spends equal time profiling rendering pipelines, tuning motion curves, and writing production React.",
      skills: ["React 18", "TypeScript", "WebGL", "Motion Systems", "Edge Perf"],
      selectedProjectSlugs: ["project-alpha", "project-epsilon", "project-iota"],
      initials: "AY",
      portraitSeed: "a",
      socials: [
        { platform: "github", href: "https://github.com" },
        { platform: "x", href: "https://x.com" },
        { platform: "linkedin", href: "https://linkedin.com" },
      ],
    },
    {
      id: "yug-more",
      slug: "yug-more",
      index: "02",
      name: "Yug More",
      role: "Art Director & Typography Lead",
      focus: "Editorial Grids, Brand Systems, Motion",
      bio: "Directs visual identity, typographic hierarchy, and Swiss-inspired grid systems. Turns dense technical capabilities into calm, memorable editorial narratives.",
      skills: ["Art Direction", "Typography", "Brand Systems", "Figma Tokens"],
      selectedProjectSlugs: ["project-beta", "project-gamma", "project-eta"],
      initials: "YM",
      portraitSeed: "b",
      socials: [
        { platform: "x", href: "https://x.com" },
        { platform: "linkedin", href: "https://linkedin.com" },
      ],
    },
    {
      id: "sanjeev-aluwala",
      slug: "sanjeev-aluwala",
      index: "03",
      name: "Sanjeev Aluwala",
      role: "Staff Frontend Engineer",
      focus: "Performance, Accessibility, React",
      bio: "Architects accessible component libraries, tokenized CSS pipelines, and ultra-fast static builds. Obsesses over keyboard ergonomics and zero-layout-shift interfaces.",
      skills: ["React", "Accessibility", "Tailwind v4", "Vite", "State Machines"],
      selectedProjectSlugs: ["project-delta", "project-theta", "project-lambda"],
      initials: "SA",
      portraitSeed: "c",
      socials: [
        { platform: "github", href: "https://github.com" },
        { platform: "linkedin", href: "https://linkedin.com" },
      ],
    },
    {
      id: "sangram-ghorpade",
      slug: "sangram-ghorpade",
      index: "04",
      name: "Sangram Ghorpade",
      role: "Design Engineer & AI Systems",
      focus: "Interactive Prototypes, LLM Tooling",
      bio: "Bridges interface prototyping and applied LLM workflows for developer and compliance products. Focuses on structured output UIs, diff viewers, and evaluation tools.",
      skills: ["Design Engineering", "AI Interfaces", "Prototyping", "Data Grids"],
      selectedProjectSlugs: ["project-zeta", "project-kappa", "project-beta"],
      initials: "SG",
      portraitSeed: "d",
      socials: [
        { platform: "github", href: "https://github.com" },
        { platform: "x", href: "https://x.com" },
      ],
    },
    {
      id: "siddesh-more",
      slug: "siddesh-more",
      index: "05",
      name: "Siddesh More",
      role: "Product Designer & Motion Engineer",
      focus: "Design Systems, Micro-interactions, Docs",
      bio: "Shapes interactive product systems, documentation portals, and tactile micro-interactions. Ensures visual rhythm and reduced-motion discipline hold up across every viewport.",
      skills: ["Design Systems", "Motion", "Product UI", "SVG Craft", "Docs UX"],
      selectedProjectSlugs: ["project-gamma", "project-epsilon", "project-mu"],
      initials: "SM",
      portraitSeed: "e",
      socials: [
        { platform: "github", href: "https://github.com" },
        { platform: "linkedin", href: "https://linkedin.com" },
      ],
    },
  ] satisfies TeamMemberPlaceholder[],
  teamPage: {
    eyebrow: "the team",
    headlineLight: "Five Principals,",
    headlineBold: "Direct Craft.",
    subtext:
      "We stay intentionally small so every project is designed and engineered by the senior partners you meet on day one.",
    matrixEyebrow: "contribution matrix",
    matrixTitleLight: "Who Made",
    matrixTitleBold: "What",
    matrixNote:
      "Cross-functional pairing across all twelve shipped projects. Scroll horizontally on smaller viewports.",
  },
  studioPage: {
    eyebrow: "studio",
    locationLine: "Montreal / Zurich — Independent Practice",
    titleLight: "A calm workshop for",
    titleBold: "enduring software.",
    manifesto: {
      lead: "We are an independent creative technology studio building digital products and identities that prioritize ",
      boldOne: "clarity over noise",
      middle: ", ",
      blueAccent: "engineering discipline",
      tail: " over fleeting spectacle, and direct principal collaboration from the first ruled grid to final production deploy.",
    },
    valuesSection: {
      index: "01",
      eyebrow: "principles",
      titleLight: "How we",
      titleBold: "think",
      items: [
        {
          index: "01",
          label: "craft",
          title: "Precision before ornament",
          description:
            "Every border, spacing increment, and typographic contrast earns its place by making the interface faster to read and easier to trust.",
        },
        {
          index: "02",
          label: "structure",
          title: "Senior makers only",
          description:
            "No account managers or handoff decks. The designers shaping the visual language write and review the production components.",
        },
        {
          index: "03",
          label: "access",
          title: "Accessible by default",
          description:
            "Keyboard navigation, reduced-motion fallbacks, and clean semantic landmarks are treated as baseline engineering—never post-launch fixes.",
        },
        {
          index: "04",
          label: "durability",
          title: "Built to outlast trends",
          description:
            "We favor standard web primitives, tokenized stylesheets, and lean dependency trees that internal teams can maintain years later.",
        },
      ] satisfies StudioValueItem[],
    },
    milestonesSection: {
      index: "02",
      eyebrow: "timeline",
      titleLight: "2024 to",
      titleBold: "2026",
      items: [
        {
          year: "2024",
          quarter: "Q1 // FOUNDING",
          title: "Studio established between Montreal and Zurich",
          description:
            "Five former product leads formed an independent practice focused on design-engineered web flagships and developer tools.",
        },
        {
          year: "2024",
          quarter: "Q4 // SYSTEM V1",
          title: "Shipped first six multi-brand token architectures",
          description:
            "Standardized our ruled-grid CSS architecture and delivered production web platforms for Series A infrastructure teams.",
        },
        {
          year: "2025",
          quarter: "Q2 // EXPANSION",
          title: "Opened applied AI & telemetry UI practice",
          description:
            "Expanded into structured LLM evaluation workbenches, real-time financial tables, and WCAG AA laboratory interfaces.",
        },
        {
          year: "2026",
          quarter: "Q1 // PRESENT",
          title: "Twelve flagship case studies & open system tooling",
          description:
            "Partnering with select hardware labs, research teams, and software startups on Q2–Q3 product and brand releases.",
        },
      ] satisfies StudioMilestoneItem[],
    },
    toolsSection: {
      index: "03",
      eyebrow: "stack & tooling",
      titleLight: "Daily",
      titleBold: "Instruments",
      items: [
        {
          index: "01",
          category: "ui",
          name: "React 18",
          note: "Concurrent component architectures",
        },
        {
          index: "02",
          category: "types",
          name: "TypeScript",
          note: "Strict end-to-end static safety",
        },
        {
          index: "03",
          category: "styles",
          name: "Tailwind CSS v4",
          note: "Token-driven @theme stylesheets",
        },
        {
          index: "04",
          category: "build",
          name: "Vite",
          note: "Fast HMR & lean production bundles",
        },
        {
          index: "05",
          category: "motion",
          name: "Framer Motion",
          note: "Layout & reduced-motion choreography",
        },
        {
          index: "06",
          category: "design",
          name: "Figma Tokens",
          note: "1:1 design-to-code parity",
        },
        {
          index: "07",
          category: "qa",
          name: "Playwright / CDP",
          note: "Automated multi-viewport verification",
        },
        {
          index: "08",
          category: "edge",
          name: "Cloudflare Edge",
          note: "Sub-second global static delivery",
        },
      ] satisfies StudioToolItem[],
    },
    cta: {
      label: "next step",
      index: "04",
      titleLight: "Ready to collaborate",
      titleBold: "with our studio?",
      description:
        "Share your timeline, goals, or technical brief. We respond within one business day.",
      buttonLabel: "Go to contact",
    },
  },
  contactPage: {
    eyebrow: "contact",
    titleLight: "Start a",
    titleBold: "Conversation.",
    description:
      "Tell us what you are building, your target launch window, and where your product needs design or engineering depth.",
    projectTypes: [
      "Web Platform",
      "Design System",
      "Brand Identity",
      "Frontend Engineering",
      "AI Product / Tooling",
    ],
    budgets: [
      "$10k – $25k",
      "$25k – $50k",
      "$50k – $100k",
      "$100k+",
    ],
  },
  styleguide: {
    label: "[ design system v1.0 ]",
    titleLight: "Precision",
    titleBold: "Foundations",
    subtitle:
      "Living token reference, typographic scale, ruled box architecture, and atmospheric gradient system.",
  },
} as const;
