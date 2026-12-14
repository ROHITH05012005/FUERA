import {
  Bot,
  Database,
  Code2,
  Cloud,
  ShieldCheck,
  BarChart3,
  Cpu,
  Share2,
  GraduationCap,
  Rocket,
  Building2,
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
    kicker: "09 TECH DIVISIONS",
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
  items: string[];
  slug: string;
  icon: typeof Bot;
}

export const FURATECH_SERVICES: TechServiceItem[] = [
  {
    id: "ai-intelligent-automation",
    code: "01",
    title: "AI & Intelligent Automation",
    summary:
      "AI chatbots, WhatsApp automation, customer support bots, workflow integrations, and automated lead follow-ups.",
    stack: "WhatsApp AI • Chatbots • Workflows",
    items: [
      "AI Automation",
      "AI Chatbot Development",
      "WhatsApp AI Automation",
      "Website Chatbots",
      "Customer Support Automation",
      "Business Process Automation",
      "AI-Powered Workflow Integration",
      "Automated Lead Follow-ups",
    ],
    slug: "/services/ai-intelligent-automation",
    icon: Bot,
  },
  {
    id: "erp-crm-solutions",
    code: "02",
    title: "ERP & CRM Solutions",
    summary:
      "Custom ERP & CRM software, lead & employee systems, inventory management, billing, and sales tracking.",
    stack: "Custom ERP • CRM • Billing",
    items: [
      "ERP Development",
      "Custom ERP Solutions",
      "CRM Development",
      "Lead Management Systems",
      "Employee Management Systems",
      "Inventory Management Systems",
      "Billing & Business Management Software",
      "Sales Tracking Systems",
    ],
    slug: "/services/erp-crm-solutions",
    icon: Database,
  },
  {
    id: "software-application-development",
    code: "03",
    title: "Software & Application Development",
    summary:
      "Custom software, Android apps, business & web applications, e-commerce apps, booking platforms, and API integration.",
    stack: "Software • Android • Web • API",
    items: [
      "Custom Software Development",
      "Android Application Development",
      "Business Applications",
      "Web Application Development",
      "E-commerce Application Development",
      "Booking & Appointment Applications",
      "API Development & Integration",
    ],
    slug: "/services/software-application-development",
    icon: Code2,
  },
  {
    id: "cloud-it-solutions",
    code: "04",
    title: "Cloud & IT Solutions",
    summary:
      "Cloud deployment, website hosting management, seamless migration, backup & recovery, server & IT infrastructure.",
    stack: "Cloud • Hosting • Backup",
    items: [
      "Cloud Computing Solutions",
      "Cloud Deployment",
      "Website Hosting Management",
      "Cloud Migration",
      "Data Backup & Recovery",
      "Server Management",
      "IT Infrastructure Management",
    ],
    slug: "/services/cloud-it-solutions",
    icon: Cloud,
  },
  {
    id: "cybersecurity-it-support",
    code: "05",
    title: "Cybersecurity & IT Support",
    summary:
      "Website security audits, cybersecurity solutions, business email security, data protection, IT support, and AMC.",
    stack: "Security Audits • Email • AMC",
    items: [
      "Website Security Audits",
      "Cybersecurity Solutions",
      "Business Email Security",
      "Data Protection Solutions",
      "IT Technical Support",
      "System Maintenance",
      "Annual Maintenance Contracts (AMC)",
    ],
    slug: "/services/cybersecurity-it-support",
    icon: ShieldCheck,
  },
  {
    id: "business-intelligence-analytics",
    code: "06",
    title: "Business Intelligence & Analytics",
    summary:
      "Power BI dashboards, business & sales analytics, financial reporting, employee dashboards, and BI visualization.",
    stack: "Power BI • Sales • Financial BI",
    items: [
      "Power BI Dashboards",
      "Business Data Analytics",
      "Sales Analytics",
      "Financial Reporting Dashboards",
      "Employee Performance Dashboards",
      "Data Visualization",
      "Business Intelligence Solutions",
    ],
    slug: "/services/business-intelligence-analytics",
    icon: BarChart3,
  },
  {
    id: "engineering-industrial-solutions",
    code: "07",
    title: "Engineering & Industrial Solutions",
    summary:
      "Applied engineering projects, IoT systems, industrial automation, smart monitoring, sensor integration, and energy control.",
    stack: "IoT • Sensors • Industrial",
    items: [
      "Engineering Projects",
      "IoT Solutions",
      "Industrial Automation",
      "Smart Monitoring Systems",
      "Sensor Integration",
      "Equipment Monitoring",
      "Smart Energy Management",
    ],
    slug: "/services/engineering-industrial-solutions",
    icon: Cpu,
  },
  {
    id: "pinterest-platform-solutions",
    code: "08",
    title: "Pinterest & Platform Solutions",
    summary:
      "Structured Pinterest business setup, account management, automated publishing workflows, and platform integrations.",
    stack: "Pinterest • Platform APIs",
    items: [
      "Pinterest Business Setup",
      "Pinterest Account Management",
      "Pinterest Automation & Integration",
      "Platform Integration Solutions",
    ],
    slug: "/services/pinterest-platform-solutions",
    icon: Share2,
  },
  {
    id: "internship-professional-training",
    code: "09",
    title: "Internship & Professional Training",
    summary:
      "Industry-oriented technical internships, software, AI & web development training, and engineering skill development.",
    stack: "Internships • AI & Dev Training",
    items: [
      "Technical Internships",
      "Software Development Training",
      "AI & Automation Training",
      "Web Development Training",
      "Engineering Training",
      "Industry-Oriented Projects",
      "Professional Skill Development",
    ],
    slug: "/services/internship-professional-training",
    icon: GraduationCap,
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
    code: "TIER 01 // INTERFACES & APPS",
    title: "Web, Android & BI UI",
    spec: "Custom web, Android, e-commerce, booking apps, and Power BI dashboards engineered for speed and clarity.",
    metric: "Sub-1.5s Load",
  },
  {
    glyph: "E",
    code: "TIER 02 // ENTERPRISE CORE",
    title: "ERP, CRM & APIs",
    spec: "Modular ERP/CRM suites, inventory, billing, lead & employee management, and resilient API integrations.",
    metric: "100% Custom",
  },
  {
    glyph: "C",
    code: "TIER 03 // COGNITIVE & IOT",
    title: "AI, Automation & Sensors",
    spec: "WhatsApp & website chatbots, automated follow-ups, industrial automation, IoT sensors, and smart energy control.",
    metric: "24/7 Automated",
  },
  {
    glyph: "H",
    code: "TIER 04 // HARDENED INFRA",
    title: "Cloud, Security & AMC",
    spec: "Cloud hosting, migrations, data backup & recovery, security audits, email defense, and dedicated AMC support.",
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
    tag: "FOR STARTUPS & D2C",
    title: "Apps, Chatbots & Rapid Launch",
    outcome:
      "Launch production web & Android applications, WhatsApp AI lead follow-ups, booking systems, and e-commerce engines built cleanly to scale.",
    points: ["Web & Android Applications", "WhatsApp & Website AI Chatbots"],
    icon: Rocket,
  },
  {
    id: "businesses",
    tag: "FOR GROWING BUSINESSES",
    title: "Custom ERP, CRM & Power BI",
    outcome:
      "Replace manual spreadsheets with integrated CRM, billing, inventory, employee management, and live Power BI sales & financial dashboards.",
    points: ["Custom ERP & CRM Systems", "Power BI & Lead Automation"],
    icon: Workflow,
  },
  {
    id: "enterprises",
    tag: "FOR ENTERPRISES & INDUSTRY",
    title: "Cloud, Security & IoT Systems",
    outcome:
      "Modernize cloud hosting, email & website security, automated backups, industrial sensor monitoring, and annual maintenance contracts (AMC).",
    points: ["Cloud Migration & Security Audits", "IoT, Industrial & AMC Support"],
    icon: Building2,
  },
  {
    id: "talent",
    tag: "FOR PLATFORMS & TALENT",
    title: "Integrations & Engineering Training",
    outcome:
      "Connect Pinterest business automation and cross-platform APIs while empowering emerging engineers through industry-oriented training & internships.",
    points: ["Pinterest & Platform Automation", "Technical Internships & Training"],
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
    title: "Intelligent AI & Analytics",
    role: "SENSE & AUTOMATE",
    detail:
      "WhatsApp & website AI agents paired with Power BI dashboards convert customer chats and operational telemetry into fast growth decisions.",
  },
  {
    step: "02",
    title: "Connected Software & ERP",
    role: "INTEGRATE SYSTEMS",
    detail:
      "Custom ERP, CRM, billing, Android apps, and REST APIs synchronize leads, employees, inventory, and bookings with zero manual duplication.",
  },
  {
    step: "03",
    title: "Cloud, Security & IoT",
    role: "SCALE & PROTECT",
    detail:
      "Hardened cloud infrastructure, email & data protection, automated backups, IoT equipment monitoring, and ongoing AMC keep operations resilient.",
  },
];

export const VISION_PILLARS = [
  {
    code: "AUTOMATION",
    title: "Intelligent Workflows & Custom ERP",
    text: "AI chatbots, WhatsApp automation, and tailored ERP/CRM platforms eliminating repetitive manual overhead.",
  },
  {
    code: "INFRASTRUCTURE",
    title: "Cloud, Security & Industrial Tech",
    text: "Resilient apps, cloud hosting, cybersecurity audits, Power BI analytics, and smart IoT monitoring built to scale.",
  },
];
