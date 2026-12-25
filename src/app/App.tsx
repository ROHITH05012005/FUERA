import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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

  const handleSelectDept = useCallback((dept: "tech" | "marketing") => {
    setActiveDeptTab(dept);
    const el = document.getElementById("divisions");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const reducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const handleEnquire = useCallback((scope?: string) => {
    setEnquiryScope(scope || "Both Departments (Full Spectrum Integration)");
    setEnquiryModalOpen(true);
  }, []);

  const handleScrollTo = useCallback((id: string) => {
    const cleanId = id.replace(/^#/, "");
    const el = document.getElementById(cleanId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove("dark", "litho-active");
    document.documentElement.classList.add("agency-v2-active");

    const rootEl = rootRef.current;
    if (!rootEl) return;

    const tickers: Array<() => void> = [];
    const swipers: Swiper[] = [];
    const mqCleanups: Array<() => void> = [];
    const pendingScrollChecks: Array<() => void> = [];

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
        start: "top 95%",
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
    }, 600);
    const onLoadRefresh = () => {
      ScrollTrigger.refresh();
      onScrollSafety();
    };
    window.addEventListener("load", onLoadRefresh);

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          "[data-anim], [hero-text], [data-hero-bg], [data-hero-visual], [data-hero-wrap], [data-hero-button], [data-stagger] > *, [data-reveal]",
          { clearProps: "all", autoAlpha: 1, opacity: 1 }
        );
        return;
      }

      // Hero Entrance Timeline
      const heroTl = gsap.timeline();
      rootEl.querySelectorAll("[data-hero-wrap]").forEach((el) => {
        heroTl.from(el, { scale: 1.08, duration: 1, ease: "power1.out" }, 0);
      });
      rootEl.querySelectorAll("[data-hero-bg]").forEach((el) => {
        heroTl.from(el, { scale: 1.18, duration: 1.5, ease: "power1.inOut" }, 0);
      });
      rootEl.querySelectorAll("[data-hero-visual]").forEach((el) => {
        heroTl.from(
          el,
          { scale: 0, autoAlpha: 0, duration: 1.25, ease: "back.out(1.7)" },
          0
        );
      });
      const heroTexts = rootEl.querySelectorAll("[hero-text]");
      if (heroTexts.length) {
        heroTl.from(
          heroTexts,
          { autoAlpha: 0, y: "1.5rem", duration: 0.6, stagger: 0.1, ease: "power2.out" },
          0
        );
      }
      const heroBtns = rootEl.querySelectorAll("[data-hero-button]");
      if (heroBtns.length) {
        heroTl.from(
          heroBtns,
          {
            scale: 0,
            autoAlpha: 0,
            duration: 0.6,
            stagger: { amount: 0.25 },
            ease: "power2.out",
          },
          0.3
        );
      }

      // 3D Hero Rings Continuous Rotation
      gsap.utils.toArray<Element>("._3d .group", rootEl).forEach((el) => {
        gsap.to(el, {
          rotation: "-=360",
          duration: 40,
          ease: "none",
          repeat: -1,
        });
      });

      // Partner & Dept Marquee Loop
      rootEl.querySelectorAll(".loop").forEach((el) => {
        if (el.querySelectorAll(".loop_logos").length >= 2) {
          gsap.to(el, { xPercent: -50, duration: 24, ease: "none", repeat: -1 });
        }
      });

      // Title Inline Icons Width Wipe
      if (!window.matchMedia("(max-width: 767px)").matches) {
        rootEl.querySelectorAll(".title-wrap").forEach((wrap) => {
          const icons = wrap.querySelectorAll(".title-icon");
          if (icons.length) {
            const tl = gsap.from(icons, {
              width: 0,
              duration: 1,
              ease: "power3.out",
              paused: true,
            });
            onRevealEnter(wrap, () => tl.play());
          }
        });
      }

      // Number Count-Up Elements
      rootEl
        .querySelectorAll("[fs-numbercount-element='number'], [fs-numbercount-end]")
        .forEach((el) => {
          const endVal = parseFloat(
            el.getAttribute("fs-numbercount-end") || el.textContent || "0"
          );
          const startVal = parseFloat(
            el.getAttribute("fs-numbercount-start") || "0"
          );
          const dur =
            parseFloat(el.getAttribute("fs-numbercount-duration") || "1200") / 1000;
          if (Number.isNaN(endVal)) return;

          const obj = { v: startVal };
          const update = () => {
            el.textContent = Math.round(obj.v).toLocaleString("en-US");
          };
          update();
          onRevealEnter(el, () => {
            gsap.to(obj, { v: endVal, duration: dur, ease: "power1.out", onUpdate: update });
          });
        });

      // Bento Card Reveals (progress bars, rows, bar chart, word stagger)
      rootEl.querySelectorAll('[data-anim="card-reveal"]').forEach((card) => {
        const tl = gsap.timeline({ paused: true });
        tl.from(card, { opacity: 0, scale: 0.92, duration: 0.55, ease: "power3.out", clearProps: "opacity,transform" });

        const fades = card.querySelectorAll('[data-anim="fade-up"]');
        if (fades.length) {
          tl.from(
            fades,
            { opacity: 0, y: 10, duration: 0.4, stagger: 0.1, ease: "power2.out", clearProps: "opacity,transform" },
            "-=0.4"
          );
        }

        card.querySelectorAll<HTMLElement>('[data-anim="progress"]').forEach((p) => {
          const fill = p.firstElementChild as HTMLElement | null;
          if (fill) {
            const targetW = fill.style.width || "78%";
            gsap.set(fill, { width: "0%" });
            tl.to(fill, { width: targetW, duration: 0.9, ease: "power2.inOut" }, "-=0.15");
          }
        });

        card.querySelectorAll('[data-anim="stagger-rows"]').forEach((rows) => {
          tl.from(
            gsap.utils.toArray(rows.children),
            { opacity: 0, x: 20, duration: 0.4, stagger: 0.1, ease: "power2.out", clearProps: "opacity,transform" },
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
            { opacity: 0, y: 6, duration: 0.25, stagger: 0.05, ease: "power2.out", clearProps: "opacity,transform" },
            "-=0.3"
          );
          tl.to(
            bars,
            { scaleY: 1, duration: 0.6, stagger: 0.09, ease: "back.out(1.4)" },
            "-=0.1"
          );
        }

        card.querySelectorAll('[data-anim="stagger-text"]').forEach((st) => {
          tl.from(
            gsap.utils.toArray(st.children),
            { opacity: 0, y: 12, duration: 0.35, stagger: 0.09, ease: "power2.out", clearProps: "opacity,transform" },
            "-=0.35"
          );
        });

        onRevealEnter(card, () => tl.play());
      });

      // Orbit Ring Reveal + Orbital Ticker Float
      rootEl.querySelectorAll<HTMLElement>('[data-anim="orbit-reveal"]').forEach((orbit) => {
        const tl = gsap.timeline({ paused: true });
        const rings = orbit.querySelectorAll(".ocard_ring");
        tl.from(orbit, { opacity: 0, duration: 0.25, clearProps: "opacity" });
        tl.from(rings, { scale: 0, opacity: 0, duration: 0.45, ease: "back.out(2)", clearProps: "opacity,transform" }, "-=0.15");
        const centerFade = orbit.querySelector('[data-anim="fade-up"]');
        if (centerFade) {
          tl.from(centerFade, { scale: 0, opacity: 0, duration: 0.45, ease: "back.out(2)", clearProps: "opacity,transform" }, "-=0.4");
        }
        const pills = orbit.querySelectorAll<HTMLElement>('[data-anim="pill-float"]');
        pills.forEach((pill) => {
          tl.from(pill, { opacity: 0, scale: 0.7, duration: 0.5, ease: "back.out(1.5)", clearProps: "opacity,transform" }, "-=0.35");
        });

        tl.call(() => {
          const orbitRect = orbit.getBoundingClientRect();
          const cx = orbitRect.left + orbitRect.width / 2;
          const cy = orbitRect.top + orbitRect.height / 2;
          const durations = [48, 58, 42];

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

      // Dual Pill Marquees Inside Bento Card 3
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
            gsap.to(row, {
              x: -dist,
              duration,
              ease: "none",
              repeat: -1,
              modifiers: { x: gsap.utils.unitize((v) => parseFloat(v) % dist) },
            });
          } else {
            gsap.set(row, { x: -dist });
            gsap.to(row, {
              x: 0,
              duration,
              ease: "none",
              repeat: -1,
              modifiers: { x: gsap.utils.unitize((v) => -dist + ((parseFloat(v) + dist) % dist)) },
            });
          }
        });
      };

      requestAnimationFrame(() => {
        initMiniMarquee('[data-anim="marquee-right"]', "left", 32);
        initMiniMarquee('[data-anim="marquee-left"]', "right", 32);
      });

      // Section Reveal & Stagger Animations
      rootEl.querySelectorAll("[data-reveal]").forEach((el) => {
        const mode = el.getAttribute("data-reveal") || "up";
        const fromVars: gsap.TweenVars = {
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "opacity,transform",
        };
        if (mode === "scale") {
          fromVars.scale = parseFloat(el.getAttribute("data-reveal-scale") || "0.94");
        } else if (mode === "right") {
          fromVars.x = "3.5rem";
        } else {
          fromVars.y = 32;
        }
        const tl = gsap.from(el, { ...fromVars, paused: true });
        onRevealEnter(el, () => tl.play());
      });

      rootEl.querySelectorAll("[data-stagger]").forEach((group) => {
        const children = gsap.utils.toArray<Element>(group.children);
        if (children.length) {
          const tl = gsap.from(children, {
            opacity: 0,
            y: 24,
            duration: 0.55,
            stagger: 0.08,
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
          speed: 700,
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
        prevBtns.forEach((b) => b.addEventListener("click", onPrev));
        nextBtns.forEach((b) => b.addEventListener("click", onNext));

        mqCleanups.push(() => {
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
            speed: 700,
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
    initMobileSwiper(".section_pricing", ".pricing_cards.swiper", ".is-pricing", 2);

    return () => {
      document.documentElement.classList.remove("agency-v2-active");
      window.clearTimeout(refreshTimer);
      window.removeEventListener("scroll", onScrollSafety);
      window.removeEventListener("resize", onScrollSafety);
      window.removeEventListener("load", onLoadRefresh);
      tickers.forEach((fn) => gsap.ticker.remove(fn));
      swipers.forEach((s) => s.destroy(true, true));
      mqCleanups.forEach((fn) => fn());
      ScrollTrigger.getAll().forEach((st) => st.kill());
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="agency-v2-root">
      <div className="page-wrapper">
        <main className="main-wrapper">
          <AgencyHeroAndNav
            onEnquire={handleEnquire}
            onScrollTo={handleScrollTo}
            onSelectDept={handleSelectDept}
          />
          <AgencyAboutAndLeadership />
          <AgencyServicesAndDivisions
            onEnquire={handleEnquire}
            activeTab={activeDeptTab}
            onTabChange={setActiveDeptTab}
          />
          <AgencyExpertiseBento />
          <AgencyTracksAndWork onEnquire={handleEnquire} />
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
