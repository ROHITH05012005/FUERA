import cardLaptopImg from "@/imports/card-laptop.png";
import cardMegaphoneImg from "@/imports/card-megaphone.png";
import fueraTechCardImg from "@/imports/fuera-tech-solutions-card.png";
import fueraMarketingCardImg from "@/imports/fuera-digital-marketing-card.png";
import fueraUnifiedCardImg from "@/imports/fuera-unified-card.jpg";
import fueraBrandLogo from "@/imports/fuera-brand-logo.png";
import fueraTechLogo from "@/imports/fuera-tech-solutions-logo.png";
import fueraEagleArt from "@/imports/fuera-eagle-art.png";
import fueraEagleEmblem from "@/imports/fuera-eagle-emblem.png";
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
  darkGradient: zetaGradientImg,
  parentCredit: "Powered by AK GROUPS",
  slogan: "BUILD. RANK. GROW.",
};

export interface SuccessfulClientItem {
  slug: string;
  name: string;
  sector: string;
  deptKey: "partner" | "tech" | "marketing";
  badge: string;
  engagement: string;
  result?: string;
  summary: string;
  metrics?: string[];
  quote?: string;
  author?: string;
}

export const VERIFIED_COLLABORATIONS = [
  { name: "Sri Ragavendra Vaibhava", sector: "Restaurant" },
  { name: "Aethorium", sector: "3D Printer" },
  { name: "NexCap", sector: "Fintech & DSA" },
  { name: "EVEX", sector: "Event & Management" },
  { name: "Kishore Nayak", sector: "Fashion Model Portfolio" },
  { name: "Buildege", sector: "Builders & Buy & Sell" },
];

