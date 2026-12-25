import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, Moon, Phone, Star, Sun } from "lucide-react";
import {
  FUERA_BRAND_ASSETS,
  FUERA_CONTACT,
  VERIFIED_COLLABORATIONS,
} from "../../data/fueraAgencyV2Data";
import { TextDecode } from "../ui/FueraMotionPrimitives";
import HeroWorkRingCard, { HERO_WORK_BOXES } from "./HeroWorkRingCard";
import HeroInteractiveCanvas from "./HeroInteractiveCanvas";

interface AgencyHeroAndNavProps {
  onEnquire: (scope?: string) => void;
  onScrollTo: (id: string) => void;
  onSelectDept: (dept: "tech" | "marketing") => void;
  darkSurface?: boolean;
  onToggleTheme?: (originEl: HTMLElement | null) => void;
  reducedMotion: boolean;
}

const NAV_LINKS = [
  { label: "Services", id: "services" },
  { label: "Divisions", id: "divisions" },
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Clients", id: "clients" },
];

const RING_POSITIONS = [
  "",
  "is-first",
  "is-second",
  "is-third",
  "is-fourth",
  "is-fifth",
  "is-six",
  "is-seven",
];

function HeroHighlightWords({
  text,
  variant = "default",
}: {
  text: string;
  variant?: "default" | "muted" | "brand" | "subtle";
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span data-hero-word={variant} className="hero-word">
            {word}
          </span>
          {idx < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

export default function AgencyHeroAndNav({
  onEnquire,
  onScrollTo,
  onSelectDept,
  darkSurface = false,
  onToggleTheme,
  reducedMotion,
}: AgencyHeroAndNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroDepthRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    const depthEl = heroDepthRef.current;
    if (!heroEl) return;
    const words = Array.from(heroEl.querySelectorAll<HTMLElement>("[data-hero-word]"));

    if (reducedMotion) {
      words.forEach((w) => w.style.removeProperty("--hl"));
      depthEl?.style.removeProperty("transform");
      return;
    }

    let raf = 0;
    const pointer = { x: 0, y: 0, active: false };
    const radius = 168;

    const flushHighlight = () => {
      raf = 0;
      if (!pointer.active) {
        words.forEach((el) => el.style.setProperty("--hl", "0"));
        if (depthEl) {
          depthEl.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
        }
        return;
      }

      if (depthEl) {
        const heroRect = heroEl.getBoundingClientRect();
        const nx = ((pointer.x - heroRect.left) / Math.max(1, heroRect.width) - 0.5) * 2;
        const ny = ((pointer.y - heroRect.top) / Math.max(1, heroRect.height) - 0.5) * 2;
        const rotY = (nx * 3.2).toFixed(2);
        const rotX = (-ny * 2.4).toFixed(2);
        depthEl.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        depthEl.style.setProperty("--depth-x", `${(nx * 10).toFixed(1)}px`);
        depthEl.style.setProperty("--depth-y", `${(ny * 8).toFixed(1)}px`);
      }

      const rects = words.map((el) => el.getBoundingClientRect());
      for (let i = 0; i < words.length; i++) {
        const r = rects[i];
        const dx = Math.max(r.left - pointer.x, 0, pointer.x - r.right);
        const dy = Math.max(r.top - pointer.y, 0, pointer.y - r.bottom);
        const dist = Math.hypot(dx, dy);
        const level = dist >= radius ? 0 : Math.pow(1 - dist / radius, 1.45);
        words[i].style.setProperty("--hl", level.toFixed(3));
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      if (!raf) raf = window.requestAnimationFrame(flushHighlight);
    };

    const onPointerLeave = () => {
      pointer.active = false;
      if (!raf) raf = window.requestAnimationFrame(flushHighlight);
    };

    heroEl.addEventListener("pointermove", onPointerMove, { passive: true });
    heroEl.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      heroEl.removeEventListener("pointermove", onPointerMove);
      heroEl.removeEventListener("pointerleave", onPointerLeave);
      words.forEach((el) => el.style.removeProperty("--hl"));
    };
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-navigation-status",
      menuOpen ? "active" : "not-active"
    );
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.removeAttribute("data-navigation-status");
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setNavHidden(y > lastY && y > 200);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onScrollTo(id);
  };

  return (
    <>
      {/* Fixed / Overlay Navbar */}
      <header className={`navbar ${navHidden ? "is-hidden" : ""}`} data-navbar="" role="banner">
        <div className="padding-global is-navbar">
          <div className="container-large">
            <div className="navbar_content">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="FUERA home"
                className="navbar_logo-link bg-transparent border-0 p-0"
              >
                <img
                  src={FUERA_BRAND_ASSETS.brandLogo}
                  alt="FUERA"
                  className="h-8 w-auto object-contain"
                />
              </button>

              <div className="nav_wrap">
                <nav role="navigation" className="nav_mobile" aria-label="Primary">
                  <div className="navbar_list">
                    {NAV_LINKS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className="nav_links bg-transparent border-0"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </nav>
              </div>

              <div className="nav_buttons-wrap">
                {onToggleTheme && (
                  <button
                    type="button"
                    aria-pressed={darkSurface}
                    aria-label={darkSurface ? "Switch to light mode" : "Wipe to dark mode"}
                    onClick={(e) => onToggleTheme(e.currentTarget)}
                    data-dark-wipe-toggle=""
                    className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 hover:border-[#e6002a]/80 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.1em] text-white transition-colors cursor-pointer"
                    style={{ fontFamily: "'Geist Mono', monospace" }}
                  >
                    {darkSurface ? (
                      <Sun size={13} className="text-[#ff5c78]" aria-hidden="true" />
                    ) : (
                      <Moon size={13} className="text-white/85" aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">{darkSurface ? "Light" : "Dark"}</span>
                  </button>
                )}

                <div className="login-wrap">
                  <button
                    type="button"
                    onClick={() => onEnquire("Both Departments (Full Spectrum Integration)")}
                    className="button"
                  >
                    <div className="text-button-wrap">
                      <div>Contact Us</div>
                    </div>
                  </button>
                </div>

                {/* Mobile Hamburger Anchor */}
                <div className="hamburger-anchor">
                  <div className="hamburger-nav">
                    <div className="hamburger-nav__bg" aria-hidden="true" />
                    <div
                      id="mobile-menu-drawer"
                      className="hamburger-nav__group"
                      aria-hidden={!menuOpen}
                    >
                      <p className="hamburger-nav__menu-p">FUERA Menu</p>
                      <ul className="hamburger-nav__ul">
                        {NAV_LINKS.map((item) => (
                          <li key={item.id} className="hamburger-nav__li">
                            <button
                              type="button"
                              tabIndex={menuOpen ? 0 : -1}
                              onClick={() => handleNavClick(item.id)}
                              className="hamburger-nav__a bg-transparent border-0 w-full text-left"
                            >
                              <p className="hamburger-nav__p">{item.label}</p>
                              <div className="hamburger-nav__dot" aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                        <li className="hamburger-nav__li">
                          <button
                            type="button"
                            tabIndex={menuOpen ? 0 : -1}
                            onClick={() => {
                              setMenuOpen(false);
                              onEnquire("Both Departments (Full Spectrum Integration)");
                            }}
                            className="hamburger-nav__a bg-transparent border-0 w-full text-left"
                          >
                            <p className="hamburger-nav__p">Contact Us</p>
                            <div className="hamburger-nav__dot" aria-hidden="true" />
                          </button>
                        </li>
                      </ul>
                      <div className="pt-3 mt-2 border-t border-white/15 text-xs text-white/75 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <Phone size={12} aria-hidden="true" /> {FUERA_CONTACT.primaryPhone}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Mail size={12} aria-hidden="true" /> {FUERA_CONTACT.primaryEmail}
                        </div>
                      </div>
                    </div>
                    <button
                      ref={toggleBtnRef}
                      type="button"
                      onClick={() => setMenuOpen((v) => !v)}
                      aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                      aria-expanded={menuOpen}
                      aria-controls="mobile-menu-drawer"
                      className="hamburger-nav__toggle"
                    >
                      <div className="hamburger-nav__toggle-bar" />
                      <div className="hamburger-nav__toggle-bar" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div
        onClick={() => setMenuOpen(false)}
        className="navigation__dark-bg"
        aria-hidden="true"
      />

      {/* Section 01 — FUERA Atmospheric Mouse-Interactive Hero + Cursor Depth Typography */}
      <section ref={heroSectionRef} id="top" data-anim="hero" className="section_hero">
        <div data-hero-wrap="" className="hero_wrap w-full">
          <div className="padding-global is-hero w-full">
            <div ref={heroDepthRef} data-hero-depth="stage" className="vertical-center">
              <div
                hero-text=""
                data-hero-depth="badge"
                className="mb-4 inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/95"
                style={{ fontFamily: "'Geist Mono', monospace" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#e6002a]" aria-hidden="true" />
                <TextDecode text="FUERA GROUP. BANGALORE HQ" durationMs={520} />
              </div>

              <h1
                hero-text=""
                data-hero-depth="headline"
                className="text-align-center max-w-4xl font-extrabold text-balance"
                style={{ fontFamily: "'Syne', 'Plus Jakarta Sans', sans-serif", fontWeight: 800 }}
              >
                <HeroHighlightWords text="Build the future era" variant="default" />{" "}
                <HeroHighlightWords text="of your business with" variant="muted" />{" "}
                <HeroHighlightWords text="FUERA" variant="brand" />
              </h1>

              <div className="spacer-medium" />

              <div hero-text="" data-hero-depth="sub" className="w-full max-w-2xl text-center">
                <p className="text-sm sm:text-base text-white/90 mb-3">
                  <HeroHighlightWords text={FUERA_CONTACT.tagline} variant="muted" />{" "}
                  <HeroHighlightWords text="Select a FUERA branch to explore:" variant="subtle" />
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  <button
                    type="button"
                    onClick={() => onSelectDept("tech")}
                    className="rounded-2xl bg-white/[0.08] hover:bg-white/[0.14] backdrop-blur-md border border-white/20 hover:border-[#e6002a]/85 px-4 py-3.5 transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#e6002a] text-[11px] font-bold text-white"
                        style={{ fontFamily: "'Geist Mono', monospace" }}
                      >
                        01
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white tracking-tight">
                          FUERA Tech Solutions
                        </div>
                        <div className="text-xs text-white/80 leading-snug">
                          AI, ERP/CRM, Apps &amp; Cloud • 9 Divisions
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="text-white/80 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectDept("marketing")}
                    className="rounded-2xl bg-[#e6002a]/[0.15] hover:bg-[#e6002a]/[0.25] backdrop-blur-md border border-[#e6002a]/50 hover:border-[#e6002a] px-4 py-3.5 transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[11px] font-bold text-[#131313]"
                        style={{ fontFamily: "'Geist Mono', monospace" }}
                      >
                        02
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white tracking-tight">
                          FUERA Digital Marketing
                        </div>
                        <div className="text-xs text-white/85 leading-snug">
                          Web, SEO, Ads &amp; Branding • 14 Divisions
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="text-[#ff5c78] shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="spacer-large" />

              <div className="button_wrapper is-hero">
                <div data-hero-button="">
                  <button
                    type="button"
                    onClick={() => onScrollTo("divisions")}
                    className="button is-secondary-translucent"
                  >
                    <div className="text-button-wrap">
                      <div>Explore 23 Divisions</div>
                    </div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onEnquire("Both Departments (Full Spectrum Integration)")}
                  data-hero-button=""
                  className="button-arrow"
                >
                  <div className="button-arrow_wrap">
                    <div className="button-arrow_text">
                      <div className="text_button">Start Project</div>
                    </div>
                    <div className="button_container-arrow" aria-hidden="true">
                      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 20 20" fill="none" className="icon-1x1-main">
                        <path d="M13.0457 8.13128L5.8733 15.3037L4.69479 14.1252L11.8672 6.95277L5.54568 6.95277L5.54568 5.28636H14.7121V14.4528L13.0457 14.4528V8.13128Z" fill="currentColor" />
                      </svg>
                    </div>
                    <div className="button-arrow_bg" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="spacer">
          <div style={{ height: "1rem" }} className="spacer-desktop" />
          <div style={{ height: "1rem" }} className="spacer-tablet" />
          <div style={{ height: "1rem" }} className="spacer-mobile" />
        </div>

        {/* 100% FUERA-Exclusive 3D Rotating Perspective Ring of All Works We Provide */}
        <div
          data-hero-visual=""
          className="_3d"
          role="region"
          aria-label="FUERA capability showcase ring"
        >
          <div className="wrap">
            <div className="group first">
              {RING_POSITIONS.map((cls, i) => (
                <HeroWorkRingCard
                  key={HERO_WORK_BOXES[i].id}
                  card={HERO_WORK_BOXES[i]}
                  extraClass={cls}
                  onClick={() => onSelectDept("tech")}
                />
              ))}
            </div>
            <div className="group second">
              {RING_POSITIONS.map((cls, i) => (
                <HeroWorkRingCard
                  key={HERO_WORK_BOXES[i + 8].id}
                  card={HERO_WORK_BOXES[i + 8]}
                  extraClass={cls}
                  onClick={() => onSelectDept("tech")}
                />
              ))}
            </div>
            <div className="group third">
              {RING_POSITIONS.map((cls, i) => (
                <HeroWorkRingCard
                  key={HERO_WORK_BOXES[i + 16].id}
                  card={HERO_WORK_BOXES[i + 16]}
                  extraClass={cls}
                  onClick={() => onSelectDept("tech")}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Obsidian, Silver & Crimson Base Gradient */}
        <div
          data-hero-bg=""
          aria-hidden="true"
          className="img is-hero"
          style={{
            background:
              "radial-gradient(ellipse 110% 60% at 50% 0%, #141418 0%, #1a1b22 45%, #23242c 74%, #35141c 100%)",
          }}
        />
        {/* Mouse-Interactive Architecture & Neural Signal Field */}
        <HeroInteractiveCanvas reducedMotion={reducedMotion} />
        <div
          aria-hidden="true"
          className="img is-hero z-[1]"
          style={{
            background:
              "radial-gradient(circle at 22% 76%, rgba(230,0,42,0.22) 0%, transparent 46%), radial-gradient(circle at 78% 72%, rgba(255,255,255,0.14) 0%, transparent 48%), linear-gradient(180deg, rgba(9,9,11,0.18) 0%, transparent 52%, rgba(9,9,11,0.36) 100%)",
          }}
        />

        <div className="_3d_spacer" />

        <div className="rating">
          <div className="text-color-on-primary text-sm text-center px-4">
            <TextDecode text={FUERA_BRAND_ASSETS.slogan} durationMs={480} /> • Koramangala 5th Block, Bangalore • 100% In-House Execution
          </div>
          <div className="spacer-xsmall" />
          <div className="stars-wrap" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={15} fill="#e6002a" stroke="#e6002a" />
            ))}
          </div>
        </div>
      </section>

      {/* Section 02 — Infinite FUERA Verified Collaborations Marquee */}
      <section className="section_loop" aria-label="FUERA Client Collaborations">
        <div className="loop">
          {[0, 1].map((dup) => (
            <div key={dup} className="loop_logos" aria-hidden={dup === 1}>
              {[...VERIFIED_COLLABORATIONS, ...VERIFIED_COLLABORATIONS].map((item, idx) => (
                <div
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-2 select-none"
                >
                  <span className="h-2 w-2 rounded-full bg-[#131313] opacity-75" aria-hidden="true" />
                  <span
                    className="text-sm font-semibold tracking-[0.06em] text-[#131313]/90 uppercase"
                    style={{ fontFamily: "'Geist Mono', monospace" }}
                  >
                    {item.name}
                  </span>
                  <span className="text-xs text-[#525252]">/ {item.sector}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
