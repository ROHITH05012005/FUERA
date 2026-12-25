import type { ReactNode } from "react";
import {
  Bot,
  BarChart3,
  ShieldCheck,
  Cloud,
  Cpu,
  Smartphone,
  Database,
  Layers,
} from "lucide-react";

export type CardTheme = "white" | "dark" | "crimson" | "subtle" | "silver";

export interface HeroWorkBox {
  id: string;
  dept: "01 TECH" | "FUERA";
  title: string;
  subtitle: string;
  theme: CardTheme;
  visual: "bars" | "pills" | "stat" | "centerIcon" | "rows" | "bubbles" | "statement";
  tags?: string[];
  statVal?: string;
  iconKey: string;
}

export const HERO_WORK_BOXES: HeroWorkBox[] = [
  // ── Ring 1 (Slots 0–7): 7 Core User-Specified Tech Solutions Tracks ──
  {
    id: "r1-erp-crm",
    dept: "01 TECH",
    title: "ERP & CRM",
    subtitle: "Custom Systems",
    theme: "white",
    visual: "rows",
    tags: ["ERP Systems", "CRM Leads"],
    iconKey: "database",
  },
  {
    id: "r1-ai-automation",
    dept: "01 TECH",
    title: "AI & Automation",
    subtitle: "Bots & Workflows",
    theme: "crimson",
    visual: "centerIcon",
    iconKey: "bot",
  },
  {
    id: "r1-software-mobile",
    dept: "01 TECH",
    title: "Software Dev",
    subtitle: "Android & iOS App",
    theme: "dark",
    visual: "statement",
    tags: ["Software Dev", "Android &", "iOS Apps"],
    iconKey: "mobile",
  },
  {
    id: "r1-cloud-it",
    dept: "01 TECH",
    title: "Cloud & IT",
    subtitle: "IT Solutions",
    theme: "subtle",
    visual: "pills",
    tags: ["Cloud", "Hosting", "Migration"],
    iconKey: "cloud",
  },
  {
    id: "r1-cybersecurity",
    dept: "01 TECH",
    title: "Cybersecurity",
    subtitle: "& IT Support",
    theme: "white",
    visual: "bubbles",
    tags: ["Security Audit", "IT Support"],
    iconKey: "shield",
  },
  {
    id: "r1-bi-analytics",
    dept: "01 TECH",
    title: "BI & Analytics",
    subtitle: "Business Intelligence",
    theme: "dark",
    visual: "bars",
    iconKey: "chart",
  },
  {
    id: "r1-engineering",
    dept: "01 TECH",
    title: "Engineering",
    subtitle: "Industrial Solutions",
    theme: "silver",
    visual: "rows",
    tags: ["Industrial IoT", "Sensors"],
    iconKey: "cpu",
  },
  {
    id: "r1-apps-highlight",
    dept: "01 TECH",
    title: "Software Dev",
    subtitle: "Android & iOS App",
    theme: "white",
    visual: "stat",
    statVal: "iOS+App",
    iconKey: "mobile",
  },

  // ── Ring 2 (Slots 8–15): All 7 Tracks in Alternate Layouts & Colors ──
  {
    id: "r2-ai-automation",
    dept: "01 TECH",
    title: "AI & Automation",
    subtitle: "Intelligent Systems",
    theme: "dark",
    visual: "bubbles",
    tags: ["WhatsApp AI", "Auto Workflows"],
    iconKey: "bot",
  },
  {
    id: "r2-erp-crm",
    dept: "01 TECH",
    title: "ERP & CRM",
    subtitle: "Business Suite",
    theme: "subtle",
    visual: "pills",
    tags: ["ERP", "Billing", "Inventory"],
    iconKey: "database",
  },
  {
    id: "r2-cybersecurity",
    dept: "01 TECH",
    title: "Cybersecurity",
    subtitle: "& IT Support",
    theme: "crimson",
    visual: "centerIcon",
    iconKey: "shield",
  },
  {
    id: "r2-bi-analytics",
    dept: "01 TECH",
    title: "BI & Analytics",
    subtitle: "Power BI Dashboards",
    theme: "white",
    visual: "bars",
    iconKey: "chart",
  },
  {
    id: "r2-software-mobile",
    dept: "01 TECH",
    title: "Software Dev",
    subtitle: "Custom & Mobile",
    theme: "silver",
    visual: "rows",
    tags: ["Android App", "iOS App"],
    iconKey: "mobile",
  },
  {
    id: "r2-engineering",
    dept: "01 TECH",
    title: "Engineering",
    subtitle: "& Industrial Solutions",
    theme: "dark",
    visual: "centerIcon",
    iconKey: "cpu",
  },
  {
    id: "r2-cloud-it",
    dept: "01 TECH",
    title: "Cloud & IT",
    subtitle: "Cloud & IT Solutions",
    theme: "white",
    visual: "stat",
    statVal: "99.9%",
    iconKey: "cloud",
  },
  {
    id: "r2-bi-pills",
    dept: "01 TECH",
    title: "BI & Analytics",
    subtitle: "Business Intelligence",
    theme: "subtle",
    visual: "pills",
    tags: ["Power BI", "Sales", "Data"],
    iconKey: "chart",
  },

  // ── Ring 3 (Slots 16–23): All 7 Tracks Completed Balanced ──
  {
    id: "r3-cybersecurity",
    dept: "01 TECH",
    title: "Cybersecurity",
    subtitle: "& IT Support",
    theme: "dark",
    visual: "statement",
    tags: ["Cybersecurity", "Audits &", "IT Support"],
    iconKey: "shield",
  },
  {
    id: "r3-engineering",
    dept: "01 TECH",
    title: "Engineering",
    subtitle: "Industrial Solutions",
    theme: "white",
    visual: "bubbles",
    tags: ["IoT Automation", "Smart Energy"],
    iconKey: "cpu",
  },
  {
    id: "r3-software-mobile",
    dept: "01 TECH",
    title: "Android & iOS",
    subtitle: "Software Development",
    theme: "crimson",
    visual: "centerIcon",
    iconKey: "mobile",
  },
  {
    id: "r3-cloud-it",
    dept: "01 TECH",
    title: "Cloud & IT",
    subtitle: "IT Solutions",
    theme: "dark",
    visual: "rows",
    tags: ["Cloud Deploy", "Backup"],
    iconKey: "cloud",
  },
  {
    id: "r3-erp-crm",
    dept: "01 TECH",
    title: "ERP & CRM",
    subtitle: "Sales & Inventory",
    theme: "crimson",
    visual: "bubbles",
    tags: ["Custom ERP", "Lead CRM"],
    iconKey: "database",
  },
  {
    id: "r3-bi-analytics",
    dept: "01 TECH",
    title: "BI & Analytics",
    subtitle: "Business Intelligence",
    theme: "white",
    visual: "stat",
    statVal: "Power BI",
    iconKey: "chart",
  },
  {
    id: "r3-engineering-pills",
    dept: "01 TECH",
    title: "Engineering",
    subtitle: "Industrial Tech",
    theme: "subtle",
    visual: "pills",
    tags: ["IoT", "Sensors", "Industrial"],
    iconKey: "cpu",
  },
  {
    id: "r3-ai-statement",
    dept: "01 TECH",
    title: "AI & Automation",
    subtitle: "FUERA Tech Solutions",
    theme: "dark",
    visual: "statement",
    tags: ["AI Bots", "ERP &", "Cloud Ops"],
    iconKey: "bot",
  },
];

