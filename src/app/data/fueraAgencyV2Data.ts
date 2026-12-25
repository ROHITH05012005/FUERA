import cardLaptopImg from "@/imports/card-laptop.png";
import cardMegaphoneImg from "@/imports/card-megaphone.png";
import floatingIslandImg from "@/imports/floating-island-dark.png";
import fueraBrandLogo from "@/imports/fuera-brand-logo.png";
import fueraTechLogo from "@/imports/fuera-tech-solutions-logo.png";
import fueraEagleArt from "@/imports/fuera-eagle-art.png";
import fueraEagleEmblem from "@/imports/fuera-eagle-emblem.png";
import heroConceptImg from "@/imports/hero-concept-new.jpg";
import zetaGradientImg from "@/imports/zeta-gradient.jpg";

import {
  FUERA_CONTACT,
  STATS,
  TECH_SERVICES,
  MARKETING_SERVICES,
  ALL_CASE_STUDIES,
  TECH_LEADERSHIP,
  MARKETING_LEADERSHIP,
  TESTIMONIALS,
} from "./fueraHomeData";

export {
  FUERA_CONTACT,
  STATS,
  TECH_SERVICES,
  MARKETING_SERVICES,
  ALL_CASE_STUDIES,
  TECH_LEADERSHIP,
  MARKETING_LEADERSHIP,
  TESTIMONIALS,
};

export const FUERA_BRAND_ASSETS = {
  brandLogo: fueraBrandLogo,
  techLogo: fueraTechLogo,
  eagleArt: fueraEagleArt,
  eagleEmblem: fueraEagleEmblem,
  cardLaptop: cardLaptopImg,
  cardMegaphone: cardMegaphoneImg,
  floatingIsland: floatingIslandImg,
  heroConcept: heroConceptImg,
  darkGradient: zetaGradientImg,
  parentCredit: "Powered by AK GROUPS",
  slogan: "BUILD. RANK. GROW.",
};

export const HERO_RING_CARDS = {
  ring1: [
    { badge: "01 TECH", title: "AI & Chatbots", metric: "WhatsApp + Web" },
    { badge: "01 TECH", title: "Custom ERP & CRM", metric: "Billing & Leads" },
    { badge: "01 TECH", title: "Android & Web Apps", metric: "Production Builds" },
    { badge: "01 TECH", title: "Power BI & IoT", metric: "Live Dashboards" },
  ],
  ring2: [
    { badge: "02 MKTG", title: "Google & Local SEO", metric: "Search Dominance" },
    { badge: "02 MKTG", title: "Meta & Google Ads", metric: "Lead Generation" },
    { badge: "02 MKTG", title: "Reels & Video", metric: "Brand Studio" },
    { badge: "02 MKTG", title: "Field & Expos", metric: "Ground Reach" },
  ],
  ring3: [
    { badge: "PACKAGE", title: "Website Launch", metric: "₹17,999 Basic" },
    { badge: "PACKAGE", title: "Business Growth", metric: "₹45,999 Premium" },
    { badge: "CLIENT", title: "Kanti Sweets", metric: "Collaboration" },
    { badge: "CLIENT", title: "Zuddha Ayurveda", metric: "Collaboration" },
  ],
};

export const VERIFIED_COLLABORATIONS = [
  { name: "Kanti Sweets", sector: "Since 1957 • Retail" },
  { name: "BERLYNOAK", sector: "Furniture & Decor" },
  { name: "Chinmaya International Foundation", sector: "Research & Academia" },
  { name: "PMI Bangalore India", sector: "Project Management" },
  { name: "BHIMA Properties", sector: "Real Estate" },
  { name: "Zuddha Ayurveda", sector: "Ayurveda & D2C" },
  { name: "Crimson Lotus", sector: "Luxury Suites" },
  { name: "Shree Mahalakshmi Sweets", sector: "Confectionery" },
  { name: "Coders Academy", sector: "Tech Education" },
  { name: "Kanti Bakes & Flakes", sector: "Bakery & Foods" },
  { name: "Lambda Crunch Inc.", sector: "Speed • Scale • Savings" },
  { name: "CORE", sector: "Industrial & Brand" },
  { name: "InstaKAS", sector: "EdTech Platform" },
  { name: "AYOU", sector: "Wellness" },
  { name: "Raising A Mathematician", sector: "Education Foundation" },
  { name: "BOM", sector: "Commerce" },
  { name: "Cheff", sector: "Food & Hospitality" },
  { name: "Janata Dal (Secular)", sector: "Public Outreach" },
];

