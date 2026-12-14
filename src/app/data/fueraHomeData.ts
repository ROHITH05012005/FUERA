import {
  Code,
  Cpu,
  Laptop,
  Zap,
  Search,
  Megaphone,
  Palette,
  Eye,
} from "lucide-react";
import founderImg from "@/imports/founder.png";
import cofounderImg from "@/imports/cofounder.png";
import manyaImg from "@/imports/manya.png";

export const FUERA_CONTACT = {
  tagline: "Growth Powered by Strategy.",
  subBrand: "Build the Future of Your Business.",
  hqShort: "Koramangala 5th Block, Bangalore",
  hqFull: "#1, Mahayogi Vemana Road, 3rd & 5th Block, Koramangala, Bengaluru 560034 / 560068",
  primaryPhone: "+91 94496 58382",
  secondaryPhone: "+91 78999 45862",
  primaryEmail: "contact@fuera.in.net",
  secondaryEmail: "fuera.solutions.23@gmail.com",
  instagramHandle: "@fuera.official.23",
  instagramUrl: "https://instagram.com/fuera.official.23",
};

export const STATS = [
  { val: "50+", label: "Verified Partner Brands", sub: "Startups & Enterprises" },
  { val: "3×", label: "Average Growth Impact", sub: "Measurable Lead Velocity" },
  { val: "12+", label: "Cities Across India", sub: "Bangalore HQ & Regional Reach" },
  { val: "100%", label: "In-House Execution", sub: "Zero Outsourcing • Strict SLAs" },
];

export const TECH_SERVICES = [
  {
    id: "web-dev",
    dept: "tech" as const,
    title: "High-Performance Website Development",
    desc: "Custom-crafted web solutions built with modern frameworks (React, Vite, Next.js). Engineered for sub-second load times, mobile-first responsiveness, and structured SEO architecture.",
    features: [
      "React & Next.js Modern Architecture",
      "Sub-second Core Web Vitals optimization",
      "Semantic HTML5 & JSON-LD Rich Schema",
      "Clean TypeScript code & custom interactions",
    ],
    metric: "<1.5s Load Speed",
    scope: "Website Development",
    slug: "/services/website-development",
    icon: Code,
  },
  {
    id: "web-apps",
    dept: "tech" as const,
    title: "Custom Web Applications & Software",
    desc: "Tailored business applications, interactive portals, and software engines designed to streamline customer workflows, internal operations, and revenue generation.",
    features: [
      "Custom business logic & workflow automation",
      "Robust REST & GraphQL API integrations",
      "Scalable database architecture & state management",
      "Enterprise security & access control",
    ],
    metric: "100% Custom Engineered",
    scope: "Web Applications",
    icon: Cpu,
  },
  {
    id: "ecommerce",
    dept: "tech" as const,
    title: "E-Commerce & Digital Storefronts",
    desc: "High-converting online shopping platforms engineered for seamless checkout experiences, automated catalog management, and payment gateway integrations.",
    features: [
      "Frictionless checkout & one-click purchasing",
      "Payment gateway integration (UPI, Razorpay, Stripe)",
      "Automated stock & inventory synchronisation",
      "Dynamic search & filter performance",
    ],
    metric: "3× Average Conversion Lift",
    scope: "Enterprise Web Engineering",
    icon: Laptop,
  },
  {
    id: "speed-infra",
    dept: "tech" as const,
    title: "Speed Optimization & Cloud Hosting",
    desc: "Full-stack performance tuning, server-side caching, edge CDN routing via Cloudflare, and automated continuous deployment infrastructure.",
    features: [
      "Global CDN edge distribution",
      "Advanced asset minification & webp rendering",
      "SSL Certificate & security headers setup",
      "Automated CI/CD build pipelines",
    ],
    metric: "99.9% Cloud Uptime",
    scope: "Cloud Solutions",
    icon: Zap,
  },
];

export const MARKETING_SERVICES = [
  {
    id: "seo",
    dept: "marketing" as const,
    title: "Google Search Engine Optimization (SEO)",
    desc: "Comprehensive on-page, off-page, and technical SEO designed to secure top 3 Google positions for high-intent business keywords and dominant Bangalore local map packs.",
    features: [
      "High-intent keyword mapping & search clustering",
      "Technical crawlability & mobile indexation audits",
      "Google Business Profile & Review Scanner systems",
      "Authority content architecture & link equity",
    ],
    metric: "Top 3 Google Rankings",
    scope: "Department 02 — FUERA Digital Marketing",
    slug: "/services/google-seo",
    icon: Search,
  },
  {
    id: "performance-ads",
    dept: "marketing" as const,
    title: "Performance Marketing (Meta & Google Ads)",
    desc: "Data-driven paid advertising across Google Search, YouTube, Instagram, and Facebook. Continuous A/B split-testing that maximizes Return On Ad Spend (ROAS).",
    features: [
      "Precision geo-targeting & custom audience cohorts",
      "High-converting landing page click attribution",
      "Negative keyword pruning & bid management",
      "Weekly analytics dashboards & transparent ROAS",
    ],
    metric: "40%+ Lower Cost Per Lead",
    scope: "Performance Growth Systems",
    slug: "/services/performance-marketing",
    icon: Megaphone,
  },
  {
    id: "branding-creative",
    dept: "marketing" as const,
    title: "Brand Strategy & Visual Design Systems",
    desc: "Distinct visual languages that make businesses instantly memorable. Complete design systems covering typography, color science, logo design, and brand guidelines.",
    features: [
      "Comprehensive corporate brand books",
      "Logo suite, emblem variations & iconography",
      "Color theory & editorial typography pairings",
      "Packaging, marketing collateral & pitch decks",
    ],
    metric: "Unified Digital Presence",
    scope: "Brand Identity & Experience Design",
    slug: "/services/branding",
    icon: Palette,
  },
  {
    id: "content-social",
    dept: "marketing" as const,
    title: "Content Creation & Short-Form Video",
    desc: "Studio-grade Reels, educational carousels, and engaging brand narratives that turn passive scrollers into passionate brand advocates.",
    features: [
      "Viral short-form Reels & video scripting",
      "High-engagement Instagram carousel designs",
      "Community management & audience interaction",
      "Brand voice guideline & tone calibration",
    ],
    metric: "5× Instagram Engagement Lift",
    scope: "Department 02 — FUERA Digital Marketing",
    slug: "/services/content-creation",
    icon: Eye,
  },
];

