import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import {
  ArrowRight,
  Check,
  Zap,
  Search,
  Palette,
  Phone,
  Mail,
  MapPin,
  Instagram,
  X,
  Menu,
  Star,
  Sun,
  Moon,
  RotateCcw,
} from "lucide-react";
import fueraBrandLogo from "@/imports/fuera-brand-logo.png";
import fueraTechLogo from "@/imports/fuera-tech-solutions-logo.png";
import OpeningSequence from "./components/OpeningSequence";
import EnquiryModal from "./components/ui/EnquiryModal";
import { FueraBentoShowcase } from "./components/bento/FueraBentoShowcase";
import "./components/bento/bento.css";
import {
  FUERA_CONTACT,
  TECH_SERVICES,
  MARKETING_SERVICES,
  TECH_SPECIALTY_LINKS,
  MARKETING_SPECIALTY_LINKS,
  ALL_CASE_STUDIES,
  LEADERSHIP,
  TESTIMONIALS,
} from "./data/fueraHomeData";
import { useSEO } from "./hooks/useSEO";

const SYNERGY_CARDS = [
  {
    icon: Zap,
    title: "Speed Lowers Ad Cost (PPC)",
    desc: "When FUERA Tech builds a sub-second web platform, Google and Meta assign higher Quality Scores to your ads — slashing your Cost Per Click (CPC) and boosting landing page conversion.",
  },
  {
    icon: Search,
    title: "Clean Code Accelerates SEO",
    desc: "Our developers write semantic HTML5 and JSON-LD schema right alongside our marketing SEO strategists, ensuring Google crawl bots index and rank your pages in record time.",
  },
  {
    icon: Palette,
    title: "Brand Cohesion Builds Trust",
    desc: "Every customer touchpoint — from social Reels and Google Search to the live website checkout — feels unified, premium, and trustworthy, maximizing client lifetime value.",
  },
];