export const OVERVIEW_PILLARS = [
  {
    key: "tech",
    variantClass: "is-first",
    imgClass: "is-first",
    badge: "01",
    imageSrc: cardLaptopImg,
    tag: "Department 01 • 9 Divisions",
    title: "FUERA Tech Solutions",
    desc: "Custom AI & WhatsApp chatbots, ERP/CRM systems, software & Android apps, cloud infrastructure, cybersecurity, Power BI, and industrial IoT.",
    scope: "Department 01 — FUERA Tech Solutions",
    ctaRoute: "/services/ai-intelligent-automation",
  },
  {
    key: "marketing",
    variantClass: "is-second",
    imgClass: "is-second",
    badge: "02",
    imageSrc: cardMegaphoneImg,
    tag: "Department 02 • 14 Divisions",
    title: "FUERA Digital Marketing",
    desc: "High-converting web & Shopify builds, technical SEO, Google Business Profile, Reels video production, Meta/Google Ads, branding & field ops.",
    scope: "Department 02 — FUERA Digital Marketing",
    ctaRoute: "/services/seo-search-marketing",
  },
  {
    key: "unified",
    variantClass: "is-third",
    imgClass: "is-third",
    badge: "01+02",
    imageSrc: floatingIslandImg,
    tag: "Two Branches • One FUERA",
    title: "Engineering + Growth",
    desc: "Connected in-house execution linking high-speed software and automated lead capture directly to performance media and retention campaigns.",
    scope: "Both Departments (Full Spectrum Integration)",
    ctaRoute: "/case-studies",
  },
];

export const ENGAGEMENT_TRACKS = [
  {
    id: "basic-website",
    name: "Basic Website Package",
    badgeIcon: "rocket",
    isHighlighted: false,
    summary: "Perfect for startups and small businesses establishing a fast, secure online presence.",
    headlineMetric: "₹17,999",
    unit: "/ complete setup",
    scope: "Website & E-commerce Development",
    ctaLabel: "Choose Basic Package",
    items: [
      "Premium Custom & Mobile-Friendly Website",
      "SEO-Friendly Structure & Google SEO Setup",
      "Google Business Profile Optimization & SSL",
      "Free Hosting Setup, Contact & Social Integration",
    ],
  },
  {
    id: "premium-growth",
    name: "Premium Growth Package",
    badgeIcon: "star",
    isHighlighted: true,
    summary: "Everything in Basic PLUS full digital marketing, paid ads, and creative growth.",
    headlineMetric: "₹45,999",
    unit: "/ full growth stack",
    scope: "Both Departments (Full Spectrum Integration)",
    ctaLabel: "Choose Premium Package",
    items: [
      "Custom Website + .com/.in Domain + Hosting",
      "Complete Google SEO & Social Media Marketing",
      "Meta & Google Ads + Instagram Reels Creation",
      "Lead Generation Funnel & Monthly Reports",
    ],
  },
  {
    id: "enterprise-tech",
    name: "Enterprise & Custom Tech",
    badgeIcon: "flame",
    isHighlighted: false,
    summary: "Tailored architecture for AI chatbots, custom ERP/CRM software, Android apps, and AMC.",
    headlineMetric: "Custom Scope",
    unit: "/ Tech + SLA",
    scope: "Department 01 — FUERA Tech Solutions",
    ctaLabel: "Request Custom Quote",
    items: [
      "AI & WhatsApp Chatbot Automation",
      "Custom ERP, CRM, Billing & Inventory Systems",
      "Power BI Dashboards, Cloud & Security Audits",
      "Dedicated In-House Engineers & SLA Support",
    ],
  },
];
