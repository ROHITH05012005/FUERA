import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { Phone, Mail, MapPin, Instagram, ArrowUpRight } from "lucide-react";
import EnquiryModal from "./components/ui/EnquiryModal";
import {
  LithoSceneCanvas,
  type LithoCursorState,
  type LithoSceneController,
} from "./components/litho/LithoSceneCanvas";
import "./components/litho/litho.css";
import {
  FUERA_CONTACT,
  TECH_LEADERSHIP,
  MARKETING_LEADERSHIP,
} from "./data/fueraHomeData";
import { useSEO } from "./hooks/useSEO";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const CRAFT_COLUMNS = [
  {
    code: "01",
    title: "AI & Tech",
    items: [
      { label: "AI & Intelligent Automation", scope: "AI & Intelligent Automation" },
      { label: "WhatsApp & Website Chatbots", scope: "AI & Intelligent Automation" },
      { label: "ERP & CRM Solutions", scope: "ERP & CRM Solutions" },
      { label: "Custom Software & Android Apps", scope: "Software & Application Development" },
      { label: "Cloud, Security & AMC Support", scope: "Cloud & IT Solutions" },
      { label: "Power BI & Industrial IoT", scope: "Business Intelligence & Analytics" },
    ],
  },
  {
    code: "02",
    title: "Platforms",
    items: [
      { label: "Web & E-commerce Apps", scope: "Software & Application Development" },
      { label: "Shopify & WooCommerce Stores", scope: "Website & E-commerce Development" },
      { label: "Booking & Business Portals", scope: "Software & Application Development" },
      { label: "Pinterest & Platform Systems", scope: "Pinterest & Platform Solutions" },
      { label: "API Development & Integration", scope: "Software & Application Development" },
      { label: "Internships & Tech Training", scope: "Internship & Professional Training" },
    ],
  },
  {
    code: "03",
    title: "Search & Studio",
    items: [
      { label: "SEO & Search Marketing", scope: "SEO & Search Marketing" },
      { label: "Google Business Profile & ORM", scope: "Google Business Profile Management" },
      { label: "Social Media Management", scope: "Social Media Management" },
      { label: "Instagram Reels & Video Studio", scope: "Content Creation & Video Production" },
      { label: "Product & Corporate Photography", scope: "Content Creation & Video Production" },
      { label: "Branding & Corporate Identity", scope: "Branding & Corporate Identity" },
    ],
  },
  {
    code: "04",
    title: "Growth & Field",
    items: [
      { label: "Meta, Google & YouTube Ads", scope: "Performance Marketing & Paid Advertising" },
      { label: "Influencer & Creator Marketing", scope: "Influencer & Creator Marketing" },
      { label: "WhatsApp & Email Marketing", scope: "WhatsApp & Email Marketing" },
      { label: "E-commerce Shopping Ads & CRO", scope: "E-commerce Marketing" },
      { label: "Field, Stall & Event Marketing", scope: "Field & Offline Marketing" },
      { label: "B2B & B2C Lead Generation", scope: "Lead Generation & Business Development" },
    ],
  },
];

