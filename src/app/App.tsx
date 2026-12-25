import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Swiper from "swiper";
import { Keyboard, Mousewheel } from "swiper/modules";
import "swiper/css";
import EnquiryModal from "./components/ui/EnquiryModal";
import AgencyHeroAndNav from "./components/agency-v2/AgencyHeroAndNav";
import AgencyAboutAndLeadership from "./components/agency-v2/AgencyAboutAndLeadership";
import AgencyServicesAndDivisions, {
  type DeptTab,
} from "./components/agency-v2/AgencyServicesAndDivisions";
import AgencyExpertiseBento from "./components/agency-v2/AgencyExpertiseBento";
import AgencyTracksAndWork from "./components/agency-v2/AgencyTracksAndWork";
import AgencyCTAAndFooter from "./components/agency-v2/AgencyCTAAndFooter";
import { triggerDarkModeWipe } from "./components/ui/FueraMotionPrimitives";
import { useFueraToast } from "./components/ui/FueraToastStack";
import "./components/agency-v2/agencyV2.css";
import { useSEO } from "./hooks/useSEO";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useSEO({
    title: "FUERA — Tech Solutions & Digital Marketing | AI, Software & Growth Agency",
    description:
      "Growth Powered by Strategy. FUERA unites custom AI automation, ERP/CRM, Android apps, Power BI & cloud engineering in Tech Solutions with SEO, performance ads & creative branding in Digital Marketing.",
    path: "/",
  });

  const rootRef = useRef<HTMLDivElement | null>(null);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryScope, setEnquiryScope] = useState(
    "Both Departments (Full Spectrum Integration)"
  );
  const [activeDeptTab, setActiveDeptTab] = useState<DeptTab>("all");
  const [darkSurface, setDarkSurface] = useState(false);
  const { pushToast } = useFueraToast();
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleEnquire = useCallback((scope?: string) => {
    setEnquiryScope(scope || "Both Departments (Full Spectrum Integration)");
    setEnquiryModalOpen(true);
  }, []);

  const handleScrollTo = useCallback((id: string) => {
    const cleanId = id.replace(/^#/, "");
    const el = document.getElementById(cleanId);
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }
  }, []);

  const handleSelectDept = useCallback(
    (dept: "tech" | "marketing") => {
      setActiveDeptTab(dept);
      handleScrollTo("divisions");
    },
    [handleScrollTo]
  );

  const handleToggleDarkSurface = useCallback(
    (originEl: HTMLElement | null) => {
      const next = !darkSurface;
      triggerDarkModeWipe(originEl, () => setDarkSurface(next));
      pushToast({
        tag: "DARK MODE WIPE",
        title: next ? "Obsidian dark surface active" : "Editorial warm-white surface active",
        detail: "Typography contrast adapted automatically",
      });
    },
    [darkSurface, pushToast]
  );

  useEffect(() => {
    document.documentElement.classList.remove("dark", "litho-active");
    document.documentElement.classList.add("agency-v2-active");

    const rootEl = rootRef.current;
    if (!rootEl) return;

    const tickers: Array<() => void> = [];
    const swipers: Swiper[] = [];
    const mqCleanups: Array<() => void> = [];
    const pendingScrollChecks: Array<() => void> = [];
    const ambientTweens: gsap.core.Tween[] = [];
    const ringCleanups: Array<() => void> = [];

    const onRevealEnter = (el: Element, cb: () => void) => {
      let triggered = false;
      const fire = () => {
        if (triggered) return;
        triggered = true;
        cb();
      };

      const isVisible = () => {
        const rect = el.getBoundingClientRect();
        return rect.top <= window.innerHeight * 0.96 && rect.bottom >= 0;
      };

      ScrollTrigger.create({
        trigger: el,
        start: "top 92%",
        end: "bottom top",
        once: true,
        onEnter: fire,
        onEnterBack: fire,
      });

      const checkVisible = () => {
        if (!triggered && isVisible()) {
          fire();
        }
      };
      pendingScrollChecks.push(checkVisible);
      requestAnimationFrame(checkVisible);
    };

    const onScrollSafety = () => {
      pendingScrollChecks.forEach((fn) => fn());
    };
    window.addEventListener("scroll", onScrollSafety, { passive: true });
    window.addEventListener("resize", onScrollSafety, { passive: true });
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      onScrollSafety();
    }, 550);
    const onLoadRefresh = () => {
      ScrollTrigger.refresh();
      onScrollSafety();
    };
    window.addEventListener("load", onLoadRefresh);

    const onVisibility = () => {
      ambientTweens.forEach((tw) => (document.hidden ? tw.pause() : tw.resume()));
    };
    document.addEventListener("visibilitychange", onVisibility);

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          "[data-anim], [hero-text], [data-hero-bg], [data-hero-visual], [data-hero-wrap], [data-hero-button], [data-stagger] > *, [data-reveal], [data-about-card], [data-service-card], [data-collab-tile]",
          { clearProps: "all", autoAlpha: 1, opacity: 1 }
        );
        return;
      }

      // 1. Hairline Top Reading Progress Indicator (GPU transform only)
      const progressBar = rootEl.querySelector<HTMLElement>("[data-scroll-progress]");
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.15,
            },
          }
        );
      }

      // 2. Hero Entrance Choreography
      const heroTl = gsap.timeline();
      rootEl.querySelectorAll("[data-hero-wrap]").forEach((el) => {
        heroTl.from(el, { scale: 1.04, duration: 0.85, ease: "power2.out" }, 0);
      });
      rootEl.querySelectorAll("[data-hero-bg]").forEach((el) => {
        heroTl.from(el, { scale: 1.12, duration: 1.25, ease: "power2.out" }, 0);
      });
      rootEl.querySelectorAll("[data-hero-visual]").forEach((el) => {
        heroTl.from(
          el,
          { scale: 0.84, autoAlpha: 0, duration: 1.05, ease: "power3.out" },
          0.12
        );
      });
      const heroTexts = rootEl.querySelectorAll("[hero-text]");
      if (heroTexts.length) {
        heroTl.from(
          heroTexts,
          { autoAlpha: 0, y: "1.25rem", duration: 0.55, stagger: 0.08, ease: "power3.out" },
          0.05
        );
      }
      const heroBtns = rootEl.querySelectorAll("[data-hero-button]");
      if (heroBtns.length) {
        heroTl.from(
          heroBtns,
          {
            scale: 0.9,
            autoAlpha: 0,
            duration: 0.5,
            stagger: { amount: 0.18 },
            ease: "power2.out",
          },
          0.24
        );
      }

      // 3. Subtle Decorative Hero Backdrop Scroll Parallax (bg-layer only per UX motion guidelines)
      const heroSection = rootEl.querySelector<HTMLElement>(".section_hero");
      const heroBg = rootEl.querySelector<HTMLElement>("[data-hero-bg]");
      if (heroSection && heroBg) {
        gsap.to(heroBg, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 4. 3D Hero Rings Continuous Rotation (calm 95s glide, slows smoothly on hover / pauses offscreen or focus)
      const ringEl = rootEl.querySelector<HTMLElement>("._3d");
      const ringTweens = gsap.utils.toArray<Element>("._3d .group", rootEl).map((el) => {
        const tw = gsap.to(el, {
          rotation: "-=360",
          duration: 95,
          ease: "none",
          repeat: -1,
        });
        ambientTweens.push(tw);
        return tw;
      });
      if (ringEl && ringTweens.length) {
        const slowDown = () => ringTweens.forEach((t) => gsap.to(t, { timeScale: 0.18, duration: 0.45 }));
        const resumeSpeed = () => ringTweens.forEach((t) => gsap.to(t, { timeScale: 1, duration: 0.45 }));
        ringEl.addEventListener("pointerenter", slowDown);
        ringEl.addEventListener("pointerleave", resumeSpeed);
        ringEl.addEventListener("focusin", slowDown);
        ringEl.addEventListener("focusout", resumeSpeed);

        const ringIo = new IntersectionObserver(
          (entries) => {
            const visible = entries[0]?.isIntersecting ?? true;
            ringTweens.forEach((t) => (visible && !document.hidden ? t.resume() : t.pause()));
          },
          { threshold: 0.01 }
        );
        ringIo.observe(ringEl);

        ringCleanups.push(() => {
          ringIo.disconnect();
          ringEl.removeEventListener("pointerenter", slowDown);
          ringEl.removeEventListener("pointerleave", resumeSpeed);
          ringEl.removeEventListener("focusin", slowDown);
          ringEl.removeEventListener("focusout", resumeSpeed);
        });
      }

      // 5. Partner & Dept Marquee Loop (calm ~46px/s reading pace, slows on hover, pauses offscreen)
      rootEl.querySelectorAll<HTMLElement>(".loop").forEach((el) => {
        const tracks = el.querySelectorAll<HTMLElement>(".loop_logos");
        if (tracks.length >= 2) {
          const trackWidth = tracks[0]?.offsetWidth || 3600;
          const duration = Math.max(60, trackWidth / 46);
          const marquee = gsap.to(el, { xPercent: -50, duration, ease: "none", repeat: -1 });
          ambientTweens.push(marquee);

          const slowMarquee = () => gsap.to(marquee, { timeScale: 0.25, duration: 0.4 });
          const resumeMarquee = () => gsap.to(marquee, { timeScale: 1, duration: 0.4 });
          el.addEventListener("pointerenter", slowMarquee);
          el.addEventListener("pointerleave", resumeMarquee);

          const loopIo = new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting ?? true;
              if (visible && !document.hidden) marquee.resume();
              else marquee.pause();
            },
            { threshold: 0.01 }
          );
          loopIo.observe(el);
          ringCleanups.push(() => {
            loopIo.disconnect();
            el.removeEventListener("pointerenter", slowMarquee);
            el.removeEventListener("pointerleave", resumeMarquee);
          });
        }
      });

      // 6. Title Inline Icons GPU Reveal (scale/opacity — zero layout width reflow)
      if (!window.matchMedia("(max-width: 767px)").matches) {
        rootEl.querySelectorAll(".title-wrap").forEach((wrap) => {
          const icons = wrap.querySelectorAll(".title-icon");
          if (icons.length) {
            const tl = gsap.from(icons, {
              scale: 0.35,
              opacity: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: "back.out(1.7)",
              clearProps: "opacity,transform",
              paused: true,
            });
            onRevealEnter(wrap, () => tl.play());
          }
        });
      }

      // 7. Stat numbers are driven by <NumberOdometer /> GPU rolling digits

      // 8. ScrollTrigger.batch Card Grids (About Bento, Services Overview, 23 Divisions, Packages, Collab Tiles)
      const batchReveal = (
        selector: string,
        opts: { stagger?: number; y?: number; scale?: number; duration?: number } = {}
      ) => {
        const items = gsap.utils.toArray<HTMLElement>(selector, rootEl);
        if (!items.length) return;
        const { stagger = 0.06, y = 24, scale = 0.97, duration = 0.55 } = opts;

        items.forEach((item) => {
          const rect = item.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.96) {
            gsap.set(item, { opacity: 0, y, scale });
          }
        });

        ScrollTrigger.batch(items, {
          start: "top 92%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration,
              stagger,
              ease: "power3.out",
              overwrite: true,
              clearProps: "opacity,transform",
            });
          },
        });
      };

      batchReveal("[data-about-card]", { stagger: 0.08, y: 26, scale: 0.96 });
      batchReveal("[data-service-card]", { stagger: 0.09, y: 24, scale: 0.97 });
      batchReveal("[data-collab-tile]", { stagger: 0.025, y: 14, scale: 0.97, duration: 0.38 });

      // 9. Bento Card Reveals (GPU scaleX progress bar, rows, bar chart, word stagger)
      rootEl.querySelectorAll('[data-anim="card-reveal"]').forEach((card) => {
        const tl = gsap.timeline({ paused: true });
        tl.from(card, {
          opacity: 0,
          scale: 0.94,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "opacity,transform",
        });

        const fades = card.querySelectorAll('[data-anim="fade-up"]');
        if (fades.length) {
          tl.from(
            fades,
            {
              opacity: 0,
              y: 10,
              duration: 0.4,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            "-=0.4"
          );
        }

        card.querySelectorAll<HTMLElement>('[data-anim="progress"]').forEach((p) => {
          const fill = p.firstElementChild as HTMLElement | null;
          if (fill) {
            gsap.set(fill, { scaleX: 0, transformOrigin: "left center" });
            tl.to(fill, { scaleX: 1, duration: 0.85, ease: "power2.inOut" }, "-=0.15");
          }
        });

        card.querySelectorAll('[data-anim="stagger-rows"]').forEach((rows) => {
          tl.from(
            gsap.utils.toArray(rows.children),
            {
              opacity: 0,
              x: 18,
              duration: 0.4,
              stagger: 0.09,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            "-=0.35"
          );
        });

        const barChart = card.querySelector('[data-anim="bar-grow"]');
        if (barChart) {
          const bars = barChart.querySelectorAll(".bcard_bar");
          bars.forEach((b) => gsap.set(b, { scaleY: 0, transformOrigin: "bottom center" }));
          const years = barChart.querySelectorAll(".bcard_text-year");
          tl.from(
            years,
            {
              opacity: 0,
              y: 6,
              duration: 0.25,
              stagger: 0.05,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            "-=0.3"
          );
          tl.to(
            bars,
            { scaleY: 1, duration: 0.6, stagger: 0.08, ease: "back.out(1.4)" },
            "-=0.1"
          );
        }

        card.querySelectorAll('[data-anim="stagger-text"]').forEach((st) => {
          tl.from(
            gsap.utils.toArray(st.children),
            {
              opacity: 0,
              y: 12,
              duration: 0.35,
              stagger: 0.08,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
            "-=0.35"
          );
        });

        onRevealEnter(card, () => tl.play());
      });

      // 10. Orbit Ring Reveal + Orbital Ticker Float
      rootEl.querySelectorAll<HTMLElement>('[data-anim="orbit-reveal"]').forEach((orbit) => {
        const tl = gsap.timeline({ paused: true });
        const rings = orbit.querySelectorAll(".ocard_ring");
        tl.from(orbit, { opacity: 0, duration: 0.25, clearProps: "opacity" });
        tl.from(
          rings,
          { scale: 0, opacity: 0, duration: 0.45, ease: "back.out(2)", clearProps: "opacity,transform" },
          "-=0.15"
        );
        const centerFade = orbit.querySelector('[data-anim="fade-up"]');
        if (centerFade) {
          tl.from(
            centerFade,
            { scale: 0, opacity: 0, duration: 0.45, ease: "back.out(2)", clearProps: "opacity,transform" },
            "-=0.4"
          );
        }
        const pills = orbit.querySelectorAll<HTMLElement>('[data-anim="pill-float"]');
        pills.forEach((pill) => {
          tl.from(
            pill,
            { opacity: 0, scale: 0.7, duration: 0.5, ease: "back.out(1.5)", clearProps: "opacity,transform" },
            "-=0.35"
          );
        });

        tl.call(() => {
          const orbitRect = orbit.getBoundingClientRect();
          const cx = orbitRect.left + orbitRect.width / 2;
          const cy = orbitRect.top + orbitRect.height / 2;
          const durations = [76, 92, 68];

          pills.forEach((pill, i) => {
            const pr = pill.getBoundingClientRect();
            const px = pr.left + pr.width / 2;
            const py = pr.top + pr.height / 2;
            const dx = px - cx;
            const dy = py - cy;
            const radius = Math.hypot(dx, dy);
            if (radius < 1) return;
            const startAngle = Math.atan2(dy, dx);
            const initX = Math.cos(startAngle) * radius;
            const initY = Math.sin(startAngle) * radius;
            const angularVel = (2 * Math.PI) / (durations[i] || 50);
            let theta = startAngle;

            const tick = () => {
              if (document.hidden) return;
              theta += (angularVel * gsap.ticker.deltaRatio(60)) / 60;
              gsap.set(pill, {
                x: Math.cos(theta) * radius - initX,
                y: Math.sin(theta) * radius - initY,
              });
            };
            gsap.ticker.add(tick);
            tickers.push(tick);
          });
        });

        onRevealEnter(orbit, () => tl.play());
      });

      // 11. Dual Pill Marquees Inside Bento Card 3
      const initMiniMarquee = (selector: string, dir: "left" | "right", speed: number) => {
        rootEl.querySelectorAll<HTMLElement>(selector).forEach((row) => {
          const items = gsap.utils.toArray<HTMLElement>(row.children);
          if (!items.length) return;
          const half = Math.floor(items.length / 2);
          const gap = parseFloat(getComputedStyle(row).gap || "0");
          let dist = 0;
          for (let i = 0; i < half; i++) {
            dist += items[i].offsetWidth + gap;
          }
          if (dist <= 0) return;
          const duration = dist / speed;
          if (dir === "left") {
            gsap.set(row, { x: 0 });
            const tw = gsap.to(row, {
              x: -dist,
              duration,
              ease: "none",
              repeat: -1,
              modifiers: { x: gsap.utils.unitize((v) => parseFloat(v) % dist) },
            });
            ambientTweens.push(tw);
          } else {
            gsap.set(row, { x: -dist });
            const tw = gsap.to(row, {
              x: 0,
              duration,
              ease: "none",
              repeat: -1,
              modifiers: { x: gsap.utils.unitize((v) => -dist + ((parseFloat(v) + dist) % dist)) },
            });
            ambientTweens.push(tw);
          }
        });
      };

      requestAnimationFrame(() => {
        initMiniMarquee('[data-anim="marquee-right"]', "left", 18);
        initMiniMarquee('[data-anim="marquee-left"]', "right", 18);
      });

      // 12. Section Headers, Eyebrows & Directional Reveals
      rootEl.querySelectorAll("[data-reveal]").forEach((el) => {
        const mode = el.getAttribute("data-reveal") || "up";
        const fromVars: gsap.TweenVars = {
          opacity: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "opacity,transform",
        };
        if (mode === "scale") {
          fromVars.scale = parseFloat(el.getAttribute("data-reveal-scale") || "0.95");
          fromVars.y = 18;
        } else if (mode === "right") {
          fromVars.x = 28;
        } else {
          fromVars.y = 24;
        }
        const tl = gsap.from(el, { ...fromVars, paused: true });
        onRevealEnter(el, () => tl.play());
      });

      rootEl.querySelectorAll("[data-stagger]").forEach((group) => {
        const children = gsap.utils.toArray<Element>(group.children);
        if (children.length) {
          const tl = gsap.from(children, {
            opacity: 0,
            y: 22,
            duration: 0.5,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "opacity,transform",
            paused: true,
          });
          onRevealEnter(group, () => tl.play());
        }
      });
    }, rootEl);

    // Responsive Swipers (Testimonials & Case Studies active always; Services/Expertise/Pricing active <= 991px)
    const initAlwaysSwiper = (sectionSelector: string) => {
      rootEl.querySelectorAll(sectionSelector).forEach((section) => {
        const swiperEl = section.querySelector<HTMLElement>(".swiper");
        if (!swiperEl) return;
        const instance = new Swiper(swiperEl, {
          modules: [Mousewheel, Keyboard],
          speed: reducedMotion ? 0 : 700,
          loop: false,
          slidesPerView: 1,
          spaceBetween: 16,
          mousewheel: { forceToAxis: true },
          keyboard: { enabled: true, onlyInViewport: true },
          breakpoints: {
            768: { slidesPerView: 2, spaceBetween: 24 },
            992: { slidesPerView: 3, spaceBetween: 24 },
          },
        });
        swipers.push(instance);

        const prevBtns = section.querySelectorAll(".slide_prev");
        const nextBtns = section.querySelectorAll(".slide_next");
        const onPrev = () => instance.slidePrev();
        const onNext = () => instance.slideNext();
        const onSlideChange = () => {
          if (sectionSelector === ".section_blog") {
            section.dispatchEvent(
              new CustomEvent("fuera:work-slide", {
                detail: { index: instance.activeIndex },
              })
            );
          }
        };
        instance.on("slideChange", onSlideChange);
        prevBtns.forEach((b) => b.addEventListener("click", onPrev));
        nextBtns.forEach((b) => b.addEventListener("click", onNext));

        mqCleanups.push(() => {
          instance.off("slideChange", onSlideChange);
          prevBtns.forEach((b) => b.removeEventListener("click", onPrev));
          nextBtns.forEach((b) => b.removeEventListener("click", onNext));
        });
      });
    };

    const initMobileSwiper = (
      sectionSelector: string,
      swiperSelector: string,
      arrowsSelector: string,
      tabletPerView: number
    ) => {
      const section = rootEl.querySelector(sectionSelector);
      if (!section) return;
      const swiperEl = section.querySelector<HTMLElement>(swiperSelector);
      if (!swiperEl) return;

      let instance: Swiper | null = null;
      const mq = window.matchMedia("(max-width: 991px)");

      const sync = () => {
        if (mq.matches && !instance) {
          instance = new Swiper(swiperEl, {
            modules: [Mousewheel, Keyboard],
            speed: reducedMotion ? 0 : 700,
            loop: false,
            slidesPerView: 1,
            spaceBetween: 16,
            mousewheel: { forceToAxis: true },
            keyboard: { enabled: true, onlyInViewport: true },
            breakpoints: {
              768: {
                slidesPerView: tabletPerView,
                spaceBetween: tabletPerView > 1 ? 24 : 16,
              },
            },
          });
        } else if (!mq.matches && instance) {
          instance.destroy(true, true);
          instance = null;
        }
      };

      const prevBtns = section.querySelectorAll(`${arrowsSelector} .slide_prev`);
      const nextBtns = section.querySelectorAll(`${arrowsSelector} .slide_next`);
      const onPrev = () => instance?.slidePrev();
      const onNext = () => instance?.slideNext();

      prevBtns.forEach((b) => b.addEventListener("click", onPrev));
      nextBtns.forEach((b) => b.addEventListener("click", onNext));
      mq.addEventListener("change", sync);
      sync();

      mqCleanups.push(() => {
        mq.removeEventListener("change", sync);
        prevBtns.forEach((b) => b.removeEventListener("click", onPrev));
        nextBtns.forEach((b) => b.removeEventListener("click", onNext));
        instance?.destroy(true, true);
      });
    };

    initAlwaysSwiper(".section_testimonials");
    initAlwaysSwiper(".section_blog");
    initMobileSwiper(".section_services", ".services_cards.swiper", ".is-services", 2);
    initMobileSwiper(".section_expertise", ".expertise_cards.swiper", ".is-expertise", 1);

    return () => {
      document.documentElement.classList.remove("agency-v2-active");
      window.clearTimeout(refreshTimer);
      window.removeEventListener("scroll", onScrollSafety);
      window.removeEventListener("resize", onScrollSafety);
      window.removeEventListener("load", onLoadRefresh);
      document.removeEventListener("visibilitychange", onVisibility);
      tickers.forEach((fn) => gsap.ticker.remove(fn));
      swipers.forEach((s) => s.destroy(true, true));
      mqCleanups.forEach((fn) => fn());
      ringCleanups.forEach((fn) => fn());
      ScrollTrigger.getAll().forEach((st) => st.kill());
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      data-surface-theme={darkSurface ? "dark" : "light"}
      className="agency-v2-root"
    >
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <div data-scroll-progress="" className="scroll-progress-bar" aria-hidden="true" />
      <div className="page-wrapper">
        <main id="main-content" tabIndex={-1} className="main-wrapper">
          <AgencyHeroAndNav
            onEnquire={handleEnquire}
            onScrollTo={handleScrollTo}
            onSelectDept={handleSelectDept}
            darkSurface={darkSurface}
            onToggleTheme={handleToggleDarkSurface}
            reducedMotion={reducedMotion}
          />
          <AgencyAboutAndLeadership />
          <AgencyServicesAndDivisions
            onEnquire={handleEnquire}
            activeTab={activeDeptTab}
            onTabChange={setActiveDeptTab}
            reducedMotion={reducedMotion}
          />
          <AgencyExpertiseBento />
          <AgencyTracksAndWork />
          <AgencyCTAAndFooter onEnquire={handleEnquire} onScrollTo={handleScrollTo} />
        </main>
      </div>

      <EnquiryModal
        open={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        initialScope={enquiryScope}
      />
    </div>
  );
}