export default function App() {
  useSEO({
    title: "FUERA | Tech Solutions & Digital Marketing — Bangalore",
    description:
      "FUERA operates across two specialized departments: FUERA Tech Solutions (9 technology divisions) and FUERA Digital Marketing (14 full-funnel growth, SEO, ads, video, branding, e-commerce, field & ORM divisions).",
    path: "/",
  });

  const navigate = useNavigate();

  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem("fuera_intro_shown"));
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("fuera_bento_theme");
    return saved === "light" ? "light" : "dark";
  });
  const [activeDept, setActiveDept] = useState<"all" | "tech" | "marketing">("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryScope, setEnquiryScope] = useState("Both Departments (Full Spectrum Integration)");

  const progRef = useRef<HTMLDivElement | null>(null);
  const [activeSec, setActiveSec] = useState(1);
  const [totalSecs, setTotalSecs] = useState(6);
  const [pillPop, setPillPop] = useState(false);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("fuera_bento_theme", next);
      return next;
    });
  };

  const openEnquiry = (scope?: string) => {
    setEnquiryScope(scope || "Both Departments (Full Spectrum Integration)");
    setEnquiryModalOpen(true);
  };

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleIntroComplete = () => {
    sessionStorage.setItem("fuera_intro_shown", "true");
    setShowIntro(false);
  };

  // Global Bento scroll progress bar + section indicator pill
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-bento-sec]"));
    setTotalSecs(sections.length || 6);
    let lastSec = 1;
    let ticking = false;

    const onScroll = () => {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(Math.max(doc.scrollTop / maxScroll, 0), 1);
      if (progRef.current) {
        progRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      const mid = window.innerHeight * 0.45;
      let cur = 1;
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top < mid) {
          cur = Number(sec.dataset.bentoSec || "1");
        }
      });
      if (cur !== lastSec) {
        lastSec = cur;
        setActiveSec(cur);
        setPillPop(true);
        setTimeout(() => setPillPop(false), 260);
      }
    };

    const schedule = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    };

    window.addEventListener("scroll", schedule, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", schedule);
  }, []);

  const serviceGridCard = (srv: (typeof TECH_SERVICES)[number] | (typeof MARKETING_SERVICES)[number]) => {
    const Icon = srv.icon;
    return (
      <div
        key={srv.id}
        className="bento-tile items-start text-left p-6 justify-between gap-4"
      >
        <div className="w-full space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[#e6002a]"
                style={{ background: "var(--soft)" }}
              >
                <Icon size={19} />
              </div>
              {"code" in srv && (
                <span className="text-[11px] font-mono font-bold text-[#e6002a]">
                  {srv.code}
                </span>
              )}
            </div>
            <span
              className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full"
              style={{ background: "var(--soft)", color: "var(--ink)" }}
            >
              {srv.metric}
            </span>
          </div>

          <h3 className="text-base font-bold leading-snug" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {srv.title}
          </h3>
          <p className="text-xs leading-relaxed" style={{ color: "var(--mute)" }}>
            {srv.desc}
          </p>
          <ul className="space-y-1.5 pt-1">
            {srv.features.map((feat) => (
              <li key={feat} className="text-[11px] flex items-start gap-1.5">
                <Check size={12} className="text-[#e6002a] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="w-full pt-3 border-t flex items-center justify-between gap-2"
          style={{ borderColor: "var(--border)" }}
        >
          <button
            type="button"
            onClick={() => openEnquiry(srv.scope)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e6002a] hover:opacity-80 cursor-pointer"
          >
            <span>Request Scope</span>
            <ArrowRight size={13} />
          </button>
          {"slug" in srv && srv.slug && (
            <button
              type="button"
              onClick={() => navigate(srv.slug!)}
              className="text-[10px] font-mono font-semibold hover:text-[#e6002a] cursor-pointer"
              style={{ color: "var(--mute)" }}
            >
              Details →
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className="fuera-bento-root relative selection:bg-[#E6002A] selection:text-white"
      data-bento-theme={theme}
    >
      {/* Top Apple-style Scroll Gradient Progress Bar */}
      <div ref={progRef} className="bento-prog" aria-hidden="true" />

      {/* Live Section Indicator Pill */}
      <div className={`bento-pill ${pillPop ? "pop" : ""}`} aria-hidden="true">
        {activeSec}/{totalSecs}
      </div>

      {/* Animated Brand Intro */}
      {showIntro && <OpeningSequence onComplete={handleIntroComplete} />}

      {/* ── STICKY FROSTED EDITORIAL NAVBAR ── */}
      <header
        className="sticky top-0 z-50 backdrop-blur-xl transition-colors"
        style={{
          backgroundColor: theme === "dark" ? "rgba(5, 5, 7, 0.84)" : "rgba(255, 255, 255, 0.84)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-7 h-18 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("top");
            }}
            className="flex items-center group cursor-pointer select-none"
          >
            <div
              className={
                theme === "light"
                  ? "bg-[#141418] px-3 py-1.5 rounded-2xl shadow-sm transition-transform group-hover:scale-[1.03]"
                  : "transition-transform group-hover:scale-[1.03]"
              }
            >
              <img
                src={fueraBrandLogo}
                alt="FUERA"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[13px] font-semibold opacity-80">
            <button onClick={() => scrollTo("bento-stage")} className="hover:text-[#e6002a] transition-colors cursor-pointer">
              Showcase
            </button>
            <button
              onClick={() => navigate("/tech-solutions")}
              className="hover:text-[#e6002a] transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>01 Tech Solutions</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#e6002a]" />
            </button>
            <button
              onClick={() => navigate("/digital-marketing")}
              className="hover:text-[#e6002a] transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>02 Digital Marketing</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#e6002a]" />
            </button>
            <button onClick={() => scrollTo("case-studies")} className="hover:text-[#e6002a] transition-colors cursor-pointer">
              Work
            </button>
            <button onClick={() => scrollTo("leadership")} className="hover:text-[#e6002a] transition-colors cursor-pointer">
              Leadership
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Dark / Light Mode Pill Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all"
              style={{
                background: "var(--tile)",
                border: "1px solid var(--border)",
                color: "var(--ink)",
              }}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun size={14} className="text-[#ff9f0a]" /> : <Moon size={14} className="text-[#e6002a]" />}
              <span className="hidden sm:inline">{theme === "dark" ? "Light" : "Dark"}</span>
            </button>

            <button
              onClick={() => openEnquiry("Both Departments (Full Spectrum Integration)")}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#e6002a] hover:bg-[#c90024] text-white text-xs font-bold uppercase tracking-wider shadow-[0_6px_18px_rgba(230,0,42,0.35)] transition-all hover:scale-[1.02] cursor-pointer"
            >
              <span>Start Project</span>
              <ArrowRight size={13} />
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer"
              style={{ background: "var(--tile)", border: "1px solid var(--border)" }}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden px-5 py-5 space-y-3"
              style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
            >
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/tech-solutions");
                }}
                className="w-full p-3.5 rounded-2xl flex items-center justify-between font-bold text-sm cursor-pointer"
                style={{ background: "var(--tile)", border: "1px solid var(--border)" }}
              >
                <span>01 FUERA Tech Solutions (3D Dragon)</span>
                <ArrowRight size={15} className="text-[#e6002a]" />
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/digital-marketing");
                }}
                className="w-full p-3.5 rounded-2xl flex items-center justify-between font-bold text-sm cursor-pointer"
                style={{ background: "var(--tile)", border: "1px solid var(--border)" }}
              >
                <span>02 FUERA Digital Marketing (Studio)</span>
                <ArrowRight size={15} className="text-[#e6002a]" />
              </button>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold opacity-80">
                <button onClick={() => scrollTo("departments-services")}>Services</button>
                <button onClick={() => scrollTo("case-studies")}>Case Studies</button>
                <button onClick={() => scrollTo("leadership")}>Leadership</button>
                <button onClick={() => scrollTo("contact-section")}>Contact</button>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEnquiry("Both Departments (Full Spectrum Integration)");
                }}
                className="w-full py-3 rounded-xl bg-[#e6002a] text-white font-bold text-xs uppercase tracking-wider"
              >
                Start a Project
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── COMPACT EDITORIAL HERO HEADER ABOVE BENTO MATRIX ── */}
      <section id="top" className="max-w-[1240px] mx-auto px-4 sm:px-7 pt-10 sm:pt-14 pb-4 text-center space-y-5">
        <div
          className={
            theme === "light"
              ? "inline-block bg-[#141418] px-5 py-3 rounded-3xl shadow-md"
              : "inline-block"
          }
        >
          <img
            src={fueraBrandLogo}
            alt="FUERA"
            className="h-12 sm:h-16 w-auto mx-auto object-contain drop-shadow-[0_10px_28px_rgba(230,0,42,0.3)]"
          />
        </div>

        <div className="space-y-3 max-w-3xl mx-auto">
          <p className="text-[11px] font-mono font-bold tracking-[0.26em] text-[#e6002a] uppercase">
            {FUERA_CONTACT.tagline} · DEPARTMENT 01 &amp; 02
          </p>
          <h1
            className="text-3xl sm:text-5xl md:text-[56px] font-black tracking-tight leading-[1.04]"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Build the <span className="text-[#e6002a]">Future</span> of Your Business.
          </h1>
          <p className="text-sm sm:text-base max-w-2xl mx-auto" style={{ color: "var(--mute)" }}>
            FUERA Tech Solutions (9 engineering divisions) &amp; FUERA Digital Marketing (14 full-funnel growth, SEO, video, paid ads, branding, e-commerce, event &amp; ORM divisions) — Bangalore HQ.
          </p>
        </div>
      </section>

      {/* ── SECTION 1 & 2: INTERACTIVE BENTO PRESENTATION GRID & PARALLAX HARDWARE SHOWCASE ── */}
      <FueraBentoShowcase
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateTech={() => navigate("/tech-solutions")}
        onNavigateMarketing={() => navigate("/digital-marketing")}
        onScrollToSection={scrollTo}
        onStartProject={openEnquiry}
      />

      {/* ── SECTION 3: TWO DEPARTMENTS, 8 CORE SERVICES & SYNERGY MATRIX ── */}
      <section id="departments-services" data-bento-sec="3" className="bento-sec">
        <div className="max-w-[1240px] mx-auto space-y-6">
          {/* Header + Filter Switch */}
          <div
            className="rounded-[30px] p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6"
            style={{ background: "var(--tile)", border: "1px solid var(--border)", boxShadow: "var(--sh)" }}
          >
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#e6002a] block">
                DUAL-DEPARTMENT CAPABILITIES
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Code &amp; Creative Engineered Together.
              </h2>
            </div>

            <div
              className="inline-flex p-1.5 rounded-full gap-1 self-start md:self-auto"
              style={{ background: "var(--soft)", border: "1px solid var(--border)" }}
            >
              {[
                { key: "all", label: "All (23)" },
                { key: "tech", label: "01 Tech (9)" },
                { key: "marketing", label: "02 Marketing (14)" },
              ].map((tab) => {
                const active = activeDept === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveDept(tab.key as "all" | "tech" | "marketing")}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      active ? "bg-[#e6002a] text-white shadow-sm" : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dedicated Interactive Banners for Both Departments */}
          <div className="grid md:grid-cols-2 gap-4">
            <div
              className="rounded-[28px] p-7 bg-gradient-to-br from-[#16070c] via-[#121216] to-[#08080b] text-white border border-[#e6002a]/35 flex flex-col justify-between gap-5 shadow-xl"
              data-r=""
            >
              <div className="space-y-3">
                <img src={fueraTechLogo} alt="FUERA Tech Solutions" className="h-9 sm:h-11 w-auto object-contain" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#e6002a] block">
                  DEPARTMENT 01 // 9 TECHNOLOGY DIVISIONS
                </span>
                <h3 className="text-xl sm:text-2xl font-black" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Interactive 3D Dragon Tech Showcase
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  AI &amp; WhatsApp automation, custom ERP/CRM, Android &amp; web software, cloud &amp; cybersecurity, Power BI analytics, industrial IoT, Pinterest systems, and technical training.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/tech-solutions")}
                className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#e6002a] hover:bg-[#c90024] text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-transform hover:scale-[1.03]"
              >
                <span>Open 01 Tech Experience</span>
                <ArrowRight size={14} />
              </button>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                {TECH_SPECIALTY_LINKS.map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => navigate(item.to)}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#e6002a] text-white/85 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label} →
                  </button>
                ))}
              </div>
            </div>

            <div
              className="rounded-[28px] p-7 bg-gradient-to-br from-[#1b1c14] via-[#141418] to-[#08080b] text-white border border-white/15 flex flex-col justify-between gap-5 shadow-xl"
              data-r=""
            >
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[10px] font-mono font-bold uppercase tracking-widest text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e6002a]" />
                  DEPARTMENT 02 // 14 DIGITAL MARKETING DIVISIONS
                </span>
                <h3 className="text-xl sm:text-2xl font-black pt-1" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Shutter Roll &amp; Creative Growth Studio
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  Website &amp; E-commerce builds, SEO &amp; Search, Google Business Profile, Social Media, Reels &amp; Video Production, Meta &amp; Google Ads, Influencers, Branding, WhatsApp &amp; Email, Field/Event Marketing, Lead Gen &amp; ORM.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/digital-marketing")}
                className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#08080b] hover:bg-[#e6002a] hover:text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-all hover:scale-[1.03]"
              >
                <span>Open 02 Studio Experience</span>
                <ArrowRight size={14} />
              </button>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                {MARKETING_SPECIALTY_LINKS.map((item) => (
                  <button
                    key={item.to}
                    type="button"
                    onClick={() => navigate(item.to)}
                    className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#e6002a] text-white/85 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label} →
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Department 01 — Tech Solutions Bento Grid (9 Divisions in 3x3 Symmetry) */}
          {(activeDept === "all" || activeDept === "tech") && (
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#e6002a]">
                  01 // FUERA TECH SOLUTIONS — 9 DIVISIONS
                </span>
                <span className="text-[11px] font-mono" style={{ color: "var(--mute)" }}>
                  AI · ERP · Software · Cloud · Security · BI · IoT
                </span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {TECH_SERVICES.map(serviceGridCard)}
              </div>
            </div>
          )}

          {/* Department 02 — Digital Marketing Bento Grid (14 Divisions) */}
          {(activeDept === "all" || activeDept === "marketing") && (
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#e6002a]">
                  02 // FUERA DIGITAL MARKETING — 14 DIVISIONS
                </span>
                <span className="text-[11px] font-mono" style={{ color: "var(--mute)" }}>
                  Web &amp; Store · SEO · GBP · Social · Video · Ads · Influencers · Branding · Field · ORM
                </span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {MARKETING_SERVICES.map(serviceGridCard)}
              </div>
            </div>
          )}

          {/* Synergy Matrix 3-Column Row */}
          <div id="synergy-matrix" className="grid md:grid-cols-3 gap-3.5 pt-2">
            {SYNERGY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} data-r="" className="bento-tile items-start text-left p-6 gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-[#e6002a]"
                    style={{ background: "var(--soft)" }}
                  >
                    <Icon size={18} />
                  </div>
                  <h3 className="text-base font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--mute)" }}>
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: VERIFIED CASE STUDIES & CLIENT TESTIMONIALS ── */}
      <section id="case-studies" data-bento-sec="4" className="bento-sec">
        <div className="max-w-[1240px] mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#e6002a] block mb-1">
                VERIFIED CLIENT RESULTS
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Proven Outcomes Across Industries.
              </h2>
            </div>
            <button
              onClick={() => navigate("/case-studies")}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e6002a] cursor-pointer"
            >
              <span>Full Archive</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-3.5">
            {ALL_CASE_STUDIES.map((cs) => (
              <div key={cs.client} data-r="" className="bento-tile items-start text-left p-6 justify-between gap-4">
                <div className="w-full space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">{cs.client}</span>
                    <span
                      className="text-[10px] font-mono px-2.5 py-0.5 rounded-full"
                      style={{ background: "var(--soft)", color: "var(--mute)" }}
                    >
                      {cs.dept}
                    </span>
                  </div>
                  <div className="text-2xl font-black text-[#e6002a]" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {cs.result}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--mute)" }}>
                    {cs.solution}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 w-full border-t" style={{ borderColor: "var(--border)" }}>
                  {cs.metrics.map((m) => (
                    <span
                      key={m}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                      style={{ background: "var(--soft)" }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Client Testimonials Bento Row */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} data-r="" className="bento-tile items-start text-left p-5 justify-between gap-3">
                <div className="space-y-3">
                  <div className="flex items-center gap-0.5 text-[#e6002a]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} fill="#e6002a" />
                    ))}
                  </div>
                  <p className="text-xs italic leading-relaxed" style={{ color: "var(--ink)" }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="w-full pt-3 border-t text-left" style={{ borderColor: "var(--border)" }}>
                  <div className="text-xs font-bold">{t.author}</div>
                  <div className="text-[11px]" style={{ color: "var(--mute)" }}>
                    {t.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: VERIFIED EXECUTIVE LEADERSHIP TEAM ── */}
      <section id="leadership" data-bento-sec="5" className="bento-sec">
        <div className="max-w-[1240px] mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-1">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#e6002a] block mb-1">
                EXECUTIVE LEADERSHIP
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight" style={{ fontFamily: "'Poppins', sans-serif" }}>
                Built in Bangalore by Proven Leaders.
              </h2>
            </div>
            <button
              onClick={() => navigate("/leadership")}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#e6002a] cursor-pointer"
            >
              <span>About FUERA</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LEADERSHIP.map((leader) => (
              <div key={leader.name} data-r="" className="bento-tile items-start text-left p-5 justify-between gap-4">
                <div className="w-full space-y-4">
                  <div
                    className="w-full aspect-square rounded-2xl overflow-hidden relative"
                    style={{ background: "var(--soft)" }}
                  >
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 text-white text-[10px] font-mono font-bold backdrop-blur-sm">
                      {leader.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold" style={{ fontFamily: "'Poppins', sans-serif" }}>
                      {leader.name}
                    </h3>
                    <p className="text-xs font-mono font-semibold text-[#e6002a] uppercase mb-1.5">{leader.role}</p>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--mute)" }}>
                      {leader.bio}
                    </p>
                  </div>
                </div>
                <div
                  className="w-full pt-3 border-t flex items-center justify-between text-[10px] font-mono"
                  style={{ borderColor: "var(--border)", color: "var(--mute)" }}
                >
                  <span>BANGALORE HQ</span>
                  <span>FUERA EXECUTIVE</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: MONUMENTAL CLOSING BENTO STAGE & FOOTER ── */}
      <section id="contact-section" data-bento-sec="6" className="bento-sec pb-10">
        <div className="bento-show" data-r="" style={{ minHeight: 380, justifyContent: "center" }}>
          <span className="text-[11px] font-mono font-bold tracking-[0.25em] text-[#e6002a] uppercase">
            INITIATE YOUR ENGAGEMENT
          </span>
          <h2>Let&rsquo;s build something together.</h2>
          <p className="bento-show-sub">
            Partner with FUERA Tech Solutions &amp; Digital Marketing. Receive a structured scope and execution plan within 24 hours.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => openEnquiry("Both Departments (Full Spectrum Integration)")}
              className="bento-cta-btn"
            >
              <span>Start a Project</span>
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => navigate("/tech-solutions")}
              className="px-6 py-3.5 rounded-full border border-[var(--border)] bg-[var(--tile)] hover:border-[#e6002a] text-sm font-bold transition-all cursor-pointer"
            >
              View 01 Tech 3D
            </button>
            <button
              type="button"
              onClick={() => navigate("/digital-marketing")}
              className="px-6 py-3.5 rounded-full border border-[var(--border)] bg-[var(--tile)] hover:border-[#e6002a] text-sm font-bold transition-all cursor-pointer"
            >
              View 02 Studio
            </button>
          </div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 mt-4 w-full max-w-5xl border-t text-xs font-mono"
            style={{ borderColor: "var(--border)", color: "var(--mute)" }}
          >
            <div className="flex items-center justify-center gap-1.5">
              <MapPin size={14} className="text-[#e6002a] shrink-0" />
              <span>{FUERA_CONTACT.hqShort}</span>
            </div>
            <a href="tel:+919449658382" className="flex items-center justify-center gap-1.5 hover:text-[#e6002a]">
              <Phone size={14} className="text-[#e6002a] shrink-0" />
              <span>+91 94496 58382 / 78999 45862</span>
            </a>
            <a href={`mailto:${FUERA_CONTACT.primaryEmail}`} className="flex items-center justify-center gap-1.5 hover:text-[#e6002a]">
              <Mail size={14} className="text-[#e6002a] shrink-0" />
              <span>{FUERA_CONTACT.primaryEmail}</span>
            </a>
            <a
              href={FUERA_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 hover:text-[#e6002a]"
            >
              <Instagram size={14} className="text-[#e6002a] shrink-0" />
              <span>{FUERA_CONTACT.instagramHandle}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Clean Minimal Editorial Footer */}
      <footer className="max-w-[1240px] mx-auto px-4 sm:px-7 py-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ borderColor: "var(--border)", color: "var(--mute)" }}>
        <div className="flex items-center gap-3">
          <span>© 2026 FUERA Tech Solutions.</span>
          <button onClick={() => setShowIntro(true)} className="inline-flex items-center gap-1 hover:text-[#e6002a] cursor-pointer">
            <RotateCcw size={12} />
            <span>Replay Intro</span>
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5 font-medium">
          <button onClick={() => navigate("/tech-solutions")} className="hover:text-[#e6002a] cursor-pointer">
            Tech Solutions
          </button>
          <button onClick={() => navigate("/digital-marketing")} className="hover:text-[#e6002a] cursor-pointer">
            Digital Marketing
          </button>
          <button onClick={() => navigate("/privacy")} className="hover:text-[#e6002a] cursor-pointer">
            Privacy
          </button>
          <button onClick={() => navigate("/terms")} className="hover:text-[#e6002a] cursor-pointer">
            Terms
          </button>
          <button onClick={toggleTheme} className="hover:text-[#e6002a] cursor-pointer inline-flex items-center gap-1">
            {theme === "dark" ? <Sun size={12} /> : <Moon size={12} />}
            <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </footer>

      {/* Live Web3Forms Project Enquiry Modal */}
      <EnquiryModal open={enquiryModalOpen} onClose={() => setEnquiryModalOpen(false)} initialScope={enquiryScope} />
    </div>
  );
}
