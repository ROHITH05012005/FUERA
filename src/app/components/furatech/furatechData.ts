import {
  Globe,
  Cpu,
  Code2,
  Bot,
  Cloud,
  ShieldCheck,
  BarChart3,
  Rocket,
  Building2,
  Layers,
  Workflow,
  Sparkles,
} from "lucide-react";

export interface FuratechChapterMeta {
  id: string;
  index: string;
  navLabel: string;
  title: string;
  kicker: string;
  restProgress: number;
}

export const FURATECH_CHAPTERS: FuratechChapterMeta[] = [
  {
    id: "brand-introduction",
    index: "01",
    navLabel: "Intro",
    title: "FUERA TECH SOLUTIONS",
    kicker: "BRAND INTRODUCTION",
    restProgress: 0.02,
  },
  {
    id: "our-vision",
    index: "02",
    navLabel: "Vision",
    title: "OUR VISION",
    kicker: "STRATEGIC FORESIGHT",
    restProgress: 1.52 / 7,
  },
  {
    id: "technology-services",
    index: "03",
    navLabel: "Services",
    title: "TECHNOLOGY SERVICES",
    kicker: "ENGINEERING STACK",
    restProgress: 2.52 / 7,
  },
  {
    id: "our-capabilities",
    index: "04",
    navLabel: "Capabilities",
    title: "OUR CAPABILITIES",
    kicker: "CORE ARCHITECTURE",
    restProgress: 3.52 / 7,
  },
  {
    id: "our-solutions",
    index: "05",
    navLabel: "Solutions",
    title: "OUR SOLUTIONS",
    kicker: "ENTERPRISE DELIVERY",
    restProgress: 4.52 / 7,
  },
  {
    id: "innovation",
    index: "06",
    navLabel: "Innovation",
    title: "INNOVATION",
    kicker: "INTELLIGENT SYSTEMS",
    restProgress: 5.52 / 7,
  },
  {
    id: "build-the-future",
    index: "07",
    navLabel: "Connect",
    title: "BUILD THE FUTURE",
    kicker: "INITIATE PROJECT",
    restProgress: 0.975,
  },
];

export interface TechServiceItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  stack: string;
  slug?: string;
  icon: typeof Globe;
}

export const FURATECH_SERVICES: TechServiceItem[] = [
  {
    id: "website-development",
    code: "01",
    title: "Website Development",
    summary: "Sub-second marketing & flagship corporate sites built with React, Next.js, and semantic SEO architecture.",
    stack: "React • Next.js • Edge SSR",
    slug: "/services/website-development",
    icon: Globe,
  },
  {
    id: "web-applications",
    code: "02",
    title: "Web Applications",
    summary: "Interactive SaaS portals, client dashboards, and stateful transactional interfaces engineered for high concurrency.",
    stack: "TypeScript • Real-Time State",
    icon: Layers,
  },
  {
    id: "software-development",
    code: "03",
    title: "Software Development",
    summary: "Custom internal tools, ERP connectors, and resilient microservices built around your operational logic.",
    stack: "REST • GraphQL • Core Systems",
    icon: Code2,
  },
  {
    id: "ai-automation",
    code: "04",
    title: "AI & Automation",
    summary: "Autonomous workflow agents, document intelligence, and LLM integrations eliminating manual operational friction.",
    stack: "LLM Agents • Pipeline Auto",
    icon: Bot,
  },
  {
    id: "cloud-solutions",
    code: "05",
    title: "Cloud Solutions",
    summary: "Edge CDN routing, containerized auto-scaling, and zero-downtime CI/CD deployment pipelines.",
    stack: "Edge CDN • 99.9% SLA",
    icon: Cloud,
  },
  {
    id: "cybersecurity",
    code: "06",
    title: "Cybersecurity",
    summary: "Zero-trust access control, hardened API authentication, encrypted secrets, and continuous posture audits.",
    stack: "RBAC • TLS • Hardening",
    icon: ShieldCheck,
  },
  {
    id: "data-analytics",
    code: "07",
    title: "Data & Analytics",
    summary: "Unified telemetry warehouses, live attribution pipelines, and executive KPI visibility across every touchpoint.",
    stack: "Telemetry • BI Pipelines",
    icon: BarChart3,
  },
];

export interface CapabilityPillar {
  glyph: string;
  code: string;
  title: string;
  spec: string;
  metric: string;
}