function WorkIcon({ iconKey, size = 16 }: { iconKey: string; size?: number }): ReactNode {
  switch (iconKey) {
    case "bot": return <Bot size={size} />;
    case "database": return <Database size={size} />;
    case "mobile": return <Smartphone size={size} />;
    case "cloud": return <Cloud size={size} />;
    case "shield": return <ShieldCheck size={size} />;
    case "chart": return <BarChart3 size={size} />;
    case "cpu": return <Cpu size={size} />;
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
    card.theme === "crimson"
      ? {
          background: "linear-gradient(145deg, #e6002a 0%, #a8001e 100%)",
          color: "#ffffff",
          borderColor: "rgba(255,255,255,0.28)",
        }
      : card.theme === "dark"
      ? {
          background: "linear-gradient(160deg, #1b1b20 0%, #0d0d10 100%)",
          color: "#ffffff",
          borderColor: "rgba(230,0,42,0.32)",
        }
      : card.theme === "silver"
      ? {
          background: "linear-gradient(145deg, #ffffff 0%, #e5e7eb 100%)",
          color: "#131313",
          borderColor: "rgba(19,19,19,0.12)",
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
                card.theme === "crimson"
                  ? "bg-white text-[#e6002a]"
                  : card.theme === "dark"
                  ? "bg-[#e6002a] text-white"
                  : "bg-[#131313] text-[#e6002a]"
              }`}
            >
              <WorkIcon iconKey={card.iconKey} size={16} />
            </div>
            <div className="text-[11px] font-semibold leading-tight tracking-tight">
              {card.title}
            </div>
            <div className="text-[8.5px] opacity-85 leading-tight">{card.subtitle}</div>
          </div>
        ) : card.visual === "bars" ? (
          <>
            <div className="flex items-start justify-between gap-1">
              <div>
                <div className="text-[11px] font-semibold leading-tight tracking-tight">
                  {card.title}
                </div>
                <div className="text-[8px] opacity-80">{card.subtitle}</div>
              </div>
              <span
                className={`h-4 w-4 rounded-md flex items-center justify-center shrink-0 ${
                  card.theme === "dark" ? "bg-[#e6002a] text-white" : "bg-[#f2f2f2] text-[#131313]"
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
                      ? "bg-[#e6002a]"
                      : card.theme === "dark"
                      ? "bg-white/20"
                      : "bg-[#ececec]"
                  }`}
                />
              ))}
            </div>
          </>
        ) : card.visual === "rows" ? (
          <>
            <div className="flex items-center justify-between gap-1">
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
                    card.theme === "silver"
                      ? "bg-white text-[#131313]"
                      : card.theme === "dark"
                      ? "bg-white/10 text-white"
                      : "bg-[#f2f2f2] text-[#131313]"
                  }`}
                >
                  <span>{t}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e6002a]" />
                </div>
              ))}
              <div className="text-[8px] opacity-80 pt-0.5">{card.subtitle}</div>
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
              <div className="text-[8px] uppercase tracking-[0.08em] text-[#525252]">
                {card.subtitle}
              </div>
              <div className="text-[12px] font-bold tracking-tight leading-tight text-[#131313]">
                {card.title}
              </div>
            </div>
          </>
        ) : card.visual === "bubbles" ? (
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono uppercase tracking-[0.08em] opacity-85">
                {card.dept}
              </span>
              <WorkIcon iconKey={card.iconKey} size={12} />
            </div>
            <div className="space-y-1">
              {(card.tags || []).map((t, idx) => (
                <div
                  key={t}
                  className={`rounded-full px-2 py-1 text-[8px] font-medium flex items-center justify-between shadow-xs ${
                    card.theme === "crimson"
                      ? "bg-white text-[#131313]"
                      : card.theme === "dark"
                      ? idx === 0
                        ? "bg-white/15 text-white"
                        : "bg-white/10 text-white"
                      : idx === 0
                      ? "bg-[#131313] text-white"
                      : "bg-[#f2f2f2] text-[#131313]"
                  }`}
                >
                  <span>{t}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e6002a]" />
                </div>
              ))}
            </div>
            <div className="text-[9.5px] font-semibold leading-tight">
              {card.title}
            </div>
          </div>
        ) : card.visual === "statement" ? (
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono text-[#ff3b5c]">{card.dept}</span>
              <WorkIcon iconKey={card.iconKey} size={12} />
            </div>
            <div className="text-[11px] font-medium leading-[1.25] tracking-tight">
              <span className="text-white">{(card.tags || [])[0]} </span>
              <span className="inline-block h-2 w-2 rounded-full bg-[#e6002a] align-middle mx-0.5" />{" "}
              <span className="text-white/80">{(card.tags || [])[1]} </span>
              <span className="text-white">{(card.tags || [])[2]}</span>
            </div>
            <div className="text-[8.5px] text-white/80">{card.subtitle}</div>
          </div>
        ) : (
          /* stat visual */
          <>
            <div className="rounded-lg bg-[#131313] text-white p-1.5 flex items-center justify-between">
              <span className="text-[8px] font-medium truncate">{card.title}</span>
              <WorkIcon iconKey={card.iconKey} size={11} />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-[13.5px] font-bold tracking-tight leading-none">
                  {card.statVal}
                </span>
                <span className="rounded bg-[#ffe6eb] text-[#c40024] px-1 py-0.5 text-[7px] font-semibold">
                  TECH
                </span>
              </div>
              <div className="text-[8px] opacity-80 mt-0.5">{card.subtitle}</div>
            </div>
          </>
        )}
      </button>
    </div>
  );
}
