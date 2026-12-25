import type { ReactNode } from "react";
import {
  Bot,
  BarChart3,
  ShieldCheck,
  Cloud,
  Cpu,
  Code2,
  Database,
  Share2,
  GraduationCap,
  Globe,
  Search,
  MapPin,
  Video,
  Megaphone,
  Users,
  Palette,
  Mail,
  ShoppingBag,
  Compass,
  Calendar,
  Target,
  Award,
  Layers,
} from "lucide-react";

export type CardTheme = "white" | "dark" | "sky" | "subtle" | "lime";

export interface HeroWorkBox {
  id: string;
  dept: "01 TECH" | "02 MKTG" | "FUERA";
  title: string;
  subtitle: string;
  theme: CardTheme;
  visual: "bars" | "pills" | "stat" | "centerIcon" | "rows" | "bubbles" | "statement" | "stars";
  tags?: string[];
  statVal?: string;
  iconKey: string;
}

export const HERO_WORK_BOXES: HeroWorkBox[] = [
  // ── 01 TECH SOLUTIONS (Divisions 01–09) ──
  {
    id: "ai-automation",
    dept: "01 TECH",
    title: "AI & Chatbots",
    subtitle: "WhatsApp & Web AI",
    theme: "sky",
    visual: "centerIcon",
    iconKey: "bot",
  },
  {
    id: "erp-crm",
    dept: "01 TECH",
    title: "ERP & CRM",
    subtitle: "Custom Systems",
    theme: "white",
    visual: "rows",
    tags: ["CRM Leads", "Inventory"],
    iconKey: "database",
  },
  {
    id: "software-apps",
    dept: "01 TECH",
    title: "Software & Apps",
    subtitle: "Web & Android",
    theme: "dark",
    visual: "statement",
    tags: ["Custom", "Web & Android", "Apps"],
    iconKey: "code",
  },
  {
    id: "cloud-it",
    dept: "01 TECH",
    title: "Cloud & Hosting",
    subtitle: "Migration & Infra",
    theme: "subtle",
    visual: "pills",
    tags: ["Deploy", "Backup", "99.9%"],
    iconKey: "cloud",
  },
  {
    id: "cybersecurity",
    dept: "01 TECH",
    title: "Cybersecurity",
    subtitle: "Audits & AMC",
    theme: "white",
    visual: "bubbles",
    tags: ["Security Audit", "Email Shield"],
    iconKey: "shield",
  },
  {
    id: "bi-analytics",
    dept: "01 TECH",
    title: "Power BI",
    subtitle: "Sales & BI Data",
    theme: "white",
    visual: "bars",
    iconKey: "chart",
  },
  {
    id: "industrial-iot",
    dept: "01 TECH",
    title: "Industrial IoT",
    subtitle: "Smart Sensors",
    theme: "dark",
    visual: "stat",
    statVal: "IoT",
    iconKey: "cpu",
  },
  {
    id: "pinterest-platform",
    dept: "01 TECH",
    title: "Platform API",
    subtitle: "Pinterest & Sync",
    theme: "lime",
    visual: "centerIcon",
    iconKey: "share",
  },
  {
    id: "tech-training",
    dept: "01 TECH",
    title: "Tech Training",
    subtitle: "Internships & AI",
    theme: "subtle",
    visual: "pills",
    tags: ["Software", "AI Dev", "Web"],
    iconKey: "grad",
  },

  // ── 02 DIGITAL MARKETING (Divisions 01–14) ──
  {
    id: "web-ecommerce",
    dept: "02 MKTG",
    title: "Web & Shopify",
    subtitle: "Stores & Landings",
    theme: "white",
    visual: "stat",
    statVal: "₹17,999+",
    iconKey: "globe",
  },
  {
    id: "seo-search",
    dept: "02 MKTG",
    title: "Google SEO",
    subtitle: "Local & Technical",
    theme: "dark",
    visual: "bars",
    iconKey: "search",
  },
  {
    id: "gbp-maps",
    dept: "02 MKTG",
    title: "Google Maps",
    subtitle: "Business Profile",
    theme: "sky",
    visual: "centerIcon",
    iconKey: "pin",
  },
  {
    id: "social-media",
    dept: "02 MKTG",
    title: "Social Media",
    subtitle: "IG, YT & LinkedIn",
    theme: "subtle",
    visual: "pills",
    tags: ["Reels", "Posts", "Growth"],
    iconKey: "share",
  },
  {
    id: "video-reels",
    dept: "02 MKTG",
    title: "Reels & Video",
    subtitle: "Ad Shoots & Edits",
    theme: "dark",
    visual: "statement",
    tags: ["Reels", "Product", "Video Studio"],
    iconKey: "video",
  },
  {
    id: "paid-ads",
    dept: "02 MKTG",
    title: "Meta & Google Ads",
    subtitle: "Lead Campaigns",
    theme: "white",
    visual: "stat",
    statVal: "ROAS",
    iconKey: "megaphone",
  },
  {
    id: "influencers",
    dept: "02 MKTG",
    title: "Influencers",
    subtitle: "Creator Collabs",
    theme: "white",
    visual: "bubbles",
    tags: ["Creators", "Brand Promos"],
    iconKey: "users",
  },
  {
    id: "branding-id",
    dept: "02 MKTG",
    title: "Branding Design",
    subtitle: "Logo & Catalogues",
    theme: "lime",
    visual: "rows",
    tags: ["Logo Kit", "Packaging"],
    iconKey: "palette",
  },
  {
    id: "whatsapp-email",
    dept: "02 MKTG",
    title: "WhatsApp & Email",
    subtitle: "Automated Flows",
    theme: "sky",
    visual: "bubbles",
    tags: ["WhatsApp", "Newsletters"],
    iconKey: "mail",
  },
  {
    id: "ecommerce-mktg",
    dept: "02 MKTG",
    title: "E-Com Growth",
    subtitle: "Shopping Ads & CRO",
    theme: "white",
    visual: "rows",
    tags: ["Product SEO", "Shop Ads"],
    iconKey: "bag",
  },
  {
    id: "field-marketing",
    dept: "02 MKTG",
    title: "Field Marketing",
    subtitle: "Stalls & Ground Ops",
    theme: "dark",
    visual: "centerIcon",
    iconKey: "compass",
  },
  {
    id: "events-expos",
    dept: "02 MKTG",
    title: "Events & Expos",
    subtitle: "Launch Activations",
    theme: "subtle",
    visual: "pills",
    tags: ["Stalls", "Expos", "Leads"],
    iconKey: "calendar",
  },
  {
    id: "lead-generation",
    dept: "02 MKTG",
    title: "Lead Funnels",
    subtitle: "B2B & B2C Growth",
    theme: "white",
    visual: "stat",
    statVal: "3×",
    iconKey: "target",
  },
  {
    id: "online-reputation",
    dept: "02 MKTG",
    title: "Review ORM",
    subtitle: "Brand Sentiment",
    theme: "white",
    visual: "stars",
    iconKey: "award",
  },
  {
    id: "fuera-unified",
    dept: "FUERA",
    title: "Full Spectrum",
    subtitle: "Tech + Marketing",
    theme: "dark",
    visual: "statement",
    tags: ["23", "FUERA", "Services"],
    iconKey: "layers",
  },
];