/** Mapped aligned to the 4 progressive structural weights (`T E C H`) held in Chapter 04. */
export const FURATECH_CAPABILITIES: CapabilityPillar[] = [
  {
    glyph: "T",
    code: "TIER 01 // LIGHTWEIGHT",
    title: "Typed Interfaces",
    spec: "Accessible UI engineering, responsive motion systems, and sub-second first contentful paint.",
    metric: "<1.2s LCP",
  },
  {
    glyph: "E",
    code: "TIER 02 // ENGINE",
    title: "Modular Backend",
    spec: "Clean API contracts, event queues, and resilient relational & distributed data layers.",
    metric: "100% Typed",
  },
  {
    glyph: "C",
    code: "TIER 03 // COGNITIVE",
    title: "AI Orchestration",
    spec: "Automated operational workflows, intelligent routing, and autonomous data enrichment.",
    metric: "3× Velocity",
  },
  {
    glyph: "H",
    code: "TIER 04 // HARDENED",
    title: "Cloud Resilience",
    spec: "Zero-trust security boundaries, global edge caching, and strict enterprise availability SLAs.",
    metric: "99.9% Uptime",
  },
];

export interface SolutionSegment {
  id: string;
  tag: string;
  title: string;
  outcome: string;
  points: string[];
  icon: typeof Rocket;
}

export const FURATECH_SOLUTIONS: SolutionSegment[] = [
  {
    id: "startups",
    tag: "FOR STARTUPS",
    title: "Rapid Product Launch Systems",
    outcome: "Move from architecture blueprint to production-grade digital flagship in weeks — built cleanly to scale with investor and user growth.",
    points: ["Scalable MVP & SaaS Core", "Conversion-First Flagship Web"],
    icon: Rocket,
  },
  {
    id: "businesses",
    tag: "FOR GROWING BUSINESSES",
    title: "Digital Presence & Automation",
    outcome: "Eliminate manual bottlenecks with custom web portals, automated CRM capture, and unified customer experiences.",
    points: ["Custom Client Portals", "Automated Lead & Order Flows"],
    icon: Workflow,
  },
  {
    id: "enterprises",
    tag: "FOR ENTERPRISES",
    title: "Modernization & Scale Architecture",
    outcome: "Transform fragmented legacy stacks into unified, secure, observable cloud ecosystems with strict compliance and performance guarantees.",
    points: ["Legacy Platform Modernization", "Role-Based Security & Telemetry"],
    icon: Building2,
  },
  {
    id: "experience",
    tag: "CUSTOMER EXPERIENCE",
    title: "Unified Experience Engineering",
    outcome: "Every interaction — from initial discovery to complex application workflows — operates with sub-second clarity and cohesion.",
    points: ["Cross-Device Responsive UI", "Performance & SEO Synergy"],
    icon: Sparkles,
  },
];

export interface InnovationNode {
  step: string;
  title: string;
  role: string;
  detail: string;
}

export const INNOVATION_SYSTEM: InnovationNode[] = [
  {
    step: "01",
    title: "Intelligent Systems",
    role: "SENSE & ANALYZE",
    detail: "Embedded analytics and adaptive AI models transform raw operational signals into clear, actionable decisions.",
  },
  {
    step: "02",
    title: "Autonomous Automation",
    role: "EXECUTE AT SCALE",
    detail: "Event-driven pipelines connect APIs, customer touchpoints, and internal workflows with zero repetitive overhead.",
  },
  {
    step: "03",
    title: "Future-Ready Architecture",
    role: "EVOLVE CONTINUOUSLY",
    detail: "Composable microservices, strict typing, and edge cloud infrastructure adapt seamlessly as technology advances.",
  },
];

export const VISION_PILLARS = [
  {
    code: "PRECISION",
    title: "Engineered Without Compromise",
    text: "Clean, bespoke TypeScript and modern frameworks replacing brittle templates and slow monoliths.",
  },
  {
    code: "VELOCITY",
    title: "Built to Multiply Growth",
    text: "Infrastructure, automation, and user experience working as one cohesive growth engine.",
  },
  {
    code: "RESILIENCE",
    title: "Architected to Scale",
    text: "Cloud-native auto-scaling, zero-trust API security, and observability designed for long-term reliability.",
  },
];
