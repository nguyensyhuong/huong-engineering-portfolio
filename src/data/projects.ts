export type FeaturedProject = {
  title: string;
  description: string;
  focus: string;
  techStack: string[];
  githubUrl: string;
  layout?: "split" | "stacked";
  previewImage?: string;
  previewLabel?: string;
  previewNotes?: string[];
};

export type ExpertiseItem = {
  title: string;
  description: string;
  metric: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
};

export type TechStackGroup = {
  title: string;
  items: string[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Flutter Ecommerce Showcase",
    description:
      "Production-minded ecommerce demo shaped by the same constraints I have worked with in real delivery.",
    focus: "Feature-first structure, auth flow, pagination, and resilient networking.",
    techStack: ["Flutter", "Riverpod", "Dio", "GoRouter", "Firebase"],
    githubUrl: "https://github.com/nguyensyhuong/flutter-ecommerce-showcase",
    layout: "split",
    previewImage: "/demo.gif",
    previewLabel: "Ecommerce app demo",
  },
  {
    title: "Flutter Clean Architecture Starter",
    description:
      "A reusable starter architecture built to keep code predictable after the first release.",
    focus: "Scalable folder structure, clear layers, and maintainable boundaries.",
    techStack: ["Flutter", "Clean Architecture", "Riverpod", "Feature-first"],
    githubUrl: "https://github.com/nguyensyhuong/flutter-clean-architecture-starter",
    layout: "split",
    previewImage: "/demo_starter.gif",
    previewLabel: "Starter architecture demo",
  },
  {
    title: "Mobile Engineering Case Studies",
    description:
      "A compact set of notes and decisions from delivery work across ecommerce, SaaS, and Shopify-related projects.",
    focus: "Architecture choices, delivery tradeoffs, and real-world constraints.",
    techStack: ["Flutter", "React Native", "Shopify", "SaaS"],
    githubUrl: "https://github.com/nguyensyhuong/mobile-engineering-case-studies",
    layout: "stacked",
    previewNotes: [
      "Architecture decisions",
      "Delivery tradeoffs",
      "Ecommerce and SaaS constraints",
    ],
  },
];

export const expertiseItems: ExpertiseItem[] = [
  {
    title: "Architecture first",
    description:
      "Builds maintainable codebases with clear boundaries, feature-based structure, and a bias toward long-term scalability.",
    metric: "Production systems",
  },
  {
    title: "Delivery focus",
    description:
      "Comfortable taking product ideas from blank screen to shipped features with clean handoff quality.",
    metric: "Ship-ready",
  },
  {
    title: "Performance aware",
    description:
      "Optimizes for perceived speed, smooth navigation, and practical mobile UX under real production constraints.",
    metric: "Fast UX",
  },
  {
    title: "Client-ready",
    description:
      "Clear communication, predictable delivery, and portfolio messaging that helps recruiters trust experience quickly.",
    metric: "Upwork friendly",
  },
];

export const techStackGroups: TechStackGroup[] = [
  {
    title: "Mobile",
    items: ["Flutter", "Dart", "React Native", "Riverpod", "Bloc", "GoRouter"],
  },
  {
    title: "Data & APIs",
    items: ["Dio", "REST APIs", "GraphQL", "Firebase", "Supabase", "Caching"],
  },
  {
    title: "Delivery",
    items: ["CI/CD", "GitHub Actions", "Testing", "Feature-first", "Clean Architecture"],
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    role: "Senior Flutter / React Native Engineer",
    company: "Independent Consultant",
    period: "2019 - Present",
    summary:
      "Shipped mobile products for ecommerce, SaaS, and service businesses with production-grade architecture, reliable releases, and practical delivery.",
    highlights: [
      "Flutter and React Native delivery",
      "Production releases and app store handoff",
      "Architecture, performance, and maintenance",
    ],
  },
  {
    role: "Mobile Developer Team Leader",
    company: "BSS Group",
    period: "Team leadership",
    summary:
      "Led mobile teams working on ecommerce systems, handled architecture decisions, code reviews, mentoring, payment integrations, and production delivery.",
    highlights: ["Team leadership", "Architecture decisions", "Payment integrations"],
  },
  {
    role: "Flutter Developer",
    company: "Resa Holding",
    period: "Real estate delivery",
    summary:
      "Built and maintained a real estate application with map-based property search, citizen ID verification, electronic signatures, and backend API integrations.",
    highlights: ["Map search", "ID verification", "Production maintenance"],
  },
];

export const contactLinks = [
  { label: "GitHub", href: "https://github.com/nguyensyhuong" },
  { label: "Upwork", href: "https://www.upwork.com" },
];