function WorkIcon({ iconKey, size = 16 }: { iconKey: string; size?: number }): ReactNode {
  switch (iconKey) {
    case "bot": return <Bot size={size} />;
    case "database": return <Database size={size} />;
    case "code": return <Code2 size={size} />;
    case "cloud": return <Cloud size={size} />;
    case "shield": return <ShieldCheck size={size} />;
    case "chart": return <BarChart3 size={size} />;
    case "cpu": return <Cpu size={size} />;
    case "share": return <Share2 size={size} />;
    case "grad": return <GraduationCap size={size} />;
    case "globe": return <Globe size={size} />;
    case "search": return <Search size={size} />;
    case "pin": return <MapPin size={size} />;
    case "video": return <Video size={size} />;
    case "megaphone": return <Megaphone size={size} />;
    case "users": return <Users size={size} />;
    case "palette": return <Palette size={size} />;
    case "mail": return <Mail size={size} />;
    case "bag": return <ShoppingBag size={size} />;
    case "compass": return <Compass size={size} />;
    case "calendar": return <Calendar size={size} />;
    case "target": return <Target size={size} />;
    case "award": return <Award size={size} />;
    default: return <Layers size={size} />;
  }
}

export default function HeroWorkRingCard({
  card,
  extraClass = "",
  onClick,
}: {
  card: HeroWorkBox;
  extraClass?: string;
  onClick?: () => void;
}) {
  const themeStyle =
    card.theme === "sky"
      ? {
          background: "linear-gradient(145deg, #62c7f7 0%, #2b8be6 100%)",
          color: "#ffffff",
          borderColor: "rgba(255,255,255,0.45)",
        }
      : card.theme === "dark"
      ? {
          background: "linear-gradient(160deg, #1a1a1d 0%, #0d0d10 100%)",
          color: "#ffffff",
          borderColor: "rgba(255,255,255,0.16)",
        }
      : card.theme === "lime"
      ? {
          background: "#d6fd70",
          color: "#131313",
          borderColor: "rgba(19,19,19,0.14)",
        }
      : card.theme === "subtle"
      ? {
          background: "#f2f2f2",
          color: "#131313",
          borderColor: "rgba(255,255,255,0.9)",
        }
      : {
          background: "#ffffff",
          color: "#131313",
          borderColor: "rgba(19,19,19,0.08)",
        };

  return (
    <div className={`img3d ${extraClass}`.trim()}>
      <button
        type="button"
        onClick={onClick}
        style={themeStyle}
        className="image3d border p-2.5 flex flex-col justify-between text-left cursor-pointer shadow-[0_14px_30px_rgba(0,0,0,0.22)]"
        aria-label={`${card.title}: ${card.subtitle}`}
      >
        {card.visual === "centerIcon" ? (
          <div className="h-full w-full flex flex-col items-center justify-center text-center gap-1.5">
            <div
              className={`h-8 w-8 rounded-full flex items-center justify-center shadow-sm ${
                card.theme === "sky"
                  ? "bg-white text-[#2b8be6]"
                  : card.theme === "dark"
                  ? "bg-[#d6fd70] text-[#131313]"
                  : "bg-[#131313] text-[#d6fd70]"
              }`}
            >
              <WorkIcon iconKey={card.iconKey} size={16} />
            </div>
            <div className="text-[11px] font-semibold leading-tight tracking-tight">
              {card.title}
            </div>
            <div className="text-[8.5px] opacity-75 leading-tight">{card.subtitle}</div>
          </div>
        ) : card.visual === "bars" ? (
          <>
            <div className="flex items-start justify-between gap-1">
              <div>
                <div className="text-[11px] font-semibold leading-tight tracking-tight">
                  {card.title}
                </div>
                <div className="text-[8px] opacity-65">{card.subtitle}</div>
              </div>
              <span
                className={`h-4 w-4 rounded-md flex items-center justify-center ${
                  card.theme === "dark" ? "bg-[#d6fd70] text-[#131313]" : "bg-[#f2f2f2] text-[#131313]"
                }`}
              >
                <WorkIcon iconKey={card.iconKey} size={10} />
              </span>
            </div>
            <div className="grid grid-cols-5 items-end gap-1 h-11 pt-1">
              {[28, 45, 62, 80, 100].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`rounded-sm ${
                    i === 4
                      ? card.theme === "dark"
                        ? "bg-[#d6fd70]"
                        : "bg-[#38c6f6]"
                      : card.theme === "dark"
                      ? "bg-white/20"
                      : "bg-[#e7eef5]"
                  }`}
                />
              ))}
            </div>
          </>
        ) : card.visual === "rows" ? (
          <>
            <div className="flex items-center justify-between">
              <div className="text-[10.5px] font-semibold tracking-tight leading-none">
                {card.title}
              </div>
              <WorkIcon iconKey={card.iconKey} size={12} />
            </div>
            <div className="space-y-1 w-full">
              {(card.tags || []).map((t) => (
                <div
                  key={t}
                  className={`rounded-md px-2 py-1 text-[8.5px] font-medium flex items-center justify-between ${
                    card.theme === "lime" ? "bg-[#131313]/10 text-[#131313]" : "bg-[#f2f2f2] text-[#131313]"
                  }`}
                >
                  <span>{t}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1db82b]" />
                </div>
              ))}
              <div className="text-[8px] opacity-60 pt-0.5">{card.subtitle}</div>
            </div>
          </>
        ) : card.visual === "pills" ? (
          <>
            <div className="flex flex-wrap gap-1">
              {(card.tags || []).map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white border border-black/10 px-1.5 py-0.5 text-[7.5px] font-medium text-[#131313]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div>
              <div className="text-[8px] uppercase tracking-[0.08em] text-[#585858]">
                {card.dept}
              </div>
              <div className="text-[12px] font-bold tracking-tight leading-tight text-[#131313]">
                {card.title}
              </div>
            </div>
          </>
        ) : card.visual === "bubbles" ? (
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono uppercase tracking-[0.08em] opacity-75">
                {card.dept}
              </span>
              <WorkIcon iconKey={card.iconKey} size={12} />
            </div>
            <div className="space-y-1">
              {(card.tags || []).map((t, idx) => (
                <div
                  key={t}
                  className={`rounded-full px-2 py-1 text-[8px] font-medium flex items-center justify-between shadow-xs ${
                    card.theme === "sky"
                      ? "bg-white text-[#131313]"
                      : idx === 0
                      ? "bg-[#131313] text-[#d6fd70]"
                      : "bg-[#f2f2f2] text-[#131313]"
                  }`}
                >
                  <span>{t}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1db82b]" />
                </div>
              ))}
            </div>
            <div className="text-[9.5px] font-semibold leading-tight">{card.title}</div>
          </div>
        ) : card.visual === "statement" ? (
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono text-[#d6fd70]">{card.dept}</span>
              <WorkIcon iconKey={card.iconKey} size={12} />
            </div>
            <div className="text-[11px] font-medium leading-[1.25] tracking-tight">
              <span className="text-white">{(card.tags || [])[0]} </span>
              <span className="inline-block h-2 w-2 rounded-full bg-[#d6fd70] align-middle mx-0.5" />{" "}
              <span className="text-white/60">{(card.tags || [])[1]} </span>
              <span className="text-white">{(card.tags || [])[2]}</span>
            </div>
            <div className="text-[8.5px] text-white/65">{card.subtitle}</div>
          </div>
        ) : card.visual === "stars" ? (
          <>
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-[#131313] text-[#d6fd70] px-1.5 py-0.5 text-[7.5px] font-mono">
                {card.dept}
              </span>
              <WorkIcon iconKey={card.iconKey} size={12} />
            </div>
            <div>
              <div className="text-[#f59e0b] text-[10px] tracking-wider leading-none mb-1">
                ★★★★★
              </div>
              <div className="text-[11px] font-semibold leading-tight">{card.title}</div>
              <div className="text-[8px] opacity-65 mt-0.5">{card.subtitle}</div>
            </div>
          </>
        ) : (
          /* stat visual */
          <>
            <div className="rounded-lg bg-[#131313] text-white p-1.5 flex items-center justify-between">
              <span className="text-[8px] font-medium truncate">{card.title}</span>
              <WorkIcon iconKey={card.iconKey} size={11} />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-[15px] font-bold tracking-tight leading-none">
                  {card.statVal}
                </span>
                <span className="rounded bg-[#cdfad1] text-[#1db82b] px-1 py-0.5 text-[7px] font-semibold">
                  FUERA
                </span>
              </div>
              <div className="text-[8px] opacity-70 mt-0.5">{card.subtitle}</div>
            </div>
          </>
        )}
      </button>
    </div>
  );
}
