import { useEffect, useState } from "react";
import { Mail, Phone, Star } from "lucide-react";
import {
  FUERA_BRAND_ASSETS,
  FUERA_CONTACT,
  HERO_RING_CARDS,
  VERIFIED_COLLABORATIONS,
} from "../../data/fueraAgencyV2Data";

interface AgencyHeroAndNavProps {
  onEnquire: (scope?: string) => void;
  onScrollTo: (id: string) => void;
}

const NAV_LINKS = [
  { label: "Services", id: "services" },
  { label: "Divisions", id: "divisions" },
  { label: "About", id: "about" },
  { label: "Packages", id: "packages" },
  { label: "Work", id: "work" },
];

interface RingCardData {
  badge: string;
  title: string;
  metric: string;
}

function RingTile({
  card,
  extraClass = "",
  variant = "dark",
}: {
  card: RingCardData;
  extraClass?: string;
  variant?: "dark" | "lime";
}) {
  return (
    <div className={`img3d ${extraClass}`.trim()}>
      <div
        className={`image3d flex flex-col justify-between p-2.5 border ${
          variant === "lime"
            ? "bg-[#d6fd70] text-[#131313] border-[#131313]/15"
            : "bg-[#131313] text-white border-white/15"
        }`}
      >
        <div className="flex items-center justify-between gap-1">
          <span
            className={`text-[9px] uppercase tracking-[0.12em] font-semibold px-1.5 py-0.5 rounded ${
              variant === "lime"
                ? "bg-[#131313] text-[#d6fd70]"
                : "bg-white/10 text-[#d6fd70]"
            }`}
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            {card.badge}
          </span>
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              variant === "lime" ? "bg-[#131313]" : "bg-[#d6fd70]"
            }`}
          />
        </div>
        <div className="text-left">
          <div className="text-[11px] font-semibold leading-tight tracking-tight">
            {card.title}
          </div>
          <div
            className={`text-[9px] mt-0.5 ${
              variant === "lime" ? "text-[#131313]/75" : "text-white/60"
            }`}
          >
            {card.metric}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AgencyHeroAndNav({ onEnquire, onScrollTo }: AgencyHeroAndNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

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
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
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
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="chk" viewBox="0 0 24 24">
          <path
            d="M10.6 13.8L8.45 11.65C8.26667 11.4667 8.03333 11.375 7.75 11.375C7.46667 11.375 7.23334 11.4667 7.05 11.65C6.86667 11.8333 6.775 12.0667 6.775 12.35C6.775 12.6333 6.86667 12.8667 7.05 13.05L9.9 15.9C10.1 16.1 10.3333 16.2 10.6 16.2C10.8667 16.2 11.1 16.1 11.3 15.9L16.95 10.25C17.1333 10.0667 17.225 9.83333 17.225 9.55C17.225 9.26667 17.1333 9.03333 16.95 8.85C16.7667 8.66667 16.5333 8.575 16.25 8.575C15.9667 8.575 15.7333 8.66667 15.55 8.85L10.6 13.8ZM12 22C10.6167 22 9.31667 21.7373 8.1 21.212C6.88334 20.6867 5.825 19.9743 4.925 19.075C4.025 18.1757 3.31267 17.1173 2.788 15.9C2.26333 14.6827 2.00067 13.3827 2 12C1.99933 10.6173 2.262 9.31733 2.788 8.1C3.314 6.88267 4.02633 5.82433 4.925 4.925C5.82367 4.02567 6.882 3.31333 8.1 2.788C9.318 2.26267 10.618 2 12 2C13.382 2 14.682 2.26267 15.9 2.788C17.118 3.31333 18.1763 4.02567 19.075 4.925C19.9737 5.82433 20.6863 6.88267 21.213 8.1C21.7397 9.31733 22.002 10.6173 22 12C21.998 13.3827 21.7353 14.6827 21.212 15.9C20.6887 17.1173 19.9763 18.1757 19.075 19.075C18.1737 19.9743 17.1153 20.687 15.9 21.213C14.6847 21.739 13.3847 22.0013 12 22Z"
            fill="currentColor"
          />
        </symbol>
      </svg>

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
                    <div className="hamburger-nav__group">
                      <p className="hamburger-nav__menu-p">FUERA Menu</p>
                      <ul className="hamburger-nav__ul">
                        {NAV_LINKS.map((item) => (
                          <li key={item.id} className="hamburger-nav__li">
                            <button
                              type="button"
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
                      <div className="pt-3 mt-2 border-t border-white/10 text-xs text-white/60 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <Phone size={12} /> {FUERA_CONTACT.primaryPhone}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Mail size={12} /> {FUERA_CONTACT.primaryEmail}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMenuOpen((v) => !v)}
                      aria-label="Toggle menu"
                      aria-expanded={menuOpen}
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

      {/* Section 01 — FUERA Atmospheric Hero + Rotating 3D Company Capability Cards */}
      <section id="top" data-anim="hero" className="section_hero">
        <div data-hero-wrap="" className="hero_wrap">
          <div className="padding-global is-hero">
            <div className="vertical-center">
              <div
                hero-text=""
                className="mb-4 inline-flex items-center gap-2 rounded-full bg-black/50 backdrop-blur-md border border-white/15 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/95"
                style={{ fontFamily: "'Geist Mono', monospace" }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#d6fd70]" />
                <span>FUERA • {FUERA_BRAND_ASSETS.parentCredit} • Bangalore HQ</span>
              </div>

              <h1 hero-text="" className="text-align-center">
                Build the future <br />
                <span className="opacity-73">of your business</span>
              </h1>

              <div className="spacer-medium" />

              <div className="max-width-medium is-34rem">
                <div hero-text="" className="text-base text-color-on-primary text-align-center opacity-90">
                  {FUERA_CONTACT.tagline} Two dedicated departments: FUERA Tech Solutions (AI, ERP/CRM, apps & cloud) and FUERA Digital Marketing (SEO, Reels, Meta/Google Ads & branding).
                </div>
              </div>

              <div className="spacer-huge" />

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
                    <div className="button_container-arrow">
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

        {/* 100% FUERA-Exclusive 3D Rotating Perspective Ring Stack */}
        <div data-hero-visual="" className="_3d">
          <div className="wrap">
            <div className="group first">
              <RingTile card={HERO_RING_CARDS.ring1[0]} variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring1[1]} extraClass="is-first" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring1[2]} extraClass="is-second" variant="lime" />
              <RingTile card={HERO_RING_CARDS.ring1[3]} extraClass="is-third" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring1[0]} extraClass="is-fourth" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring1[1]} extraClass="is-fifth" variant="lime" />
              <RingTile card={HERO_RING_CARDS.ring1[2]} extraClass="is-six" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring1[3]} extraClass="is-seven" variant="dark" />
            </div>
            <div className="group second">
              <RingTile card={HERO_RING_CARDS.ring2[0]} variant="lime" />
              <RingTile card={HERO_RING_CARDS.ring2[1]} extraClass="is-first" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring2[2]} extraClass="is-second" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring2[3]} extraClass="is-third" variant="lime" />
              <RingTile card={HERO_RING_CARDS.ring2[0]} extraClass="is-fourth" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring2[1]} extraClass="is-fifth" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring2[2]} extraClass="is-six" variant="lime" />
              <RingTile card={HERO_RING_CARDS.ring2[3]} extraClass="is-seven" variant="dark" />
            </div>
            <div className="group third">
              <RingTile card={HERO_RING_CARDS.ring3[0]} variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring3[1]} extraClass="is-first" variant="lime" />
              <RingTile card={HERO_RING_CARDS.ring3[2]} extraClass="is-second" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring3[3]} extraClass="is-third" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring3[0]} extraClass="is-fourth" variant="lime" />
              <RingTile card={HERO_RING_CARDS.ring3[1]} extraClass="is-fifth" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring3[2]} extraClass="is-six" variant="dark" />
              <RingTile card={HERO_RING_CARDS.ring3[3]} extraClass="is-seven" variant="lime" />
            </div>
          </div>
        </div>

        {/* FUERA Brand Atmospheric Background */}
        <img
          src={FUERA_BRAND_ASSETS.heroConcept}
          data-hero-bg=""
          loading="eager"
          fetchPriority="high"
          alt="FUERA Tech Solutions & Digital Marketing Visual"
          className="img is-hero opacity-45"
        />
        <div
          aria-hidden="true"
          className="img is-hero"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(214,253,112,0.16) 0%, rgba(19,19,19,0.72) 52%, rgba(7,7,9,0.96) 100%)",
          }}
        />

        <div className="_3d_spacer" />

        <div className="rating">
          <div className="text-color-on-primary text-sm text-center px-4">
            {FUERA_BRAND_ASSETS.slogan} • Koramangala 5th Block, Bangalore • 100% In-House Execution
          </div>
          <div className="spacer-xsmall" />
          <div className="stars-wrap" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={15} fill="#d6fd70" stroke="#d6fd70" />
            ))}
          </div>
        </div>
      </section>

      {/* Section 02 — Infinite FUERA Verified Collaborations Marquee */}
      <section className="section_loop" aria-label="FUERA Client Collaborations">
        <div className="loop">
          {[0, 1].map((dup) => (
            <div key={dup} className="loop_logos">
              {VERIFIED_COLLABORATIONS.map((item, idx) => (
                <div
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-2 select-none"
                >
                  <span className="h-2 w-2 rounded-full bg-[#131313] opacity-75" />
                  <span
                    className="text-sm font-semibold tracking-[0.06em] text-[#131313]/90 uppercase"
                    style={{ fontFamily: "'Geist Mono', monospace" }}
                  >
                    {item.name}
                  </span>
                  <span className="text-xs text-[#585858]">/ {item.sector}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