export const SUCCESSFUL_CLIENTS: SuccessfulClientItem[] = [
  {
    slug: "sri-ragavendra-vaibhava",
    name: "Sri Ragavendra Vaibhava",
    sector: "Restaurant",
    deptKey: "partner",
    badge: "Featured Client",
    engagement: "Hospitality & Restaurant Brand Partner",
    summary:
      "Partnering with FUERA across digital brand visibility and local customer engagement in hospitality.",
  },
  {
    slug: "aethorium",
    name: "Aethorium",
    sector: "3D Printer",
    deptKey: "partner",
    badge: "Featured Client",
    engagement: "3D Manufacturing & Hardware Partner",
    summary:
      "Collaborating with FUERA on technology-driven digital presence and specialized manufacturing outreach.",
  },
  {
    slug: "nexcap",
    name: "NexCap",
    sector: "Fintech & DSA",
    deptKey: "partner",
    badge: "Featured Client",
    engagement: "Fintech & DSA Growth Partner",
    summary:
      "Partnering with FUERA to support financial services and DSA digital acquisition pipelines.",
  },
  {
    slug: "evex",
    name: "EVEX",
    sector: "Event & Management",
    deptKey: "partner",
    badge: "Featured Client",
    engagement: "Event & Management Brand Partner",
    summary:
      "Collaborating with FUERA on digital positioning and audience reach for event management initiatives.",
  },
  {
    slug: "kishore-nayak",
    name: "Kishore Nayak",
    sector: "Fashion Model Portfolio",
    deptKey: "partner",
    badge: "Featured Client",
    engagement: "Fashion Model Portfolio & Creative Showcase",
    summary:
      "Custom visual presentation and digital portfolio experience engineered with FUERA's creative studio.",
  },
  {
    slug: "buildege",
    name: "Buildege",
    sector: "Builders & Buy & Sell",
    deptKey: "partner",
    badge: "Featured Client",
    engagement: "Real Estate, Builders & Property Marketplace",
    summary:
      "Digital solutions and property buy-and-sell showcase delivered in partnership with FUERA.",
  },
  {
    slug: "retailx",
    name: "RetailX",
    sector: "E-Commerce",
    deptKey: "tech",
    badge: "01 Tech Solutions",
    engagement: "Meta Ads + Google SEO & React Architecture",
    result: "3× Inbound Leads",
    summary:
      "Re-engineered frontend using modern React architecture, sub-second caching, streamlined mobile checkout, targeted Meta Ads, and on-page Google SEO.",
    metrics: ["<1.2s Load Speed", "+180% Organic Reach", "420% Ad ROI", "−52% Cost Per Lead"],
    quote:
      "Working with FUERA has been a game-changer for our retail brand. Their Google Ads strategy and high-speed web rebuild tripled our inbound enquiries within two months.",
    author: "Rohan Mehta, RetailX Bangalore",
  },
  {
    slug: "healthpro-clinics",
    name: "HealthPro Clinics",
    sector: "Healthcare",
    deptKey: "tech",
    badge: "01 Tech Solutions",
    engagement: "Clinic Web App + WhatsApp Booking & Meta Ads",
    result: "2× Patient Enquiries",
    summary:
      "Engineered a lightning-fast clinic web app with one-tap WhatsApp API booking, automated doctor calendars, and local Meta Ads lead generation.",
    metrics: ["120+ Monthly Leads", "<1.5s Load Speed", "+240% Online Bookings"],
    quote:
      "FUERA built our clinic website and ran our Meta Ads. The leads we get now are genuinely qualified and booking rates have surged. The team is transparent and truly invested.",
    author: "Priya Sharma, HealthPro Clinics",
  },
  {
    slug: "coretech-engineering",
    name: "CoreTech Engineering",
    sector: "Industrial Tech",
    deptKey: "tech",
    badge: "01 Tech Solutions",
    engagement: "Headless Web Platform + Parametric Catalog & SEO",
    result: "Pan-India Expansion",
    summary:
      "Built a headless web platform with dynamic parametric filtering and instant PDF specification generation paired with SEO expansion across major Indian cities.",
    metrics: ["12 Cities Reached", "Zero Latency", "100% In-House Code"],
  },
  {
    slug: "zuddhaherbs",
    name: "ZuddhaHerbs",
    sector: "Ayurveda / D2C",
    deptKey: "marketing",
    badge: "02 Digital Marketing",
    engagement: "D2C Storefront, Meta Ads & Educational Reels",
    result: "₹50L+ Revenue Impact",
    summary:
      "Deployed a full-funnel D2C growth strategy spanning custom e-commerce, performance Meta and Google Ads, educational Reels, and customer retention workflows.",
    metrics: ["8,000+ D2C Orders", "500K+ Reach", "38% Repeat Purchase"],
    quote:
      "FUERA helped us go from a distributor-only brand to a thriving D2C business. The results in Year 1 exceeded everything we had hoped for.",
    author: "Kavitha Rao, ZuddhaHerbs",
  },
  {
    slug: "buildright-real-estate",
    name: "BuildRight Real Estate",
    sector: "Property Development",
    deptKey: "marketing",
    badge: "02 Digital Marketing",
    engagement: "Google Search + Geo-Fenced Meta Lead Gen",
    result: "₹2Cr+ Qualified Leads",
    summary:
      "Restructured Google Search with high-intent buyer keywords alongside geo-fenced Meta lead forms, custom audiences, and A/B-tested creatives.",
    metrics: ["85+ High-Intent Leads/mo", "−40% Cost Per Lead", "+310% Site Visits"],
    quote:
      "The FUERA team's data-driven approach delivered real estate results we hadn't seen with any previous agency. Over ₹2 Crore in qualified inquiries was generated in 4 months.",
    author: "Suresh Kumar, BuildRight Real Estate",
  },
  {
    slug: "edutech-solutions",
    name: "EduTech Solutions",
    sector: "Education",
    deptKey: "marketing",
    badge: "02 Digital Marketing",
    engagement: "Technical Google SEO + Social Media Reels",
    result: "3× Enrolments",
    summary:
      "Executed technical on-page Google SEO alongside a student-centric short-form Reels and carousel calendar targeting aspiring learners.",
    metrics: ["2K → 11K Followers", "+200% Organic Traffic", "Top 5 Rankings"],
    quote:
      "Since partnering with FUERA for SEO and social media, our organic traffic has doubled and our Instagram community grew past 11,000 engaged followers.",
    author: "Arjun Nair, EduTech Solutions",
  },
  {
    slug: "fitlife-gym",
    name: "FitLife Gym",
    sector: "Fitness",
    deptKey: "marketing",
    badge: "02 Digital Marketing",
    engagement: "Local SEO, Google Business Profile & 5km Meta Ads",
    result: "2× Memberships",
    summary:
      "Launched hyper-targeted local SEO, Google Business Profile optimisation, and a 5km radius Meta Ads launch campaign driving high-volume local walk-ins.",
    metrics: ["+400% GBP Views", "150+ Walk-ins from Ads", "45-Day Launch Target"],
    quote:
      "We hit our 3-month membership target in just 45 days. FUERA's local ad strategy was sharper than anything we'd tried before.",
    author: "Rahul D., FitLife Gym",
  },
];

export const OVERVIEW_PILLARS = [
  {
    key: "tech",
    variantClass: "is-first",
    imgClass: "is-first",
    badge: "01",
    imageSrc: fueraTechCardImg,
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
    imageSrc: fueraMarketingCardImg,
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
    imageSrc: fueraUnifiedCardImg,
    tag: "Two Branches • One FUERA",
    title: "Engineering + Growth",
    desc: "Connected in-house execution linking high-speed software and automated lead capture directly to performance media and retention campaigns.",
    scope: "Both Departments (Full Spectrum Integration)",
    ctaRoute: "/case-studies",
  },
];