export default function App() {
  useSEO({
    title: "FUERA — Build The Future | Tech Solutions & Digital Marketing",
    description:
      "Growth Powered by Strategy. FUERA unites custom AI, ERP/CRM, Android & web software engineered by FUERA Tech Solutions with full-funnel growth in FUERA Digital Marketing from Bangalore.",
    path: "/",
  });

  const navigate = useNavigate();

  const rootRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const cursorElRef = useRef<HTMLDivElement | null>(null);
  const cursorStateRef = useRef<LithoCursorState>({ targetWidth: 16, targetGlow: 1 });
  const smootherRef = useRef<ScrollSmoother | null>(null);
  const menuTlRef = useRef<gsap.core.Timeline | null>(null);
  const sceneReadyRef = useRef<LithoSceneController | null>(null);
  const introStartedRef = useRef(false);

  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryScope, setEnquiryScope] = useState("Both Departments (Full Spectrum Integration)");

  const reducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const openEnquiry = useCallback((scope?: string) => {
    setEnquiryScope(scope || "Both Departments (Full Spectrum Integration)");
    setEnquiryModalOpen(true);
  }, []);

  const fitTitle = useCallback(() => {
    const mainTitle = titleRef.current;
    const container = mainTitle?.parentElement;
    if (!mainTitle || !container) return;
    const cs = getComputedStyle(container);
    const availableWidth =
      container.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    mainTitle.style.display = "inline-block";
    mainTitle.style.fontSize = "100px";
    const measuredWidth = mainTitle.getBoundingClientRect().width || 1;
    mainTitle.style.display = "";
    mainTitle.style.fontSize = "";
    const fit = Math.min((100 * availableWidth) / measuredWidth, window.innerHeight * 0.26);
    mainTitle.style.setProperty("--fit", `${fit}px`);
  }, []);

  const setProgress = useCallback(
    (n: number, onComplete?: () => void) => {
      const counter = counterRef.current;
      if (!counter) {
        onComplete?.();
        return;
      }
      if (reducedMotion) {
        counter.textContent = String(n);
        onComplete?.();
        return;
      }
      gsap.to(counter, {
        duration: 1,
        innerText: n,
        snap: { innerText: 1 },
        overwrite: true,
        onComplete,
      });
    },
    [reducedMotion]
  );

  const scrollToTarget = useCallback(
    (hash: string) => {
      menuTlRef.current?.reverse();
      if (smootherRef.current) {
        smootherRef.current.scrollTo(hash, true);
      } else {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
      }
    },
    [reducedMotion]
  );

  const playIntroAndScroll = useCallback(
    (ctrl: LithoSceneController) => {
      if (introStartedRef.current) return;
      introStartedRef.current = true;

      const isMobile = () => window.innerWidth <= 768;

      if (!reducedMotion) {
        smootherRef.current = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 1.5,
          speed: 1,
          smoothTouch: 0.2,
          effects: true,
        });
        smootherRef.current.scrollTo(0, false);
      }

      const sectionH = isMobile() ? window.innerHeight * 1.3 : window.innerHeight * 1.5;

      gsap.to(ctrl.sharedUniforms.uProgress, {
        value: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#content",
          scrub: reducedMotion ? true : 1,
          start: "top top",
          end: `+=${sectionH * 2}`,
        },
      });

      if (ctrl.cloud) {
        const getStops = () => {
          const w = window.innerWidth;
          const h = window.innerHeight;
          const aspect = w / h;
          const sScale = w <= 768 ? 0.5 : 1;
          const halfW = 12 * Math.tan(THREE.MathUtils.degToRad(30)) * aspect;
          const colX = aspect >= 1.1 && w >= 1024 ? 5.3 * sScale : Math.min(2.65, halfW * 0.45);
          const colY = aspect >= 1.1 && w >= 1024 ? -0.4 * sScale : 1.5;
          return {
            domeX: 0,
            domeY: -1.1 * sScale,
            colX,
            colY,
          };
        };

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: "#content",
            scrub: reducedMotion ? true : 1,
            start: "top top",
            end: `+=${(sectionH * 2 * 7) / 6}`,
            invalidateOnRefresh: true,
          },
        });
        timeline
          .to(ctrl.cloud.position, {
            x: () => getStops().domeX,
            y: () => getStops().domeY,
            z: 0,
            duration: 1,
            ease: reducedMotion ? "none" : "power3.inOut",
          })
          .to(ctrl.cloud.position, {
            x: () => getStops().colX,
            y: () => getStops().colY,
            z: 0,
            duration: 1,
            ease: reducedMotion ? "none" : "power3.inOut",
          });
      }

      gsap.to(ctrl.dust.rotation, {
        x: Math.PI * 2,
        y: Math.PI * 2,
        ease: "none",
        scrollTrigger: {
          trigger: "#smooth-content",
          start: "top top",
          end: "bottom bottom",
          scrub: reducedMotion ? true : 1,
        },
      });

      if (!reducedMotion) {
        document.querySelectorAll<HTMLElement>(".words-splitted").forEach((el) => {
          const amount = parseFloat(el.dataset.amount || "1");
          const split = new SplitText(el, { type: "chars,words" });
          gsap.set(split.words, { overflow: "hidden" });
          gsap.set(split.chars, { display: "inline-block", autoAlpha: 0, y: 100 });
          gsap.to(split.chars, {
            y: 0,
            rotate: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: { amount: amount / 2 },
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: isMobile() ? "top 65%" : "top 90%",
              once: true,
            },
          });
        });
      }

      const loader = loaderRef.current;
      if (reducedMotion) {
        if (loader) loader.style.display = "none";
        gsap.set(["#main-header", "#content", "#main-title", "#main-description"], {
          autoAlpha: 1,
          opacity: 1,
        });
        ctrl.camera.position.z = 12;
        ctrl.sharedUniforms.uIntro.value = 1;
        ctrl.grainPass.uniforms.uIntro.value = 1;
        return;
      }

      const loaderSplit = new SplitText("#loader", { type: "chars" });
      const titleSplit = new SplitText("#main-title", { type: "words,lines" });
      gsap.set(titleSplit.lines, { overflow: "hidden" });
      gsap.set(titleSplit.words, { display: "inline-block" });
      const descSplit = new SplitText("#main-description", { type: "chars,words" });

      const introTl = gsap.timeline();
      introTl.to(
        loaderSplit.chars,
        {
          y: 200,
          autoAlpha: 0,
          duration: 0.8,
          ease: "back.in",
          stagger: { amount: 0.5 },
          onComplete: () => {
            if (loader) loader.style.display = "none";
          },
        },
        0
      );

      introTl.to("#content", { autoAlpha: 1, duration: 0.5 }, 0.5);
      introTl.to(ctrl.camera.position, { z: 12, duration: 3, ease: "power4.out" }, 0.5);

      introTl.to(
        [ctrl.sharedUniforms.uIntro, ctrl.grainPass.uniforms.uIntro],
        { value: 1, duration: 3, ease: "power4.out" },
        1.3
      );

      introTl.from(
        titleSplit.words,
        {
          y: 200,
          rotate: 15,
          duration: 1,
          stagger: 0.1,
          ease: "power4.out",
          onStart: () => {
            gsap.set("#main-title", { opacity: 1 });
          },
        },
        1.75
      );

      introTl.from(
        descSplit.chars,
        {
          y: 50,
          rotate: 15,
          opacity: 0,
          duration: 0.5,
          stagger: { amount: 0.5 },
          ease: "power4.out",
          onStart: () => {
            gsap.set("#main-description", { opacity: 1 });
          },
        },
        2.0
      );

      introTl.fromTo(
        "#main-header",
        { opacity: 0, y: -50 },
        { opacity: 1, y: 0, duration: 1, ease: "power4.out" },
        2.0
      );
    },
    [reducedMotion]
  );

  const handleSceneReady = useCallback(
    (ctrl: LithoSceneController) => {
      sceneReadyRef.current = ctrl;
      setProgress(100, () => playIntroAndScroll(ctrl));
    },
    [playIntroAndScroll, setProgress]
  );

  useEffect(() => {
    document.documentElement.classList.add("litho-active");
    fitTitle();

    const ctx = gsap.context(() => {
      // Marquee strips
      document.querySelectorAll<HTMLElement>(".strip").forEach((strip) => {
        const dur = parseFloat(strip.dataset.duration || "30");
        const isRev = strip.dataset.direction === "reverse";
        const tween = gsap.to(strip, {
          keyframes: { xPercent: isRev ? [-25, 0] : [0, -25] },
          duration: dur,
          repeat: -1,
          ease: "none",
        });

        if (reducedMotion) {
          tween.pause();
        } else {
          strip.addEventListener("mouseenter", () => {
            gsap.to(tween, { timeScale: 0.15, duration: 0.5, ease: "power3.out" });
          });
          strip.addEventListener("mouseleave", () => {
            gsap.to(tween, { timeScale: 1, duration: 0.5, ease: "power3.out" });
          });
        }
      });

      // Dropdown menu
      const hasDropdown = document.querySelector<HTMLElement>(".has-dropdown");
      const dropdown = document.querySelector<HTMLElement>(".dropdown");
      const dropdownItems = dropdown?.querySelectorAll("li");
      if (hasDropdown && dropdown && dropdownItems) {
        const menuTl = gsap.timeline({
          paused: true,
          onStart: () => {
            gsap.set(dropdown, { autoAlpha: 1, pointerEvents: "auto" });
          },
          onReverseComplete: () => {
            gsap.set(dropdown, { autoAlpha: 0, pointerEvents: "none" });
          },
        });

        menuTl.fromTo(
          dropdown,
          { backgroundColor: "rgba(12,10,7,0)" },
          { backgroundColor: "rgba(12,10,7,0.92)", duration: 0.35, ease: "power2.out" },
          0
        );

        menuTl.from(
          dropdownItems,
          {
            duration: 0.5,
            ease: "back.out",
            autoAlpha: 0,
            y: -50,
            stagger: { amount: 0.2 },
          },
          0
        );

        menuTlRef.current = menuTl;
      }
    }, rootRef);

    // Delegated cursor scale on [data-cursor] elements
    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (target) {
        cursorStateRef.current.targetWidth = parseFloat(target.dataset.cursor || "16");
        cursorStateRef.current.targetGlow = 0;
      }
    };
    const onOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      const related = (e.relatedTarget as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (target && !related) {
        cursorStateRef.current.targetWidth = 16;
        cursorStateRef.current.targetGlow = 1;
      }
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    // 9s failsafe in case reveal stalls
    const failsafeTimer = window.setTimeout(() => {
      const contentEl = document.getElementById("content");
      if (contentEl && parseFloat(getComputedStyle(contentEl).opacity) < 0.5) {
        if (loaderRef.current) loaderRef.current.style.display = "none";
        gsap.set(["#main-header", "#content", "#main-title", "#main-description"], {
          autoAlpha: 1,
          opacity: 1,
        });
        if (sceneReadyRef.current) {
          sceneReadyRef.current.camera.position.z = 12;
          sceneReadyRef.current.sharedUniforms.uIntro.value = 1;
          sceneReadyRef.current.grainPass.uniforms.uIntro.value = 1;
        }
      }
    }, 9000);

    return () => {
      clearTimeout(failsafeTimer);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      smootherRef.current?.kill();
      smootherRef.current = null;
      ScrollTrigger.getAll().forEach((st) => st.kill());
      ctx.revert();
      document.documentElement.classList.remove("litho-active");
    };
  }, [fitTitle, reducedMotion]);

  const toggleMenu = () => {
    if (window.innerWidth >= 1024 || !menuTlRef.current) return;
    if (menuTlRef.current.reversed() || menuTlRef.current.progress() === 0) {
      menuTlRef.current.play();
    } else {
      menuTlRef.current.reverse();
    }
  };

  const renderLeaderCard = (leader: (typeof TECH_LEADERSHIP)[number]) => (
    <div
      key={leader.name}
      data-cursor="80"
      className="group rounded-xl border border-[#f4ece2]/12 bg-[#16120d]/70 backdrop-blur-sm p-3.5 sm:p-4 transition-colors hover:border-[#e6002a]/50"
    >
      <div className="aspect-square rounded-lg overflow-hidden mb-3.5 bg-[#0c0a07] relative">
        <img
          src={leader.image}
          alt={leader.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-[#0c0a07]/85 text-[#f4ece2] text-[10px] font-mono border border-[#f4ece2]/10">
          {leader.badge}
        </span>
      </div>
      <h4
        className="text-base sm:text-lg font-bold text-[#f4ece2] leading-tight"
        style={{ fontFamily: "'Oswald Variable', 'Oswald', sans-serif" }}
      >
        {leader.name}
      </h4>
      <p className="text-[11px] font-mono text-[#e6002a] uppercase mt-1 leading-snug">
        {leader.role}
      </p>
    </div>
  );

  return (
    <div ref={rootRef} className="litho-root litho-cursor-none">
      {/* Three.js Additive Particle Morph + Film Grain Post-Processing */}
      <LithoSceneCanvas
        cursorStateRef={cursorStateRef}
        cursorElRef={cursorElRef}
        onProgress={setProgress}
        onSceneReady={handleSceneReady}
        onFitTitle={fitTitle}
        reducedMotion={reducedMotion}
      />

      {/* Minimal Header matching User Selection: Logo Left + About, Start Project, Burger Menu Right */}
      <header id="main-header">
        <nav>
          <a
            href="#home"
            data-cursor="320"
            className="litho-logo"
            aria-label="FUERA Home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#home");
            }}
          >
            FUERA<i aria-hidden="true" />
          </a>

          <ul className="litho-nav-list">
            <li>
              <a
                href="#about"
                data-cursor="100"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#about");
                }}
              >
                About
              </a>
            </li>
            <li>
              <button
                type="button"
                data-cursor="110"
                onClick={() => openEnquiry("Both Departments (Full Spectrum Integration)")}
              >
                Start Project
              </button>
            </li>
            <li
              className="has-dropdown"
              onMouseEnter={() => {
                if (window.innerWidth >= 1024) menuTlRef.current?.play();
              }}
              onMouseLeave={() => {
                if (window.innerWidth >= 1024) menuTlRef.current?.reverse();
              }}
            >
              <span
                className="burger"
                data-cursor="100"
                aria-label="Menu"
                role="button"
                tabIndex={0}
                onClick={toggleMenu}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleMenu();
                  }
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              </span>

              <ul className="dropdown">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget("#home");
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#craft"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget("#craft");
                    }}
                  >
                    Craft
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget("#about");
                    }}
                  >
                    About
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="dd-link"
                    onClick={() => {
                      menuTlRef.current?.reverse();
                      openEnquiry("Both Departments (Full Spectrum Integration)");
                    }}
                  >
                    Let&apos;s talk
                  </button>
                </li>
                <li
                  className="close"
                  onClick={() => menuTlRef.current?.reverse()}
                >
                  <span>close</span>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </header>

      {/* Litho Kinetic Counter Loader */}
      <div id="loader" ref={loaderRef}>
        <h3>FUERA</h3>
        <span id="counter" ref={counterRef}>
          0
        </span>
        <span>%</span>
      </div>

      {/* Difference Mix-Blend Custom Cursor */}
      <div id="cursor" ref={cursorElRef} />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="content">
            {/* ── SECTION 1: HERO ── */}
            <section id="home">
              <div className="container">
                <h1 id="main-title" ref={titleRef} className="title">
                  BUILD <span className="text-outline">THE</span> FUTURE
                </h1>
                <p id="main-description" className="subtitle">
                  <strong>Growth Powered by Strategy.</strong> We shape{" "}
                  <strong>software systems</strong> through FUERA Tech Solutions and accelerate{" "}
                  <strong>brand demand</strong> via Digital Marketing from Bangalore.
                </p>
              </div>
            </section>

            {/* ── SECTION 2: CORE 4 CRAFT COLUMNS (FUERA TECH & DIGITAL MARKETING) ── */}
            <section id="craft">
              <div className="ov">
                <h3 className="marquee strip" data-duration="30">
                  {[0, 1, 2, 3].map((k) => (
                    <span key={k} className="inline-flex">
                      <span className="text-outline">Our craft</span>
                      <span>Our craft</span>
                    </span>
                  ))}
                </h3>
              </div>

              <div className="container">
                <div className="cols">
                  {CRAFT_COLUMNS.map((col) => (
                    <div key={col.code} className="words-splitted" data-amount="1">
                      <h3>
                        <span>{col.title}</span>
                        <span className="text-xs tracking-[0.2em] text-[#e6002a] font-mono">
                          {col.code}
                        </span>
                      </h3>
                      <ul>
                        {col.items.map((item) => (
                          <li key={item.label} data-cursor="70">
                            <button
                              type="button"
                              onClick={() => openEnquiry(item.scope)}
                              title={`Request ${item.scope} Proposal`}
                            >
                              {item.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── SECTION 3: ABOUT FUERA (MONUMENT + OPPOSING TEAM MARQUEES + PORTRAITS) ── */}
            <section id="about">
              <div className="container">
                <div className="guild-copy words-splitted" data-amount="3">
                  <h2 className="title">
                    ABOUT
                    <br />
                    <span className="text-outline">FUERA</span>
                    <br />
                    TEAM
                  </h2>
                  <p className="subtitle">
                    A multidisciplinary executive team across{" "}
                    <strong>FUERA Tech Solutions</strong> &amp;{" "}
                    <strong>Digital Marketing</strong>, united in{" "}
                    <strong>Koramangala, Bangalore</strong>.
                  </p>
                </div>
              </div>

              {/* Alternating Opposite-Direction Executive Name Marquees */}
              <div className="ov">
                <h3 className="strip-row strip first" data-duration="32">
                  {[0, 1, 2, 3].map((dup) =>
                    TECH_LEADERSHIP.map((m, idx) => (
                      <span key={`t-${dup}-${m.name}`} className="member">
                        <span className="who">
                          <span className={idx % 2 === 1 ? "name text-outline" : "name"}>
                            {m.name}
                          </span>
                          <span className="role">{m.role}</span>
                          <span className="dept-badge">01 Tech Solutions</span>
                        </span>
                      </span>
                    ))
                  )}
                </h3>

                <h3 className="strip-row strip" data-duration="35" data-direction="reverse">
                  {[0, 1, 2, 3].map((dup) =>
                    MARKETING_LEADERSHIP.map((m, idx) => (
                      <span key={`m-${dup}-${m.name}`} className="member">
                        <span className="who">
                          <span className={idx % 2 === 1 ? "name text-outline" : "name"}>
                            {m.name}
                          </span>
                          <span className="role">{m.role}</span>
                          <span className="dept-badge">02 Digital Marketing</span>
                        </span>
                      </span>
                    ))
                  )}
                </h3>
              </div>

              {/* Minimal Uploaded Executive & Department Portrait Grid */}
              <div className="container pt-16 sm:pt-24 space-y-12">
                {/* Main Executive Team // 01 FUERA Tech Solutions */}
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f4ece2]/15 pb-3">
                    <span className="text-[11px] font-mono font-bold tracking-[0.22em] text-[#e6002a] uppercase">
                      MAIN EXECUTIVE TEAM // 01 FUERA TECH SOLUTIONS
                    </span>
                    <span className="text-xs text-[#b9a993]">
                      Founder &amp; Director · Co-Founder &amp; Technical Director · President &amp; MD · CEO
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {TECH_LEADERSHIP.map(renderLeaderCard)}
                  </div>
                </div>

                {/* Department 02 // FUERA Digital Marketing */}
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f4ece2]/15 pb-3">
                    <span className="text-[11px] font-mono font-bold tracking-[0.22em] text-[#e6002a] uppercase">
                      DEPARTMENT 02 // FUERA DIGITAL MARKETING
                    </span>
                    <span className="text-xs text-[#b9a993]">
                      COO · CMO · MD Field Marketing · GM
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {MARKETING_LEADERSHIP.map(renderLeaderCard)}
                  </div>
                </div>
              </div>

              {/* Minimal Editorial Contact & Footer Strip */}
              <footer className="container pt-16 sm:pt-24">
                <div className="border-t border-[#f4ece2]/15 pt-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
                  <div className="space-y-2 max-w-md">
                    <span className="text-[11px] font-mono tracking-[0.22em] text-[#e6002a] uppercase block">
                      KORAMANGALA HQ · BANGALORE
                    </span>
                    <h3
                      className="text-3xl sm:text-5xl font-semibold text-[#f4ece2] leading-none"
                      style={{ fontFamily: "'Oswald Variable', 'Oswald', sans-serif" }}
                    >
                      LET&apos;S BUILD WITH <span className="text-outline">FUERA</span>
                    </h3>
                  </div>

                  <button
                    type="button"
                    data-cursor="130"
                    onClick={() => openEnquiry("Both Departments (Full Spectrum Integration)")}
                    className="self-start md:self-auto inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#e6002a] hover:bg-[#c90024] text-white text-xs font-bold uppercase tracking-widest transition-transform hover:scale-[1.03]"
                  >
                    <span>Start Project</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 py-8 mt-8 border-t border-[#f4ece2]/10 text-xs text-[#b9a993]">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-[#e6002a] shrink-0" />
                    <span>{FUERA_CONTACT.hqShort}</span>
                  </div>
                  <a href="tel:+919449658382" className="flex items-center gap-2 hover:text-[#f4ece2]">
                    <Phone size={14} className="text-[#e6002a] shrink-0" />
                    <span>+91 94496 58382 / 78999 45862</span>
                  </a>
                  <a
                    href={`mailto:${FUERA_CONTACT.primaryEmail}`}
                    className="flex items-center gap-2 hover:text-[#f4ece2]"
                  >
                    <Mail size={14} className="text-[#e6002a] shrink-0" />
                    <span>{FUERA_CONTACT.primaryEmail}</span>
                  </a>
                  <a
                    href={FUERA_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#f4ece2]"
                  >
                    <Instagram size={14} className="text-[#e6002a] shrink-0" />
                    <span>{FUERA_CONTACT.instagramHandle}</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#f4ece2]/10 text-[11px] text-[#b9a993]">
                  <span>© 2026 FUERA Tech Solutions Pvt. Ltd.</span>
                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => navigate("/about")}
                      className="hover:text-[#f4ece2]"
                    >
                      About
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/privacy")}
                      className="hover:text-[#f4ece2]"
                    >
                      Privacy
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/terms")}
                      className="hover:text-[#f4ece2]"
                    >
                      Terms
                    </button>
                  </div>
                </div>
              </footer>
            </section>

            <div id="end" />
          </main>
        </div>
      </div>

      {/* Live Web3Forms Enquiry Modal (Rendered outside ScrollSmoother fixed stack) */}
      <EnquiryModal
        open={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        initialScope={enquiryScope}
      />
    </div>
  );
}
