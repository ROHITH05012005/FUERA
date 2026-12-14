import {
  Code,
  Share2,
  Target,
  Megaphone,
  Search,
  Palette,
  ScanSearch,
  Video,
  Globe2,
  Cpu,
  Layers,
  Zap,
  TrendingUp,
  Award,
  Users,
  Shield,
  Clock,
  Sparkles,
  Smartphone,
  Eye,
  MessageSquare,
  ThumbsUp,
  Flame,
  CheckCircle,
  MapPin,
  Bot,
  Database,
  Code2,
  Cloud,
  ShieldCheck,
  BarChart3,
  GraduationCap,
  Workflow,
  Mail,
  ShoppingBag,
  Compass,
  Calendar
} from "lucide-react";

export interface ServiceBenefit {
  title: string;
  description: string;
  icon: any;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceInfo {
  id: string;
  title: string;
  subtitle: string;
  heroImage: string;
  overview: string;
  benefits: ServiceBenefit[];
  process: ServiceProcessStep[];
  features: string[];
}

export const SERVICES_DATA: Record<string, ServiceInfo> = {
  "website-development": {
    id: "website-development",
    title: "Website Development",
    subtitle: "High-performance, custom-crafted web experiences engineered to convert traffic into loyal customers.",
    heroImage: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1400&h=700&fit=crop&auto=format",
    overview: "Your website is the digital storefront of your business. We don't just build websites; we design high-converting, lightning-fast digital solutions. Leveraging modern tech stacks (React, Vite, Next.js), we focus on responsive UI/UX design, sub-second load times, and clean semantic structures that search engines love.",
    benefits: [
      {
        title: "Custom UI/UX Design",
        description: "Tailored to your brand style guide, ensuring a completely unique aesthetic that stands out.",
        icon: Palette
      },
      {
        title: "Speed Optimization",
        description: "Sub-second load times using advanced caching, image optimization, and clean React code.",
        icon: Zap
      },
      {
        title: "SEO-Ready Architecture",
        description: "Built-in meta tags, structured JSON-LD schema, and semantic HTML for instant ranking potential.",
        icon: Search
      }
    ],
    process: [
      {
        step: "01",
        title: "Wireframing & UX Design",
        description: "We map out user flows and design high-fidelity interactive screens in Figma for your review."
      },
      {
        step: "02",
        title: "React/Next.js Engineering",
        description: "We write clean, semantic TypeScript code to turn static mockups into interactive web apps."
      },
      {
        step: "03",
        title: "Launch & Support",
        description: "We configure hosting on Vercel/Netlify, perform extensive browser testing, and go live."
      }
    ],
    features: [
      "Responsive layout for Mobile, Tablet & Desktop",
      "Interactive slider components & dynamic graphics",
      "Form validation with secure spam protection",
      "SSL Certificate setup & Domain mapping",
      "Integration with analytics tools (Google Analytics, Hotjar)"
    ]
  },
  "social-media-marketing": {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    subtitle: "Organically grow your brand and build a passionate digital community around your products.",
    heroImage: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1400&h=700&fit=crop&auto=format",
    overview: "Social media is where your customers discover, engage with, and review your brand. We design organic content strategies that position your company as an industry leader. By creating high-value Reels, interactive Stories, and cohesive grid feeds, we foster high engagement rates and turn followers into advocates.",
    benefits: [
      {
        title: "Cohesive Feed Aesthetic",
        description: "A customized visual theme for Instagram, LinkedIn, and Facebook that matches your brand guidelines.",
        icon: Sparkles
      },
      {
        title: "Reels & Video Strategy",
        description: "Short-form vertical video strategies tailored to capture algorithmic attention and trends.",
        icon: Video
      },
      {
        title: "Daily Channel Management",
        description: "Regular community engagement, replying to comments, and monitoring incoming direct messages.",
        icon: MessageSquare
      }
    ],
    process: [
      {
        step: "01",
        title: "Brand & Competitor Audit",
        description: "We analyze your current social media footprint and review what top competitors are doing successfully."
      },
      {
        step: "02",
        title: "Monthly Content Calendar",
        description: "We plan out all creatives, carousels, video scripts, and copy captions 30 days in advance."
      },
      {
        step: "03",
        title: "Analytics & Iteration",
        description: "We review monthly performance logs to see which formats drive the most reach and conversions."
      }
    ],
    features: [
      "Custom graphic templates designed in Figma",
      "Hashtag research & trend alignment",
      "Active story posting (polls, Q&A, behind-the-scenes)",
      "LinkedIn thought leadership posts for founders",
      "Comprehensive monthly performance review deck"
    ]
  },
  "performance-marketing": {
    id: "performance-marketing",
    title: "Performance Marketing",
    subtitle: "Direct-response advertising campaigns optimized for high return on ad spend (ROAS) and sales.",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&h=700&fit=crop&auto=format",
    overview: "Stop guessing if your marketing spend works. Our performance marketing framework is data-first, tracking every single dollar spent from impression to final check-out. We run cross-channel campaigns using advanced pixel attribution, split-testing creatives, and laser-targeted demographic lists to maximize your conversions.",
    benefits: [
      {
        title: "ROAS-Driven Approach",
        description: "Every campaign is optimized for high return on ad spend and scaling what drives profit.",
        icon: TrendingUp
      },
      {
        title: "Continuous A/B Testing",
        description: "We split test headlines, copy, videos, and layouts to constantly improve conversion rates.",
        icon: Layers
      },
      {
        title: "Demographic Precision",
        description: "Advanced targeting to put your brand in front of ready-to-buy decision makers.",
        icon: Target
      }
    ],
    process: [
      {
        step: "01",
        title: "Funnel Strategy Formulation",
        description: "We design multi-stage campaigns targeting Cold, Warm, and Hot audiences separately."
      },
      {
        step: "02",
        title: "Creative & Copy Rollout",
        description: "We deploy multiple visual variants and copy angles to discover the best performer."
      },
      {
        step: "03",
        title: "Scale & Budget Shift",
        description: "We aggressively scale successful ad-sets while turning off underperforming ones."
      }
    ],
    features: [
      "Multi-channel tracking pixel integration",
      "Dynamic retargeting setup (DABA/DPA)",
      "Lead generation forms with CRM integrations",
      "LTV & CAC calculations and dashboarding",
      "Weekly performance logs and direct communications"
    ]
  },
  "meta-ads": {
    id: "meta-ads",
    title: "Meta Ads",
    subtitle: "Command attention across Instagram, Facebook, and Messenger with visual ads that sell.",
    heroImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1400&h=700&fit=crop&auto=format",
    overview: "Meta's family of apps contains the world's most powerful audience mapping data. We help you capitalize on this through high-performing Instagram Reels ads, Facebook carousel placements, and conversion-optimized Messenger campaigns. Our team manages copy, creative, audience building, and scaling.",
    benefits: [
      {
        title: "Creative Concept Testing",
        description: "We test multiple creator-style videos and static graphics to beat ad fatigue.",
        icon: Video
      },
      {
        title: "Custom & Lookalike Audiences",
        description: "We build lookalikes of your past buyers and retarget landing page visitors.",
        icon: Users
      },
      {
        title: "CAPI & Pixel Optimization",
        description: "Conversion API setup bypasses cookie limits for accurate event attribution.",
        icon: Cpu
      }
    ],
    process: [
      {
        step: "01",
        title: "Asset Development",
        description: "We write conversion-focused copy and design mobile-first video/graphic creatives."
      },
      {
        step: "02",
        title: "Meta Campaign Launch",
        description: "We deploy CBO and ABO campaigns targeting carefully vetted interest groups."
      },
      {
        step: "03",
        title: "Frequency & Ad Fatigue Management",
        description: "We cycle in new creatives as older ones start showing diminishing ROAS."
      }
    ],
    features: [
      "Instagram Reels and Stories vertical placements",
      "High-intent lead generation forms",
      "Integration with Meta Commerce Catalog",
      "Dynamic creative optimization (DCO) setup",
      "Weekly analytics reporting"
    ]
  },
  "google-ads": {
    id: "google-ads",
    title: "Google Ads",
    subtitle: "Show up at the top of Search results right when high-intent buyers search for you.",
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&h=700&fit=crop&auto=format",
    overview: "Google Ads allows you to intercept users with high buying intent. Unlike social media discovery, Google users are actively searching for a solution. We build search campaigns, Performance Max setup, and call-only campaigns targeting high-intent commercial keywords to ensure you win the click.",
    benefits: [
      {
        title: "Intent-Based Bidding",
        description: "We target commercial terms like 'hire digital agency' rather than generic queries.",
        icon: Search
      },
      {
        title: "Negative Keyword Control",
        description: "Rigorous daily maintenance to filter out irrelevant searches and conserve budget.",
        icon: Shield
      },
      {
        title: "Ad Strength Optimization",
        description: "Creating premium headlines, descriptions, and site extensions for higher CTR.",
        icon: Zap
      }
    ],
    process: [
      {
        step: "01",
        title: "Search Term Research",
        description: "We gather search volumes, competition rates, and average CPC estimates for your keywords."
      },
      {
        step: "02",
        title: "Campaign Configuration",
        description: "We build structured ad groups, define match types, and set up conversion tracking."
      },
      {
        step: "03",
        title: "Bid Strategy Optimization",
        description: "Transitioning campaigns from Max Clicks to Max Conversions as data accumulates."
      }
    ],
    features: [
      "Search, Display & Performance Max (PMax) setups",
      "Local Map Pack ad campaigns for brick-and-mortars",
      "Google Tag Manager (GTM) event setups",
      "Sitelink, Callout, and Structured Snippet extensions",
      "Detailed search query reports"
    ]
  },
  "google-seo": {
    id: "google-seo",
    title: "Google SEO",
    subtitle: "Drive sustainable, organic traffic that compounds over time without active ad spend.",
    heroImage: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=1400&h=700&fit=crop&auto=format",
    overview: "Search Engine Optimization is the ultimate digital asset. We help your business claim page-one rankings for keywords that drive actual commercial value. Our approach includes fixing technical crawl errors, optimizing your on-page copy, and earning links from authoritative websites.",
    benefits: [
      {
        title: "Compounding Traffic",
        description: "Organic rankings keep driving visitors 24/7 without paying per click.",
        icon: TrendingUp
      },
      {
        title: "Enhanced Trust & Authority",
        description: "Users inherently trust organic results more than paid advertisements.",
        icon: Award
      },
      {
        title: "Technical Site Health",
        description: "Optimized XML sitemaps, robots.txt, schema, and page speeds for crawl bots.",
        icon: Code
      }
    ],
    process: [
      {
        step: "01",
        title: "Technical Audit & Clean",
        description: "We run deep crawler diagnostics to fix indexing issues, 404s, and slow-loading assets."
      },
      {
        step: "02",
        title: "Keyword & Content Plan",
        description: "We map out high-value informational and commercial content hubs to write."
      },
      {
        step: "03",
        title: "Link Building Outreach",
        description: "We secure high-quality backlinks from trusted domains to build domain authority."
      }
    ],
    features: [
      "Semantic keyword research & content mapping",
      "On-page heading, image alt, and title optimization",
      "Google Search Console & Analytics setup",
      "Local SEO (Google Business Profile optimization)",
      "Technical Schema markup creation"
    ]
  },
  "branding": {
    id: "branding",
    title: "Branding",
    subtitle: "Build a premium, cohesive visual identity that commands authority and builds trust.",
    heroImage: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=1400&h=700&fit=crop&auto=format",
    overview: "A brand is more than a logo; it is the feeling and identity associated with your business. We design comprehensive visual ecosystems including typography, custom logo marks, cohesive color palettes, and detailed brand identity books to ensure your presence remains premium across web, print, and social channels.",
    benefits: [
      {
        title: "Memorable Logo Identity",
        description: "A custom logo symbol and wordmark designed to be highly recognizable.",
        icon: Sparkles
      },
      {
        title: "Comprehensive Style Guides",
        description: "Rules for fonts, colors, imagery, and logo usage to ensure future consistency.",
        icon: Layers
      },
      {
        title: "Premium Visual Position",
        description: "Visual assets that position your brand as a premium and trusted choice.",
        icon: Eye
      }
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Identity Survey",
        description: "We align on target personas, design tastes, core values, and industry competitor styles."
      },
      {
        step: "02",
        title: "Concept Presentations",
        description: "We showcase multiple distinct creative logo concepts in real-world mockups."
      },
      {
        step: "03",
        title: "Collateral & Guidelines",
        description: "We export final vector files, build the brand book, and design business cards/stationery."
      }
    ],
    features: [
      "Custom vector logo packages (SVG, PNG, EPS)",
      "Brand Color Palette definition (HEX, RGB, CMYK)",
      "Typography selection and hierarchy guidance",
      "Social Media brand kit (profile assets, headers)",
      "Print-ready collateral design (business cards, letterheads)"
    ]
  },
  "review-scanner": {
    id: "review-scanner",
    title: "Review Scanner",
    subtitle: "Automate five-star review acquisition, monitor reputation, and boost local map rank.",
    heroImage: "https://images.unsplash.com/photo-1521791136368-1a8519007b51?w=1400&h=700&fit=crop&auto=format",
    overview: "92% of customers read online reviews before choosing a service. Our proprietary Review Scanner simplifies reputation building. We set up automated feedback request campaigns via SMS & WhatsApp, helping you secure five-star Google reviews while catching negative feedback internally before it hits the web.",
    benefits: [
      {
        title: "Automated Feedback Loops",
        description: "Send automatic review prompts via WhatsApp/SMS after a sale or booking.",
        icon: Clock
      },
      {
        title: "Local Map Rankings Boost",
        description: "Higher positive review volume signals Google to rank your map listing higher.",
        icon: MapPin
      },
      {
        title: "Reputation Shielding",
        description: "Private feedback channel directs negative reviews internally for prompt resolution.",
        icon: Shield
      }
    ],
    process: [
      {
        step: "01",
        title: "Platform Integration",
        description: "We link your CRM or sales system to trigger the Review Scanner automation."
      },
      {
        step: "02",
        title: "Template Copywriting",
        description: "We write highly converting, friendly request scripts for SMS and WhatsApp messages."
      },
      {
        step: "03",
        title: "Dashboard Setup",
        description: "You receive a live dashboard to track review acquisition rates and response logs."
      }
    ],
    features: [
      "WhatsApp & SMS API campaign templates",
      "Smart routing for positive vs negative feedback",
      "Google Business Profile API integration",
      "Real-time analytics rating dashboard",
      "Printable QR code review stands for in-store checkout"
    ]
  },
  "content-creation": {
    id: "content-creation",
    title: "Content Creation",
    subtitle: "High-quality, viral-ready video, photo, and copywriting that tells your brand story.",
    heroImage: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1400&h=700&fit=crop&auto=format",
    overview: "In today's digital landscape, content is currency. We produce premium short-form videos, custom illustrations, high-conversion ad creatives, and search-optimized copy that captures eyes and converts clicks. From scripts to production, editing, and optimization, we handle the full production line.",
    benefits: [
      {
        title: "Viral Hook Video Editing",
        description: "We edit short-form Reels & TikToks with engaging subtitles, effects, and pacing.",
        icon: Video
      },
      {
        title: "Direct-Response Copy",
        description: "Persuasive text copy for landing pages, emails, and social ads that motivates action.",
        icon: Flame
      },
      {
        title: "High-End Custom Assets",
        description: "Graphics and illustrations crafted by custom vector designers, not template editors.",
        icon: Sparkles
      }
    ],
    process: [
      {
        step: "01",
        title: "Creative Briefing & Scripts",
        description: "We map out visual storyboards, hooks, scripts, and production assets."
      },
      {
        step: "02",
        title: "Design & Post-Production",
        description: "We film/design the visual elements, refine color grading, and format dimensions."
      },
      {
        step: "03",
        title: "SEO Copywriting Sync",
        description: "Integrating high-ranking keywords into all social captions and blogs before publish."
      }
    ],
    features: [
      "Reels & YouTube Shorts scriptwriting and editing",
      "Custom vector illustrations & infographic design",
      "High-conversion email newsletter copywriting",
      "Ad creative design packs (Static, Carousel, Video)",
      "SEO blog and long-form article writing"
    ]
  },
  "ai-intelligent-automation": {
    id: "ai-intelligent-automation",
    title: "AI & Intelligent Automation",
    subtitle: "Deploy intelligent AI agents, WhatsApp automation, and workflow integrations that operate 24/7.",
    heroImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1400&h=700&fit=crop&auto=format",
    overview: "FUERA Tech Solutions designs practical AI & Intelligent Automation systems that remove manual bottlenecks across customer support, sales follow-ups, and internal operations. From WhatsApp AI Automation to website chatbots and multi-step workflow orchestration, our systems respond instantly and convert leads around the clock.",
    benefits: [
      {
        title: "Instant Customer Engagement",
        description: "Deploy trained AI Chatbot Development for both websites and WhatsApp Business channels.",
        icon: Bot
      },
      {
        title: "End-to-End Workflow Sync",
        description: "Connect leads, support tickets, and internal approvals with AI-Powered Workflow Integration.",
        icon: Workflow
      },
      {
        title: "Consistent Lead Follow-Ups",
        description: "Automated Lead Follow-ups ensure zero dropped enquiries and faster conversion cycles.",
        icon: Clock
      }
    ],
    process: [
      {
        step: "01",
        title: "Workflow & Bottleneck Audit",
        description: "We map repetitive support, follow-up, and operational workflows ready for AI Automation."
      },
      {
        step: "02",
        title: "Bot & Pipeline Engineering",
        description: "We build Website Chatbots, WhatsApp AI Automation, and Customer Support Automation flows."
      },
      {
        step: "03",
        title: "Testing & Live Optimization",
        description: "We deploy into your live channels, monitor responses, and tune accuracy continuously."
      }
    ],
    features: [
      "AI Automation",
      "AI Chatbot Development",
      "WhatsApp AI Automation",
      "Website Chatbots",
      "Customer Support Automation",
      "Business Process Automation",
      "AI-Powered Workflow Integration",
      "Automated Lead Follow-ups"
    ]
  },
  "erp-crm-solutions": {
    id: "erp-crm-solutions",
    title: "ERP & CRM Solutions",
    subtitle: "Unified ERP, CRM, billing, inventory, and employee management platforms engineered around your operations.",
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&h=700&fit=crop&auto=format",
    overview: "Stop forcing your business into rigid off-the-shelf spreadsheets. FUERA Tech Solutions builds Custom ERP Solutions and CRM Development tailored to your sales pipelines, inventory movement, employee operations, and billing workflows.",
    benefits: [
      {
        title: "Unified Operational Core",
        description: "Centralize Lead Management Systems, Employee Management Systems, and Inventory Management Systems.",
        icon: Database
      },
      {
        title: "Clear Revenue Visibility",
        description: "Track deals from first enquiry through billing with Sales Tracking Systems.",
        icon: TrendingUp
      },
      {
        title: "Custom-Built Modules",
        description: "Every screen, role permission, and billing rule matches your exact business process.",
        icon: Layers
      }
    ],
    process: [
      {
        step: "01",
        title: "Operational Mapping",
        description: "We document how leads, staff, stock, and invoices move across your organization."
      },
      {
        step: "02",
        title: "Custom ERP & CRM Build",
        description: "We engineer modular ERP, CRM, billing, and sales tracking interfaces with clean APIs."
      },
      {
        step: "03",
        title: "Rollout & Team Onboarding",
        description: "We migrate structured records, configure access control, and train your team."
      }
    ],
    features: [
      "ERP Development",
      "Custom ERP Solutions",
      "CRM Development",
      "Lead Management Systems",
      "Employee Management Systems",
      "Inventory Management Systems",
      "Billing & Business Management Software",
      "Sales Tracking Systems"
    ]
  },
  "software-application-development": {
    id: "software-application-development",
    title: "Software & Application Development",
    subtitle: "Custom software, Android mobile apps, web applications, e-commerce platforms, and robust API ecosystems.",
    heroImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400&h=700&fit=crop&auto=format",
    overview: "From bespoke internal Business Applications and Android mobile apps to Booking & Appointment platforms and full-scale E-commerce stores, FUERA Tech Solutions engineers clean, maintainable software built for speed, usability, and scale.",
    benefits: [
      {
        title: "Cross-Platform Engineering",
        description: "Ship Web Application Development and Android Application Development from one dedicated team.",
        icon: Smartphone
      },
      {
        title: "Commercial Readiness",
        description: "Purpose-built E-commerce Application Development and Booking & Appointment Applications.",
        icon: Code2
      },
      {
        title: "Seamless API Connectivity",
        description: "API Development & Integration links payment gateways, CRMs, and third-party services reliably.",
        icon: Zap
      }
    ],
    process: [
      {
        step: "01",
        title: "Architecture & UX Blueprint",
        description: "We define data models, user roles, screen flows, and API specifications before coding."
      },
      {
        step: "02",
        title: "Iterative Engineering",
        description: "We build web, Android, e-commerce, or booking modules with strict code quality."
      },
      {
        step: "03",
        title: "QA, Launch & Maintenance",
        description: "Full device testing, production deployment, and ongoing feature evolution."
      }
    ],
    features: [
      "Custom Software Development",
      "Android Application Development",
      "Business Applications",
      "Web Application Development",
      "E-commerce Application Development",
      "Booking & Appointment Applications",
      "API Development & Integration"
    ]
  },
  "cloud-it-solutions": {
    id: "cloud-it-solutions",
    title: "Cloud & IT Solutions",
    subtitle: "Reliable cloud deployments, seamless migrations, server administration, and disaster-ready backup systems.",
    heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400&h=700&fit=crop&auto=format",
    overview: "Your applications require resilient, fast, and properly managed infrastructure underneath. FUERA Tech Solutions delivers Cloud Computing Solutions, zero-downtime Cloud Migration, Website Hosting Management, and proactive Data Backup & Recovery.",
    benefits: [
      {
        title: "Managed Cloud & Hosting",
        description: "Reliable Cloud Deployment and Website Hosting Management tuned for uptime and speed.",
        icon: Cloud
      },
      {
        title: "Smooth Cloud Migration",
        description: "Move legacy workloads onto modern cloud servers without interrupting active users.",
        icon: Layers
      },
      {
        title: "Backup & Infrastructure Care",
        description: "Automated Data Backup & Recovery, Server Management, and IT Infrastructure Management.",
        icon: Shield
      }
    ],
    process: [
      {
        step: "01",
        title: "Infrastructure Assessment",
        description: "We audit workloads, storage needs, traffic spikes, and existing hosting configurations."
      },
      {
        step: "02",
        title: "Cloud Setup & Migration",
        description: "We provision servers, configure SSL/DNS, automate backups, and execute cutover safely."
      },
      {
        step: "03",
        title: "24/7 Monitoring & Tuning",
        description: "Ongoing Server Management and resource scaling keep platforms responsive."
      }
    ],
    features: [
      "Cloud Computing Solutions",
      "Cloud Deployment",
      "Website Hosting Management",
      "Cloud Migration",
      "Data Backup & Recovery",
      "Server Management",
      "IT Infrastructure Management"
    ]
  },
  "cybersecurity-it-support": {
    id: "cybersecurity-it-support",
    title: "Cybersecurity & IT Support",
    subtitle: "Proactive security audits, business email defense, data protection, and dependable IT maintenance contracts.",
    heroImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1400&h=700&fit=crop&auto=format",
    overview: "Protect your websites, customer data, and internal systems against downtime and threats. FUERA Tech Solutions delivers Website Security Audits, Business Email Security, Data Protection Solutions, hands-on IT Technical Support, and Annual Maintenance Contracts (AMC).",
    benefits: [
      {
        title: "Website & Email Defense",
        description: "Identify vulnerabilities early with Website Security Audits and harden Business Email Security.",
        icon: ShieldCheck
      },
      {
        title: "Data Protection Standards",
        description: "Implement access hygiene, SSL/DNS safeguards, and structured Data Protection Solutions.",
        icon: Shield
      },
      {
        title: "Dependable Ongoing AMC",
        description: "Responsive IT Technical Support, System Maintenance, and Annual Maintenance Contracts (AMC).",
        icon: Clock
      }
    ],
    process: [
      {
        step: "01",
        title: "Security & System Audit",
        description: "We inspect websites, email authentication (SPF/DKIM/DMARC), and system exposure."
      },
      {
        step: "02",
        title: "Hardening & Protection",
        description: "We patch misconfigurations, enforce access controls, and secure business endpoints."
      },
      {
        step: "03",
        title: "Continuous IT Support & AMC",
        description: "Scheduled maintenance, health checks, and rapid support ticket resolution."
      }
    ],
    features: [
      "Website Security Audits",
      "Cybersecurity Solutions",
      "Business Email Security",
      "Data Protection Solutions",
      "IT Technical Support",
      "System Maintenance",
      "Annual Maintenance Contracts (AMC)"
    ]
  },
  "business-intelligence-analytics": {
    id: "business-intelligence-analytics",
    title: "Business Intelligence & Analytics",
    subtitle: "Transform raw business records into interactive Power BI dashboards and actionable executive insights.",
    heroImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&h=700&fit=crop&auto=format",
    overview: "Make confident decisions backed by real numbers instead of scattered spreadsheets. FUERA Tech Solutions builds custom Power BI Dashboards, Sales Analytics, Financial Reporting Dashboards, and Employee Performance Dashboards tailored to decision-makers.",
    benefits: [
      {
        title: "Executive Power BI Clarity",
        description: "Interactive Power BI Dashboards consolidating revenue, operations, and KPIs in real time.",
        icon: BarChart3
      },
      {
        title: "Sales & Financial Tracking",
        description: "Monitor pipeline velocity, margins, and forecasts via Sales & Financial Reporting Dashboards.",
        icon: TrendingUp
      },
      {
        title: "Team Performance Insights",
        description: "Clear Employee Performance Dashboards and Data Visualization across departments.",
        icon: Users
      }
    ],
    process: [
      {
        step: "01",
        title: "Data Source Consolidation",
        description: "We connect databases, ERPs, CRMs, billing tools, and spreadsheets into clean data models."
      },
      {
        step: "02",
        title: "Dashboard & KPI Design",
        description: "We craft intuitive Power BI visuals for sales, finance, and leadership oversight."
      },
      {
        step: "03",
        title: "Automation & Drill-Down",
        description: "Scheduled refreshes and role-based filters give teams instant answers anytime."
      }
    ],
    features: [
      "Power BI Dashboards",
      "Business Data Analytics",
      "Sales Analytics",
      "Financial Reporting Dashboards",
      "Employee Performance Dashboards",
      "Data Visualization",
      "Business Intelligence Solutions"
    ]
  },
  "engineering-industrial-solutions": {
    id: "engineering-industrial-solutions",
    title: "Engineering & Industrial Solutions",
    subtitle: "IoT architectures, industrial automation, sensor integration, and smart monitoring & energy systems.",
    heroImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&h=700&fit=crop&auto=format",
    overview: "FUERA Tech Solutions bridges software intelligence with hardware environments. We build Engineering Projects, IoT Solutions, Industrial Automation workflows, Sensor Integration, Equipment Monitoring, and Smart Energy Management platforms.",
    benefits: [
      {
        title: "Live Telemetry & Sensors",
        description: "Connect industrial hardware cleanly via Sensor Integration and Smart Monitoring Systems.",
        icon: Cpu
      },
      {
        title: "Equipment & Process Control",
        description: "Reduce downtime with real-time Equipment Monitoring and Industrial Automation.",
        icon: Zap
      },
      {
        title: "Smart Energy Efficiency",
        description: "Track power consumption and automate efficiency using Smart Energy Management.",
        icon: CheckCircle
      }
    ],
    process: [
      {
        step: "01",
        title: "Hardware & Field Discovery",
        description: "We evaluate sensors, controllers, communication protocols, and monitoring targets."
      },
      {
        step: "02",
        title: "IoT & Automation Build",
        description: "We develop telemetry ingestion, control logic, alerts, and monitoring dashboards."
      },
      {
        step: "03",
        title: "Deployment & Calibration",
        description: "Field testing, calibration, and long-term telemetry reliability checks."
      }
    ],
    features: [
      "Engineering Projects",
      "IoT Solutions",
      "Industrial Automation",
      "Smart Monitoring Systems",
      "Sensor Integration",
      "Equipment Monitoring",
      "Smart Energy Management"
    ]
  },
  "pinterest-platform-solutions": {
    id: "pinterest-platform-solutions",
    title: "Pinterest & Platform Solutions",
    subtitle: "Structured Pinterest Business systems, automated publishing pipelines, and cross-platform API integrations.",
    heroImage: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1400&h=700&fit=crop&auto=format",
    overview: "Turn visual discovery channels and digital platforms into automated traffic and catalog engines. FUERA Tech Solutions delivers Pinterest Business Setup, Pinterest Account Management, Pinterest Automation & Integration, and custom Platform Integration Solutions.",
    benefits: [
      {
        title: "Verified Business Architecture",
        description: "Structured Pinterest Business Setup, rich pins, catalog verification, and board hierarchy.",
        icon: Share2
      },
      {
        title: "Automated Publishing & Sync",
        description: "Eliminate manual uploads with Pinterest Automation & Integration tied to your store or CMS.",
        icon: Workflow
      },
      {
        title: "Connected Platform Ecosystem",
        description: "Custom Platform Integration Solutions uniting analytics, e-commerce catalogs, and CRMs.",
        icon: Layers
      }
    ],
    process: [
      {
        step: "01",
        title: "Account & Catalog Audit",
        description: "We configure or audit Pinterest Business verification, domains, and product feeds."
      },
      {
        step: "02",
        title: "Automation & API Linking",
        description: "We connect automated pin scheduling, feed syncing, and conversion tracking integrations."
      },
      {
        step: "03",
        title: "Managed Growth & Reporting",
        description: "Continuous Pinterest Account Management and cross-platform performance visibility."
      }
    ],
    features: [
      "Pinterest Business Setup",
      "Pinterest Account Management",
      "Pinterest Automation & Integration",
      "Platform Integration Solutions"
    ]
  },
  "internship-professional-training": {
    id: "internship-professional-training",
    title: "Internship & Professional Training",
    subtitle: "Practical technical internships, AI & software development training, and industry-oriented engineering projects.",
    heroImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&h=700&fit=crop&auto=format",
    overview: "Bridge the gap between academic theory and real production engineering. FUERA Tech Solutions runs Technical Internships alongside structured Software Development Training, AI & Automation Training, Web Development Training, Engineering Training, and Industry-Oriented Projects.",
    benefits: [
      {
        title: "Real Production Exposure",
        description: "Work on Industry-Oriented Projects mirroring modern software, web, and AI delivery.",
        icon: GraduationCap
      },
      {
        title: "Structured Engineering Tracks",
        description: "Hands-on Software Development Training, Web Development Training, and AI & Automation Training.",
        icon: Code2
      },
      {
        title: "Career-Ready Mentorship",
        description: "Practical Engineering Training and Professional Skill Development guided by practicing builders.",
        icon: Users
      }
    ],
    process: [
      {
        step: "01",
        title: "Track & Skill Assessment",
        description: "Select Software, Web, AI & Automation, or Engineering project tracks tailored to goals."
      },
      {
        step: "02",
        title: "Guided Build Sprints",
        description: "Build real-world modules with code reviews, system design mentorship, and modern tooling."
      },
      {
        step: "03",
        title: "Project Evaluation & Readiness",
        description: "Complete capstone deployment, technical portfolio refinement, and skill readiness review."
      }
    ],
    features: [
      "Technical Internships",
      "Software Development Training",
      "AI & Automation Training",
      "Web Development Training",
      "Engineering Training",
      "Industry-Oriented Projects",
      "Professional Skill Development"
    ]
  },
  "website-ecommerce-development": {
    id: "website-ecommerce-development",
    title: "Website & E-commerce Development",
    subtitle: "Business websites, conversion landing pages, Shopify & WooCommerce stores, and proactive website maintenance.",
    heroImage: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1400&h=700&fit=crop&auto=format",
    overview: "FUERA Digital Marketing crafts conversion-ready websites and online stores built to turn traffic into measurable revenue. From bespoke Website Design and high-converting Landing Page Development to Shopify Store Setup, WooCommerce Setup, and Website Maintenance, we engineer every storefront for speed and growth.",
    benefits: [
      {
        title: "Conversion-Focused Storefronts",
        description: "Launch full E-commerce Website Development with seamless Shopify and WooCommerce Store Setup.",
        icon: ShoppingBag
      },
      {
        title: "High-Intent Landing Pages",
        description: "Dedicated Business Websites and Landing Page Development engineered for paid campaign ROI.",
        icon: Layers
      },
      {
        title: "Reliable Website Maintenance",
        description: "Proactive updates, speed tuning, and security monitoring to keep every page online.",
        icon: Zap
      }
    ],
    process: [
      {
        step: "01",
        title: "UX Wireframe & Brand Match",
        description: "We plan sitemap architecture, responsive UI screens, and clear user conversion paths."
      },
      {
        step: "02",
        title: "Web, Shopify & Woo Build",
        description: "We develop custom Business Websites or configured Shopify/WooCommerce stores with checkout flows."
      },
      {
        step: "03",
        title: "QA & Ongoing Maintenance",
        description: "Cross-device speed checks, analytics setup, and dependable Website Maintenance."
      }
    ],
    features: [
      "Website Design",
      "Website Development",
      "Business Websites",
      "Landing Page Development",
      "E-commerce Website Development",
      "Shopify Store Setup",
      "WooCommerce Setup",
      "Website Maintenance"
    ]
  },
  "seo-search-marketing": {
    id: "seo-search-marketing",
    title: "SEO & Search Marketing",
    subtitle: "Compounding organic rankings across Local SEO, Technical SEO, On-Page, Off-Page, and Search Engine Marketing.",
    heroImage: "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=1400&h=700&fit=crop&auto=format",
    overview: "Dominate high-intent search queries and drive sustainable non-paid growth. Our SEO & Search Marketing division unites deep Keyword Research, Technical SEO fixes, On-Page & Content SEO optimization, Off-Page authority building, and Local SEO with Search Engine Marketing.",
    benefits: [
      {
        title: "Full-Stack SEO Architecture",
        description: "Aligned Technical SEO, On-Page SEO, Content SEO, and authoritative Off-Page link growth.",
        icon: Search
      },
      {
        title: "High-Intent Keyword Strategy",
        description: "Detailed Keyword Research targeting commercial terms that convert visitors into leads.",
        icon: Target
      },
      {
        title: "Local & Search Synergy",
        description: "Combine organic Local SEO with Search Engine Marketing for complete SERP coverage.",
        icon: TrendingUp
      }
    ],
    process: [
      {
        step: "01",
        title: "Technical & Keyword Audit",
        description: "Full crawlability diagnostics, site speed checks, and commercial Keyword Research."
      },
      {
        step: "02",
        title: "On-Page & Content Rollout",
        description: "Restructure metadata, schema markup, internal linking, and targeted Content SEO pages."
      },
      {
        step: "03",
        title: "Local Authority & SEM Sync",
        description: "Build high-trust backlinks, local citations, and aligned Search Engine Marketing campaigns."
      }
    ],
    features: [
      "Search Engine Optimization (SEO)",
      "Local SEO",
      "Technical SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Keyword Research",
      "Content SEO",
      "Search Engine Marketing"
    ]
  },
  "google-business-profile": {
    id: "google-business-profile",
    title: "Google Business Profile Management",
    subtitle: "Capture local Google Maps traffic with optimized profiles, Google Posts, review management, and accuracy.",
    heroImage: "https://images.unsplash.com/photo-1521791136368-1a8519007b51?w=1400&h=700&fit=crop&auto=format",
    overview: "When nearby buyers search for your services on Google Maps or Local Search, your Google Business Profile decides who earns the call. FUERA handles end-to-end Google Business Profile Setup, Profile Optimization, regular Google Posts, and active Review Management.",
    benefits: [
      {
        title: "Local Map Pack Visibility",
        description: "Targeted Local Visibility Optimization to lift calls, direction requests, and website visits.",
        icon: MapPin
      },
      {
        title: "Fresh Profile & Posts",
        description: "Consistent Business Information Management and weekly Google Posts showcasing offers.",
        icon: Globe2
      },
      {
        title: "Structured Review Growth",
        description: "Proactive Review Management that builds buyer trust across Google Maps listings.",
        icon: Award
      }
    ],
    process: [
      {
        step: "01",
        title: "Verification & Setup",
        description: "Complete Google Business Profile Setup or ownership recovery and category tuning."
      },
      {
        step: "02",
        title: "Profile & Keyword Tuning",
        description: "Optimize service menus, photos, attributes, and Business Information Management."
      },
      {
        step: "03",
        title: "Posts & Review Loops",
        description: "Ongoing Google Posts scheduling and responsive Review Management for sustained ranking."
      }
    ],
    features: [
      "Google Business Profile Setup",
      "Profile Optimization",
      "Business Information Management",
      "Google Posts",
      "Review Management",
      "Local Visibility Optimization"
    ]
  },
  "social-media-management": {
    id: "social-media-management",
    title: "Social Media Management",
    subtitle: "Dedicated growth across Instagram, Facebook, Pinterest, LinkedIn, and YouTube guided by strategy.",
    heroImage: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1400&h=700&fit=crop&auto=format",
    overview: "Build a consistent, authoritative presence wherever your audience spends time. FUERA manages Instagram, Facebook, Pinterest, LinkedIn, and YouTube channels under a unified Social Media Strategy focused on sustained account growth and audience trust.",
    benefits: [
      {
        title: "5-Platform Channel Coverage",
        description: "Unified Instagram, Facebook, Pinterest, LinkedIn, and YouTube Management under one team.",
        icon: Share2
      },
      {
        title: "Cohesive Social Strategy",
        description: "Tailored Social Media Strategy mapped to platform algorithms and buyer intent.",
        icon: Layers
      },
      {
        title: "Consistent Growth Execution",
        description: "Structured Account Growth Management with publishing calendars and active community care.",
        icon: TrendingUp
      }
    ],
    process: [
      {
        step: "01",
        title: "Channel & Audience Audit",
        description: "Review brand positioning and competitor benchmarks across active social platforms."
      },
      {
        step: "02",
        title: "Cross-Platform Playbook",
        description: "Design monthly content pillars tailored separately for Instagram, LinkedIn, YouTube, Pinterest & Facebook."
      },
      {
        step: "03",
        title: "Publishing & Growth Tracking",
        description: "Schedule posts cleanly, engage communities, and iterate around reach and follower metrics."
      }
    ],
    features: [
      "Instagram Management",
      "Facebook Management",
      "Pinterest Management",
      "LinkedIn Management",
      "YouTube Management",
      "Social Media Strategy",
      "Account Growth Management"
    ]
  },
  "content-creation-video-production": {
    id: "content-creation-video-production",
    title: "Content Creation & Video Production",
    subtitle: "Instagram Reels, corporate & product videos, studio photography, graphic design, stories, and crisp editing.",
    heroImage: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1400&h=700&fit=crop&auto=format",
    overview: "Visual storytelling powers modern acquisition. Our in-house production team creates high-retention Instagram Reels, Promotional, Corporate & Product Videos, crisp Social Media Posts & Stories, custom Graphic Designing, and professional Product & Corporate Photography.",
    benefits: [
      {
        title: "Video & Reels Production",
        description: "End-to-end Instagram Reels, Promotional Videos, Corporate Videos, Product Videos & Video Editing.",
        icon: Video
      },
      {
        title: "Commercial Photography",
        description: "Studio-grade Product Photography and Corporate Photography built for websites and ads.",
        icon: Eye
      },
      {
        title: "Daily Creative Output",
        description: "High-converting Social Media Posts, Stories Creation, and custom Graphic Designing.",
        icon: Palette
      }
    ],
    process: [
      {
        step: "01",
        title: "Concepts, Scripts & Boards",
        description: "Write viral hooks, shot lists, and design briefs tailored to your campaign calendar."
      },
      {
        step: "02",
        title: "Shoot, Design & Editing",
        description: "Execute studio photography, video capture, motion graphics, and tight Video Editing."
      },
      {
        step: "03",
        title: "Multi-Format Delivery",
        description: "Export aspect-matched assets for Reels, Stories, feed carousels, websites, and ads."
      }
    ],
    features: [
      "Instagram Reels",
      "Promotional Videos",
      "Corporate Videos",
      "Product Videos",
      "Content Creation",
      "Social Media Posts",
      "Stories Creation",
      "Graphic Designing",
      "Product Photography",
      "Corporate Photography",
      "Video Editing"
    ]
  },
  "performance-marketing-paid-ads": {
    id: "performance-marketing-paid-ads",
    title: "Performance Marketing & Paid Advertising",
    subtitle: "Precision Meta, Google, YouTube, Instagram & Facebook campaigns built for conversions and measurable ROI.",
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&h=700&fit=crop&auto=format",
    overview: "Turn ad budgets into predictable lead and revenue pipelines. FUERA manages full-funnel Meta Ads, Google Ads, YouTube Ads, Instagram Ads, and Facebook Ads paired with Lead Generation Campaigns, Conversion Campaigns, Retargeting Campaigns, and granular Advertising Analytics.",
    benefits: [
      {
        title: "Omnichannel Paid Reach",
        description: "Unified execution across Meta, Google, YouTube, Instagram, and Facebook ad networks.",
        icon: Megaphone
      },
      {
        title: "Conversion & Retargeting",
        description: "Full-funnel Lead Generation Campaigns, Conversion Campaigns, and warm Retargeting Campaigns.",
        icon: Target
      },
      {
        title: "Transparent Ad Analytics",
        description: "Clear Advertising Analytics tracking CPA, CPL, ROAS, and creative performance.",
        icon: BarChart3
      }
    ],
    process: [
      {
        step: "01",
        title: "Audience & Pixel Architecture",
        description: "Configure clean conversion tracking, custom cohorts, and funnel budget allocation."
      },
      {
        step: "02",
        title: "Multi-Variant Ad Rollout",
        description: "Launch split-tested video and static ad variations across top-performing placements."
      },
      {
        step: "03",
        title: "Retargeting & Budget Scale",
        description: "Cut underperforming ad sets, deploy Retargeting Campaigns, and scale winners."
      }
    ],
    features: [
      "Meta Ads",
      "Google Ads",
      "YouTube Ads",
      "Instagram Ads",
      "Facebook Ads",
      "Lead Generation Campaigns",
      "Conversion Campaigns",
      "Retargeting Campaigns",
      "Advertising Analytics"
    ]
  },
  "influencer-creator-marketing": {
    id: "influencer-creator-marketing",
    title: "Influencer & Creator Marketing",
    subtitle: "Authentic creator partnerships, micro-influencer waves, brand ambassadors, and full campaign execution.",
    heroImage: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1400&h=700&fit=crop&auto=format",
    overview: "Borrow trusted voices in your niche to accelerate discovery and social proof. FUERA manages Influencer Marketing, targeted Micro-Influencer Campaigns, structured Brand Collaborations, Brand Ambassador programs, and complete Creator Campaign Management.",
    benefits: [
      {
        title: "Vetted Creator Selection",
        description: "Match with high-engagement creators for Micro-Influencer Campaigns and Brand Collaborations.",
        icon: Users
      },
      {
        title: "End-to-End Coordination",
        description: "Full Creator Campaign Management covering outreach, briefs, approvals, and timelines.",
        icon: Workflow
      },
      {
        title: "Ambassador Longevity",
        description: "Convert top-performing creators into recurring Brand Ambassador Campaigns.",
        icon: Sparkles
      }
    ],
    process: [
      {
        step: "01",
        title: "Creator Shortlisting",
        description: "Vet creators by audience demographics, engagement authenticity, and regional fit."
      },
      {
        step: "02",
        title: "Briefing & Collaborations",
        description: "Manage contracts, creative talking points, deliverables, and publishing schedules."
      },
      {
        step: "03",
        title: "Impact & Content Repurposing",
        description: "Measure reach, promo conversions, and repurpose creator clips into paid social ads."
      }
    ],
    features: [
      "Influencer Marketing",
      "Micro-Influencer Campaigns",
      "Brand Collaborations",
      "Brand Ambassador Campaigns",
      "Influencer Promotions",
      "Creator Campaign Management"
    ]
  },
  "branding-corporate-identity": {
    id: "branding-corporate-identity",
    title: "Branding & Corporate Identity",
    subtitle: "Logos, brand guidelines, company profiles, brochures, catalogues, packaging, and corporate stationery.",
    heroImage: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=1400&h=700&fit=crop&auto=format",
    overview: "Stand apart with a visual identity built to command premium perception across digital and physical collateral. FUERA executes Logo Designing, Brand Identity Development, complete Brand Guidelines, Company Profile Design, Brochures, Catalogues, Packaging Design, and Corporate Stationery.",
    benefits: [
      {
        title: "Cohesive Identity Systems",
        description: "Unified Logo Designing, Brand Identity Development, and documented Brand Guidelines.",
        icon: Palette
      },
      {
        title: "Sales & Executive Print",
        description: "Polished Company Profile Design, Brochure Designing, and Catalogue Designing.",
        icon: Layers
      },
      {
        title: "Packaging & Stationery",
        description: "Shelf-ready Packaging Design and bespoke Corporate Stationery.",
        icon: Sparkles
      }
    ],
    process: [
      {
        step: "01",
        title: "Brand Discovery & Positioning",
        description: "Define brand tone, visual references, typography directions, and audience perceptions."
      },
      {
        step: "02",
        title: "Identity & Collateral Design",
        description: "Craft logo marks, guidelines, profiles, brochures, catalogues, and packaging mockups."
      },
      {
        step: "03",
        title: "Print & Vector Handover",
        description: "Deliver production-ready CMYK print files and crisp SVG/PNG digital kits."
      }
    ],
    features: [
      "Logo Designing",
      "Brand Identity Development",
      "Brand Guidelines",
      "Company Profile Design",
      "Brochure Designing",
      "Catalogue Designing",
      "Packaging Design",
      "Corporate Stationery"
    ]
  },
  "whatsapp-email-marketing": {
    id: "whatsapp-email-marketing",
    title: "WhatsApp & Email Marketing",
    subtitle: "Automated WhatsApp campaigns, customer retention messaging, newsletters, and lifecycle email sequences.",
    heroImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1400&h=700&fit=crop&auto=format",
    overview: "Maximize lifetime customer value without re-paying for every impression. FUERA builds WhatsApp Business Marketing, WhatsApp Campaign Management, Automated Messaging flows, Email Marketing, Newsletter Management, and Customer Retention Campaigns.",
    benefits: [
      {
        title: "Direct WhatsApp Engagement",
        description: "Compliant WhatsApp Business Marketing, broadcasts, and Automated Messaging sequences.",
        icon: MessageSquare
      },
      {
        title: "Lifecycle Email Flows",
        description: "Structured Email Marketing, Newsletter Management, and Email Campaign Automation.",
        icon: Mail
      },
      {
        title: "Repeat Purchase Lift",
        description: "Segmented Customer Retention Campaigns driving predictable re-orders and bookings.",
        icon: TrendingUp
      }
    ],
    process: [
      {
        step: "01",
        title: "Audience & Segment Mapping",
        description: "Organize buyer lists cleanly by lifecycle stage, purchase history, and interest."
      },
      {
        step: "02",
        title: "Templates & Flow Automation",
        description: "Design WhatsApp templates and responsive email drips with Automated Messaging triggers."
      },
      {
        step: "03",
        title: "Broadcasts & Retention Metrics",
        description: "Track open rates, click-throughs, replies, and repeat revenue attribution."
      }
    ],
    features: [
      "WhatsApp Business Marketing",
      "WhatsApp Campaign Management",
      "Automated Messaging",
      "Customer Retention Campaigns",
      "Email Marketing",
      "Newsletter Management",
      "Email Campaign Automation"
    ]
  },
  "ecommerce-marketing": {
    id: "ecommerce-marketing",
    title: "E-commerce Marketing",
    subtitle: "Product listing optimization, Product SEO, Shopping Ads, full-funnel store campaigns, and CRO.",
    heroImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&h=700&fit=crop&auto=format",
    overview: "Scale D2C and online retail revenue efficiently. Our E-commerce Marketing engine combines Product Listing Management, Product SEO, high-intent Shopping Ads, E-commerce Campaign Management, and Conversion Optimization across your store.",
    benefits: [
      {
        title: "High-Converting Listings & SEO",
        description: "Optimized titles, attributes, and Product SEO that lift organic product discovery.",
        icon: ShoppingBag
      },
      {
        title: "Revenue-Driven Shopping Ads",
        description: "Feed-synced Shopping Ads and E-commerce Campaign Management targeting ready buyers.",
        icon: Megaphone
      },
      {
        title: "Cart & Checkout CRO",
        description: "Ongoing Conversion Optimization reducing cart abandonment and lifting average order value.",
        icon: Zap
      }
    ],
    process: [
      {
        step: "01",
        title: "Catalog & Store Funnel Audit",
        description: "Fix product feeds, checkout friction points, and category search structure."
      },
      {
        step: "02",
        title: "Shopping Ads & Product SEO",
        description: "Deploy clean merchant center feeds, Shopping Ads, and product-level SEO."
      },
      {
        step: "03",
        title: "CRO Testing & Scaling",
        description: "Iterate product pages, offers, and retargeting bundles for higher store ROAS."
      }
    ],
    features: [
      "Product Listing Management",
      "Online Store Marketing",
      "Product SEO",
      "Shopping Ads",
      "E-commerce Campaign Management",
      "Conversion Optimization"
    ]
  },
  "field-offline-marketing": {
    id: "field-offline-marketing",
    title: "Field & Offline Marketing",
    subtitle: "High-visibility on-ground field marketing, pamphlet distribution, stall promotions, and market research.",
    heroImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1400&h=700&fit=crop&auto=format",
    overview: "Connect directly with neighborhood and regional customers where digital ads alone aren't enough. FUERA executes organized Field Marketing, targeted Pamphlet Distribution, Stall Installation & Promotion, Door-to-Door Promotions, Ground-Level Brand Promotions, Customer Feedback Collection, and field Market Research.",
    benefits: [
      {
        title: "Hyper-Local Ground Reach",
        description: "Trained execution across Field Marketing, Pamphlet Distribution, and Door-to-Door Promotions.",
        icon: Compass
      },
      {
        title: "Turnkey Stall Activations",
        description: "Complete Stall Installation & Promotion in residential hubs, campuses, and retail zones.",
        icon: MapPin
      },
      {
        title: "On-Ground Market Insights",
        description: "Structured Customer Feedback Collection and real-time Market Research from local buyers.",
        icon: CheckCircle
      }
    ],
    process: [
      {
        step: "01",
        title: "Zone & Footfall Planning",
        description: "Select high-density Bangalore or regional zones aligned to your customer demographic."
      },
      {
        step: "02",
        title: "On-Ground Activation Rollout",
        description: "Deploy branded promoters, stalls, flyers, QR lead capture, and field sampling."
      },
      {
        step: "03",
        title: "Lead Log & Feedback Report",
        description: "Compile captured leads, survey insights, and ground response summaries cleanly."
      }
    ],
    features: [
      "Field Marketing",
      "Pamphlet Distribution",
      "Stall Installation & Promotion",
      "Customer Feedback Collection",
      "Door-to-Door Promotions",
      "Ground-Level Brand Promotions",
      "Market Research"
    ]
  },
  "event-exhibition-marketing": {
    id: "event-exhibition-marketing",
    title: "Event & Exhibition Marketing",
    subtitle: "Corporate event promotions, exhibition stall branding, product launches, and structured event lead capture.",
    heroImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&h=700&fit=crop&auto=format",
    overview: "Make every trade show, corporate gathering, and launch event generate qualified pipeline. FUERA manages Corporate Event Promotions, Exhibition Marketing, custom Stall Branding, Product Launch Promotions, Promotional Campaigns, and digital Event Lead Collection.",
    benefits: [
      {
        title: "Standout Expo & Stall Presence",
        description: "Command footfall at expos via sharp Stall Branding and Exhibition Marketing.",
        icon: Calendar
      },
      {
        title: "Product Launch Momentum",
        description: "Coordinated Product Launch Promotions & Corporate Event Promotions across pre- and live phases.",
        icon: Sparkles
      },
      {
        title: "Quantifiable Event Pipeline",
        description: "Capture every booth visitor smoothly through structured Event Lead Collection.",
        icon: Target
      }
    ],
    process: [
      {
        step: "01",
        title: "Pre-Event Buzz & Booth Design",
        description: "Design Stall Branding, invitation ads, and QR/digital Event Lead Collection systems."
      },
      {
        step: "02",
        title: "Live Exhibition Execution",
        description: "Run on-site Promotional Campaigns, live demos, social Reels coverage, and badge scans."
      },
      {
        step: "03",
        title: "Post-Event Follow-Up Sync",
        description: "Sync captured contacts directly into CRM/WhatsApp nurture flows within 24 hours."
      }
    ],
    features: [
      "Corporate Event Promotions",
      "Exhibition Marketing",
      "Stall Branding",
      "Product Launch Promotions",
      "Event Lead Collection",
      "Promotional Campaigns"
    ]
  },
  "lead-generation-business-development": {
    id: "lead-generation-business-development",
    title: "Lead Generation & Business Development",
    subtitle: "Scalable B2B & B2C acquisition funnels, targeted outreach, lead nurturing, and pipeline growth.",
    heroImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1400&h=700&fit=crop&auto=format",
    overview: "Fill your sales team's calendar with qualified buyers consistently. FUERA designs end-to-end B2B Lead Generation, B2C Lead Generation, Sales Funnel Development, multi-touch Lead Nurturing, and coordinated Business Development Campaigns.",
    benefits: [
      {
        title: "B2B & B2C Acquisition",
        description: "Dual-track outreach tailored separately for enterprise decision-makers and B2C consumers.",
        icon: Target
      },
      {
        title: "Conversion Sales Funnels",
        description: "Full Sales Funnel Development turning cold traffic into booked calls and product trials.",
        icon: Workflow
      },
      {
        title: "Consistent Lead Nurturing",
        description: "Automated Lead Nurturing and Business Development Campaigns maximizing close rates.",
        icon: TrendingUp
      }
    ],
    process: [
      {
        step: "01",
        title: "ICP & Funnel Blueprint",
        description: "Define ideal customer profiles, offer positioning, and qualifying criteria."
      },
      {
        step: "02",
        title: "Acquisition Engine Launch",
        description: "Activate Customer Acquisition Campaigns across search, social, LinkedIn, and landing pages."
      },
      {
        step: "03",
        title: "Nurture & Sales Handoff",
        description: "Qualify, nurture, and route hot enquiries directly to your sales pipeline."
      }
    ],
    features: [
      "B2B Lead Generation",
      "B2C Lead Generation",
      "Customer Acquisition Campaigns",
      "Sales Funnel Development",
      "Lead Nurturing",
      "Business Development Campaigns"
    ]
  },
  "online-reputation-management": {
    id: "online-reputation-management",
    title: "Online Reputation Management",
    subtitle: "Protect brand trust with continuous review monitoring, Google review responses, and sentiment reporting.",
    heroImage: "https://images.unsplash.com/photo-1521791136368-1a8519007b51?w=1400&h=700&fit=crop&auto=format",
    overview: "Your online rating directly controls buyer trust and local conversion rates. FUERA delivers proactive Online Reputation Management combining Online Review Monitoring, Customer Feedback Management, Google Review Response Management, Brand Reputation Monitoring, and Customer Sentiment Reporting.",
    benefits: [
      {
        title: "Continuous Review Monitoring",
        description: "Real-time Online Review Monitoring and Brand Reputation Monitoring across key platforms.",
        icon: ShieldCheck
      },
      {
        title: "Professional Google Responses",
        description: "Timely, brand-aligned Google Review Response Management that turns readers into customers.",
        icon: MessageSquare
      },
      {
        title: "Actionable Sentiment Insights",
        description: "Monthly Customer Sentiment Reporting and Customer Feedback Management to improve service.",
        icon: Award
      }
    ],
    process: [
      {
        step: "01",
        title: "Reputation Baseline Audit",
        description: "Review current ratings, sentiment themes, and review velocity across Google & directories."
      },
      {
        step: "02",
        title: "Feedback & Response Flows",
        description: "Implement structured Customer Feedback Management and timely Google Review Responses."
      },
      {
        step: "03",
        title: "Monthly Sentiment Reports",
        description: "Track rating lift, keyword themes, and brand health with clear monthly summaries."
      }
    ],
    features: [
      "Online Review Monitoring",
      "Customer Feedback Management",
      "Google Review Response Management",
      "Brand Reputation Monitoring",
      "Customer Sentiment Reporting"
    ]
  }
};
