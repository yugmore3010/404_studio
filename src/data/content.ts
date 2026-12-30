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
  shortTitle: string;
  client: string;
  category: ProjectCategory;
  role: string;
  year: string;
  maker: string;
  team: string[];
  summary: string;
  metrics: string;
  stack: string[];
  liveUrl: string;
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
  | "code";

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
    email: "team5.studio404@gmail.com",
    whatsapp: "98679 52577",
    whatsappHref: "https://wa.me/919867952577",
    phones: [
      { label: "98679 52577", href: "tel:+919867952577" },
      { label: "86919 23722", href: "tel:+918691923722" },
    ],
    location: "Montreal / Zurich — Remote",
    coordinates: "45.5017° N / 73.5673° W",
    copyrightYear: "2026",
  },
  nav: {
    items: [
      { number: "01", label: "Home", to: "/" },
      { number: "02", label: "Work", to: "/work" },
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
        { text: "10 projects" },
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
        "Four integrated practices connecting visual direction directly to production code.",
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
      index: "05",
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
      index: "06",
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
      index: "07",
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
      "Ten production builds across web platforms, design systems, technical brand identities, and frontend engineering.",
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
      id: "jay-engineers",
      slug: "jay-engineers",
      index: "01",
      title: "Jay Engineers",
      shortTitle: "JAY",
      client: "Jay Engineers",
      category: "web",
      role: "Industrial Web Flagship & 3D Asset Showcase",
      year: "2026",
      maker: "Abhishek Yadav",
      team: ["Abhishek Yadav", "Sanjeev Aluwala"],
      summary:
        "Offshore and industrial contracting platform presenting 25+ years of thermal insulation, cladding, FRP-GRE coating, and protective painting.",
      metrics: "25+ yrs field credibility · 52+ clients",
      stack: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
      liveUrl: "https://jayengineers.vercel.app/",
      heroImage: "/images/projects/jay-engineers.jpg",
      story: {
        challenge:
          "Jay Engineers needed to elevate decades of refinery and offshore contracting credibility into a clear, procurement-ready web flagship.",
        approach:
          "We structured the landing architecture around an interactive industrial plant scene, core service callouts, client credibility counters, and frictionless enquiry routing.",
        result:
          "Positioned the firm with structured service definition across insulation, cladding, and protective systems for industrial buyers across India.",
      },
      gallery: [
        {
          src: "/images/projects/jay-engineers.jpg",
          alt: "Jay Engineers homepage interactive industrial showcase",
          caption: "FIG 01 // Interactive industrial scene & core capabilities",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Jay Engineers capability taxonomy architecture",
          caption: "FIG 02 // Service line classification & metrics",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Jay Engineers procurement inquiry flow",
          caption: "FIG 03 // Client roster & technical RFQ capture",
          span: "full",
        },
      ],
    },
    {
      id: "abhishek-portfolio",
      slug: "abhishek-portfolio",
      index: "02",
      title: "Abhishek Yadav Portfolio",
      shortTitle: "ABHI",
      client: "Abhishek Yadav",
      category: "dev",
      role: "Systems Engineering & Data Science Portfolio",
      year: "2026",
      maker: "Abhishek Yadav",
      team: ["Abhishek Yadav", "Sangram Ghorpade"],
      summary:
        "Technical personal portfolio unifying full-stack product engineering, Python data pipelines, SQL analytics, Power BI, and applied AI workflows.",
      metrics: "Data -> AI -> Product architecture",
      stack: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
      liveUrl: "https://abhi-pf-delta.vercel.app/",
      heroImage: "/images/projects/abhi-portfolio.jpg",
      story: {
        challenge:
          "Conventional developer resumes rarely communicate how data analytics, backend APIs, and frontend product craft come together in production.",
        approach:
          "We crafted a dark technical command-center layout pairing live telemetry cards, categorized skill matrices, and deep-linked engineering case studies.",
        result:
          "Delivered a crisp, fast-loading portfolio with clear recruiter scanning across software development, data analysis, and AI tooling.",
      },
      gallery: [
        {
          src: "/images/projects/abhi-portfolio.jpg",
          alt: "Abhishek Yadav dark engineering portfolio hero",
          caption: "FIG 01 // Data-to-product hero & telemetry module",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Full-stack and data science capability grid",
          caption: "FIG 02 // Multi-discipline engineering taxonomy",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Resume and case-study index typography",
          caption: "FIG 03 // Structured technical credentials layout",
          span: "full",
        },
      ],
    },
    {
      id: "zelvia-health",
      slug: "zelvia-health",
      index: "03",
      title: "Zelvia Health",
      shortTitle: "ZELVIA",
      client: "Zelvia Health",
      category: "web",
      role: "Home Healthcare Platform & Dispatch UI",
      year: "2026",
      maker: "Sanjeev Aluwala",
      team: ["Sanjeev Aluwala", "Yug More", "Siddesh More"],
      summary:
        "Unified home-care platform connecting families with verified doctors, nurses, physiotherapists, lab diagnostics, medicines, and 24/7 ambulance dispatch.",
      metrics: "100% verified clinicians · single care hub",
      stack: ["React", "TypeScript", "Tailwind CSS", "Care Booking UX"],
      liveUrl: "https://zelvia.health/",
      heroImage: "/images/projects/zelvia-health.jpg",
      story: {
        challenge:
          "Families managing elder care and post-operative recovery often juggle disconnected providers for home nursing, diagnostics, and doctor visits.",
        approach:
          "We designed an approachable, trust-led booking interface highlighting role-matched verified clinicians, fast search, and immediate emergency access.",
        result:
          "Unified physiotherapy, skilled nursing, diagnostics, and pharmacy workflows into one coherent patient and family journey.",
      },
      gallery: [
        {
          src: "/images/projects/zelvia-health.jpg",
          alt: "Zelvia Health home healthcare platform hero",
          caption: "FIG 01 // Care search & verified clinician trust bar",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Zelvia Health service booking flow",
          caption: "FIG 02 // Home nursing, rehab, and doctor scheduling",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Zelvia Health dispatch and verification system",
          caption: "FIG 03 // Fast at-home care coordination overview",
          span: "full",
        },
      ],
    },
    {
      id: "constructionos-ai",
      slug: "constructionos-ai",
      index: "04",
      title: "ConstructionOS AI",
      shortTitle: "CONST.OS",
      client: "ConstructionOS AI",
      category: "design",
      role: "Real Estate OS UI & Milestone Tracker",
      year: "2026",
      maker: "Sangram Ghorpade",
      team: ["Abhishek Yadav", "Sangram Ghorpade"],
      summary:
        "Architectural real-estate operating system tracking 12 active developments, live milestone progress, flat availability, and transparent pricing.",
      metrics: "96% on-time milestones · 2.4M sq ft tracked",
      stack: ["React", "TypeScript", "Design System", "Vercel"],
      liveUrl: "https://constructionos-ai.vercel.app/",
      heroImage: "/images/projects/constructionos-ai.jpg",
      story: {
        challenge:
          "Homebuyers and institutional stakeholders lacked transparent visibility into construction progress, RERA readiness, and real-time unit inventory.",
        approach:
          "We paired calm architectural elevation aesthetics with live project telemetry cards, completion percentages, and structured flat discovery.",
        result:
          "Delivered an editorial property experience showcasing 2.4M sq ft of delivered space and 96% on-time milestone transparency.",
      },
      gallery: [
        {
          src: "/images/projects/constructionos-ai.jpg",
          alt: "ConstructionOS AI editorial real-estate interface",
          caption: "FIG 01 // Live project completion card & hero elevation",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "ConstructionOS AI milestone tracking matrix",
          caption: "FIG 02 // Active project & flat inventory structure",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "ConstructionOS AI typographic specification",
          caption: "FIG 03 // Serif editorial + tabular progress indicators",
          span: "full",
        },
      ],
    },
    {
      id: "shubh-agency",
      slug: "shubh-agency",
      index: "05",
      title: "Shubh Agency",
      shortTitle: "SHUBH",
      client: "Shubh Agency",
      category: "web",
      role: "B2B Storefront & Corporate Gifting Platform",
      year: "2025",
      maker: "Sanjeev Aluwala",
      team: ["Sanjeev Aluwala", "Siddesh More"],
      summary:
        "B2B procurement storefront and catalog platform for Navi Mumbai welcome-kit specialists serving hospitals, hotels, and corporate teams across India.",
      metrics: "12k+ happy clients · 500+ catalog SKUs",
      stack: ["React", "E-Commerce UI", "WhatsApp Quotes", "SEO"],
      liveUrl: "https://shubhagency.co.in/",
      heroImage: "/images/projects/shubh-agency.jpg",
      story: {
        challenge:
          "Institutional buyers across healthcare and hospitality needed fast discovery across 500+ customizable welcome kits and bulk essentials.",
        approach:
          "We built a high-contrast dark-and-gold storefront with sector categorization, instant WhatsApp ordering, and social proof counters.",
        result:
          "Streamlined bulk quotation workflows for hospitals, hotels, and corporate gifting teams nationwide.",
      },
      gallery: [
        {
          src: "/images/projects/shubh-agency.jpg",
          alt: "Shubh Agency welcome kit storefront homepage",
          caption: "FIG 01 // Storefront hero & direct WhatsApp quote CTA",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Shubh Agency category and SKU cards",
          caption: "FIG 02 // Hospital, hotel, and corporate kit taxonomy",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "Shubh Agency client volume telemetry",
          caption: "FIG 03 // National delivery & client trust metrics",
          span: "full",
        },
      ],
    },
    {
      id: "novu-studio",
      slug: "novu-studio",
      index: "06",
      title: "NOVU Studio",
      shortTitle: "NOVU",
      client: "NOVU Studio",
      category: "brand",
      role: "Editorial Fashion Identity & Lookbook Web",
      year: "2026",
      maker: "Yug More",
      team: ["Yug More", "Siddesh More"],
      summary:
        "Minimalist editorial apparel identity and Autumn/Winter collection showcase designed in India with restrained typography and tactile lookbook pacing.",
      metrics: "Editorial lookbook & studio inquiry",
      stack: ["Brand Direction", "Editorial Grid", "React", "Vercel"],
      liveUrl: "https://demo-cloth.vercel.app/",
      heroImage: "/images/projects/novu-studio.jpg",
      story: {
        challenge:
          "NOVU needed an unhurried digital flagship capable of presenting tailored silhouettes without noisy e-commerce clutter.",
        approach:
          "We paired full-bleed lookbook photography with warm alabaster surfaces, serif headlines, and clean numbered piece indexes.",
        result:
          "Created an elevated fashion house presence supporting direct private client styling and wholesale studio inquiries.",
      },
      gallery: [
        {
          src: "/images/projects/novu-studio.jpg",
          alt: "NOVU Studio Autumn Winter editorial lookbook",
          caption: "FIG 01 // Asymmetric lookbook split & typographic lead",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "NOVU Studio editorial typography pairing",
          caption: "FIG 02 // Seasonal numbering & garment pricing hierarchy",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "NOVU Studio collection grid layout",
          caption: "FIG 03 // Minimal inquiry & lookbook navigation",
          span: "full",
        },
      ],
    },
    {
      id: "medical-practice",
      slug: "medical-practice",
      index: "07",
      title: "Medical Practice System",
      shortTitle: "CLINIC",
      client: "Clinical Care Concept",
      category: "design",
      role: "Patient-First Physician & Clinic Web System",
      year: "2026",
      maker: "Yug More",
      team: ["Yug More", "Sanjeev Aluwala"],
      summary:
        "Patient-first clinical web architecture centered on calm appointment requests, verified medical credentials, condition explainers, and hospital schedules.",
      metrics: "Verification-first clinic template",
      stack: ["Design System", "React", "Accessible UI", "Vercel"],
      liveUrl: "https://demo-dr-two.vercel.app/",
      heroImage: "/images/projects/medical-practice.jpg",
      story: {
        challenge:
          "Independent physicians and specialty clinics often rely on cluttered directories that obscure clinical clarity and consultation availability.",
        approach:
          "We created a serene cream-and-teal editorial layout featuring structured condition explainers, verified qualification slots, and multi-hospital routing.",
        result:
          "Established an adaptable clinical web foundation ready for rapid onboarding across general medicine and specialty consultants.",
      },
      gallery: [
        {
          src: "/images/projects/medical-practice.jpg",
          alt: "Medical practice template homepage interface",
          caption: "FIG 01 // Calm clinical hero & appointment booking card",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Medical specialties and consultation locations",
          caption: "FIG 02 // Specialty index & hospital schedule cards",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Accessible patient typography system",
          caption: "FIG 03 // High-readability clinical copy hierarchy",
          span: "full",
        },
      ],
    },
    {
      id: "yogis-wellness",
      slug: "yogis-wellness",
      index: "08",
      title: "Yogis Wellness",
      shortTitle: "YOGIS",
      client: "Yogesh Shashikant Sawant",
      category: "brand",
      role: "Holistic Wellness Identity & Booking Portfolio",
      year: "2025",
      maker: "Siddesh More",
      team: ["Abhishek Yadav", "Yug More", "Siddesh More"],
      summary:
        "Holistic practitioner portfolio uniting 23+ years across Ayurveda, Panchakarma, Yoga Therapy, and Reiki at iconic Indian lineages and Maldives resorts.",
      metrics: "23+ yrs practice · 5+ Maldives resorts",
      stack: ["Brand Identity", "React", "Editorial Web", "WhatsApp CTA"],
      liveUrl: "https://yogis-wellness-portfolio.vercel.app/",
      heroImage: "/images/projects/yogis-wellness.jpg",
      story: {
        challenge:
          "Luxury resort guests and private wellness clients needed a refined narrative connecting two decades of clinical lineage with direct consultation booking.",
        approach:
          "We framed personal biography, six core therapeutic disciplines, treatments, and mentor heritage inside a serene editorial portfolio with one-tap consultation inquiry.",
        result:
          "Elevated practitioner credibility across international hospitality and private holistic wellness consultations.",
      },
      gallery: [
        {
          src: "/images/projects/yogis-wellness.jpg",
          alt: "Yogis Wellness by Yogesh Shashikant Sawant hero",
          caption: "FIG 01 // Editorial biography, portrait & lineage stats",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-type.svg",
          alt: "Ayurveda and Yoga Therapy treatment taxonomy",
          caption: "FIG 02 // Treatment menu & timeline typography",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Consultation booking and WhatsApp inquiry bar",
          caption: "FIG 03 // Multi-channel consultation booking flow",
          span: "full",
        },
      ],
    },
    {
      id: "saffron-multicon",
      slug: "saffron-multicon",
      index: "09",
      title: "Saffron Multicon",
      shortTitle: "SAFFRON",
      client: "Saffron Multicon",
      category: "dev",
      role: "Consultancy Portal & Asset Directory",
      year: "2025",
      maker: "Sangram Ghorpade",
      team: ["Abhishek Yadav", "Sangram Ghorpade"],
      summary:
        "Corporate consultancy platform organizing plant and machinery valuation, business valuation, insolvency, engineering feasibility, and auction asset listings.",
      metrics: "Multi-practice corporate portal",
      stack: ["Web Architecture", "CMS", "Asset Catalog", "SEO"],
      liveUrl: "https://saffronmulticon.com/",
      heroImage: "/images/projects/saffron-multicon.jpg",
      story: {
        challenge:
          "Corporate lenders and insolvency professionals needed clean navigation across technical valuation verticals, knowledge resources, and active auction assets.",
        approach:
          "We structured multi-service consultancy pages around dedicated practice hubs, transparent documentation workflows, and auction asset discovery.",
        result:
          "Unified institutional advisory credentials and auction asset listings into one navigable corporate web portal.",
      },
      gallery: [
        {
          src: "/images/projects/saffron-multicon.jpg",
          alt: "Saffron Multicon corporate consultancy homepage",
          caption: "FIG 01 // Corporate hero & multi-practice navigation",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-system.svg",
          alt: "Valuation and insolvency practice structure",
          caption: "FIG 02 // Plant, machinery & business valuation hubs",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "Knowledge bank and auction asset index",
          caption: "FIG 03 // Documented asset & knowledge directory",
          span: "full",
        },
      ],
    },
    {
      id: "trustedge-imf",
      slug: "trustedge-imf",
      index: "10",
      title: "TrustEdge Insurance",
      shortTitle: "TRUST",
      client: "TrustEdge Insurance Marketing LLP",
      category: "dev",
      role: "Insurance Advisory Platform & Quote Funnel",
      year: "2026",
      maker: "Sanjeev Aluwala",
      team: ["Sanjeev Aluwala", "Sangram Ghorpade", "Siddesh More"],
      summary:
        "High-trust insurance advisory flagship covering motor, health, family, business, and liability policies backed by a guided 4-step quote funnel.",
      metrics: "98% claim success · 10k+ clients",
      stack: ["React", "Lead Funnel", "WhatsApp Quotes", "Responsive UI"],
      liveUrl: "https://trustedgeimf.in/",
      heroImage: "/images/projects/trustedge-imf.jpg",
      story: {
        challenge:
          "Policy buyers in Navi Mumbai wanted fast transparent comparisons across 10+ insurers without opaque brokerage jargon.",
        approach:
          "We built a trust-forward homepage highlighting 22 years of claims support, categorized insurance verticals, and a four-step quote flow.",
        result:
          "Simplified policy discovery across vehicle, health, and commercial coverage with instant quote and WhatsApp advisor routing.",
      },
      gallery: [
        {
          src: "/images/projects/trustedge-imf.jpg",
          alt: "TrustEdge Insurance homepage hero & trust metrics",
          caption: "FIG 01 // Insurance advisor hero & 22-year trust strip",
          span: "wide",
        },
        {
          src: "/images/projects/gallery-metrics.svg",
          alt: "TrustEdge 98% claim success & partner telemetry",
          caption: "FIG 02 // Claim rate & insurer partner credibility",
          span: "narrow",
        },
        {
          src: "/images/projects/gallery-ui.svg",
          alt: "4-step insurance quote workflow",
          caption: "FIG 03 // Guided vehicle & health policy quote flow",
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
      selectedProjectSlugs: ["jay-engineers", "abhishek-portfolio", "yogis-wellness"],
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
      selectedProjectSlugs: ["novu-studio", "medical-practice", "zelvia-health"],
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
      selectedProjectSlugs: ["zelvia-health", "shubh-agency", "trustedge-imf"],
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
      selectedProjectSlugs: ["constructionos-ai", "saffron-multicon", "abhishek-portfolio"],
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
      selectedProjectSlugs: ["yogis-wellness", "novu-studio", "zelvia-health"],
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
      "Cross-functional pairing across all ten shipped projects. Scroll horizontally on smaller viewports.",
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
          title: "Ten flagship launches & open system tooling",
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
      "WebSite Re Design",
      "Design System",
      "Brand Identity",
      // "Frontend Engineering",
      // "AI Product / Tooling",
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