export const MARKETING_SPECIALTY_LINKS = [
  { label: "Meta Ads", to: "/services/meta-ads" },
  { label: "Google Ads", to: "/services/google-ads" },
  { label: "Social Media SMM", to: "/services/social-media-marketing" },
  { label: "Review Scanner", to: "/services/review-scanner" },
];

export const ALL_CASE_STUDIES = [
  {
    client: "RetailX",
    industry: "E-Commerce",
    dept: "01 Tech Solutions",
    solution:
      "Re-engineered frontend using modern React architecture, sub-second caching, and streamlined mobile checkout.",
    result: "3× Inbound Leads",
    metrics: ["<1.2s Load Speed", "+180% Organic Reach", "420% Ad ROI"],
  },
  {
    client: "HealthPro Clinics",
    industry: "Healthcare",
    dept: "01 Tech Solutions",
    solution:
      "Engineered a lightning-fast clinic web app with one-tap WhatsApp API booking and automated doctor calendars.",
    result: "2× Patient Enquiries",
    metrics: ["120+ Monthly Leads", "<1.5s Speed", "+240% Online Bookings"],
  },
  {
    client: "CoreTech Engineering",
    industry: "Industrial Tech",
    dept: "01 Tech Solutions",
    solution:
      "Built a headless web platform with dynamic parametric filtering and instant PDF specification generation.",
    result: "Pan-India Expansion",
    metrics: ["12 Major Cities Reached", "Zero Latency", "100% In-House Code"],
  },
  {
    client: "ZuddhaHerbs",
    industry: "Ayurveda / D2C",
    dept: "02 Digital Marketing",
    solution:
      "Deployed a full-funnel digital growth strategy: performance Meta Ads, educational video Reels, and customer retention.",
    result: "₹50L+ Revenue Impact",
    metrics: ["8,000+ D2C Orders", "500K+ Reach", "38% Repeat Purchase"],
  },
  {
    client: "BuildRight Real Estate",
    industry: "Property Development",
    dept: "02 Digital Marketing",
    solution:
      "Restructured Google Search with high-intent property buyer keywords and geo-fenced Meta luxury lead forms.",
    result: "₹2Cr+ Qualified Leads",
    metrics: ["85+ High-Intent Leads/mo", "−40% Cost Per Lead", "+310% Site Visits"],
  },
  {
    client: "EduTech Solutions",
    industry: "Education",
    dept: "02 Digital Marketing",
    solution:
      "Executed technical on-page Google SEO alongside a daily student-centric short-form Reels campaign.",
    result: "3× Enrolments",
    metrics: ["2K → 11K Followers", "+200% Organic Traffic", "Top 5 Rankings"],
  },
];

export const LEADERSHIP = [
  {
    name: "R. Akash",
    role: "Founder",
    badge: "Executive Leadership",
    image: founderImg,
    bio: "Visionary leader driving the core expansion and technical direction of FUERA.",
  },
  {
    name: "Niranjith M",
    role: "Co-Founder",
    badge: "Executive Leadership",
    image: cofounderImg,
    bio: "Strategist shaping brand operations, partner networks, and product innovation roadmaps.",
  },
  {
    name: "Manya H. R.",
    role: "President",
    badge: "Operations & Strategy",
    image: manyaImg,
    bio: "Spearheading organizational vision, corporate governance, and high-level strategy across both FUERA departments.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Working with FUERA has been a game-changer for our retail brand. Their Google Ads strategy and high-speed web rebuild tripled our inbound enquiries within two months.",
    author: "Rohan Mehta",
    company: "RetailX Bangalore",
    dept: "Tech & Marketing Integration",
  },
  {
    quote:
      "FUERA built our clinic website and ran our Meta Ads. The leads we get now are genuinely qualified and booking rates have surged. The team is transparent and truly invested.",
    author: "Priya Sharma",
    company: "HealthPro Clinics",
    dept: "Tech Solutions",
  },
  {
    quote:
      "Since partnering with FUERA for SEO and social media, our organic traffic has doubled and our Instagram community grew past 11,000 engaged followers.",
    author: "Arjun Nair",
    company: "EduTech Solutions",
    dept: "Digital Marketing",
  },
  {
    quote:
      "The FUERA team's data-driven approach delivered real estate results we hadn't seen with any previous agency. Over ₹2 Crore in qualified inquiries was generated in 4 months.",
    author: "Suresh Kumar",
    company: "BuildRight Real Estate",
    dept: "Performance Marketing",
  },
];
