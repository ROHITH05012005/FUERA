import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";
import gsap from "gsap";
import { ArrowUpRight, ChevronLeft, Cpu, Layers, Megaphone, Pause, Play } from "lucide-react";
import { CheckmarkDraw, TextDecode } from "../ui/FueraMotionPrimitives";
import { useFueraToast } from "../ui/FueraToastStack";
import {
  MARKETING_SERVICES,
  OVERVIEW_PILLARS,
  TECH_SERVICES,
} from "../../data/fueraAgencyV2Data";

const SWIPE_SCOPE_ITEMS = [
  {
    key: "tech-ai",
    code: "01 // TECH SOLUTIONS",
    title: "AI Chatbots, ERP/CRM & Custom Apps",
    sub: "Swipe left to inspect or scope engineering",
    scope: "Department 01 — FUERA Tech Solutions",
    route: "/services/ai-intelligent-automation",
  },
  {
    key: "mktg-growth",
    code: "02 // DIGITAL MARKETING",
    title: "Websites, Technical SEO, Paid Ads & Reels",
    sub: "Swipe left to inspect or scope growth campaigns",
    scope: "Department 02 — FUERA Digital Marketing",
    route: "/services/seo-search-marketing",
  },
  {
    key: "unified-retainer",
    code: "01+02 // FULL SPECTRUM",
    title: "Unified Tech + Performance Marketing Stack",
    sub: "Swipe left to open custom integrated architecture",
    scope: "Both Departments (Full Spectrum Integration)",
    route: "/case-studies",
  },
];

export type DeptTab = "all" | "tech" | "marketing";
type DivisionItem =
  | (typeof TECH_SERVICES)[number]
  | (typeof MARKETING_SERVICES)[number];

interface AgencyServicesAndDivisionsProps {
  onEnquire: (scope?: string) => void;
  activeTab: DeptTab;
  onTabChange: (tab: DeptTab) => void;
  reducedMotion?: boolean;
}

function PillarIcon({ pillarKey }: { pillarKey: string }) {
  if (pillarKey === "tech") return <Cpu size={22} className="text-white" />;
  if (pillarKey === "marketing") return <Megaphone size={22} className="text-white" />;
  return <Layers size={22} className="text-white" />;
}

function DivisionCard({
  svc,
  cardClassName,
  onNavigate,
  onEnquire,
}: {
  svc: DivisionItem;
  cardClassName: string;
  onNavigate: (slug: string) => void;
  onEnquire: (scope?: string) => void;
}) {
  const IconComponent = svc.icon;
  const isTech = svc.dept === "tech";

  return (
    <div
      data-divisions-card=""
      className={`${cardClassName} rounded-xl bg-white p-5 flex flex-col justify-between gap-5 transition-[box-shadow,transform] duration-300 hover:shadow-md hover:-translate-y-0.5 border border-black/[0.06]`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                isTech ? "bg-[#131313] text-white" : "bg-[#e6002a] text-white"
              }`}
            >
              <IconComponent size={18} />
            </div>
            <span
              className="text-[11px] uppercase tracking-[0.12em] text-[#585858]"
              style={{ fontFamily: "'Geist Mono', monospace" }}
            >
              {isTech ? "01 TECH" : "02 MKTG"} • {svc.code}
            </span>
          </div>
          <span className="rounded-full bg-[#f2f2f2] px-2.5 py-1 text-[11px] font-medium text-[#131313]">
            {svc.metric}
          </span>
        </div>

        <h4 className="text-lg font-semibold text-[#131313] tracking-tight mb-2">
          {svc.title}
        </h4>
        <p className="text-sm text-[#585858] leading-relaxed mb-4">
          {svc.desc}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {svc.features.map((feat) => (
            <span
              key={feat}
              className="inline-block rounded-full bg-[#f2f2f2] px-2.5 py-1 text-[11px] font-medium text-[#363636]"
            >
              {feat}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate(svc.slug)}
          className="text-xs font-medium text-[#585858] hover:text-[#131313] transition-colors bg-transparent border-0 p-0 cursor-pointer"
        >
          Division Details →
        </button>
        <button
          type="button"
          onClick={() => onEnquire(svc.scope)}
          className="inline-flex items-center gap-1 rounded-full bg-[#131313] text-white px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] border-0 cursor-pointer hover:bg-[#e6002a] transition-colors"
          style={{ fontFamily: "'Geist Mono', monospace" }}
        >
          <span>Scope</span>
          <ArrowUpRight size={13} />
        </button>
      </div>
    </div>
  );
}

export default function AgencyServicesAndDivisions({
  onEnquire,
  activeTab,
  onTabChange,
  reducedMotion = false,
}: AgencyServicesAndDivisionsProps) {
  const navigate = useNavigate();
  const { pushToast } = useFueraToast();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const moverRef = useRef<HTMLDivElement | null>(null);
  const primaryStripRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [openSwipeKey, setOpenSwipeKey] = useState<string | null>(null);
  const [confirmedSwipeKey, setConfirmedSwipeKey] = useState<string | null>(null);
  const [activeDragOffsets, setActiveDragOffsets] = useState<Record<string, number>>({});
  const dragSuppressClickRef = useRef(false);
  const pauseReasonsRef = useRef({
    manual: false,
    hover: false,
    focus: false,
    offscreen: false,
    hidden: false,
    dragging: false,
  });

  const handleSwipeRowPointerDown = (
    key: string,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if ((e.target as HTMLElement | null)?.closest("button")) return;
    const startX = e.clientX;
    const startOffset = openSwipeKey === key ? -176 : 0;
    let moved = false;

    const onMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      const clamped = Math.max(-176, Math.min(0, startOffset + dx));
      setActiveDragOffsets((prev) => ({ ...prev, [key]: clamped }));
    };

    const onUp = (upEvent: PointerEvent) => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      const finalOffset = Math.max(-176, Math.min(0, startOffset + (upEvent.clientX - startX)));
      setActiveDragOffsets((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
      if (moved) {
        setOpenSwipeKey(finalOffset < -52 ? key : null);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
  };

  const syncPlayback = useCallback(() => {
    const shouldPause = Object.values(pauseReasonsRef.current).some(Boolean);
    if (tweenRef.current) {
      tweenRef.current.paused(shouldPause);
    }
  }, []);

  const setDuplicateInert = useCallback((el: HTMLDivElement | null) => {
    if (el) {
      el.setAttribute("inert", "");
    }
  }, []);

  const visibleDivisions = useMemo(
    () =>
      activeTab === "tech"
        ? TECH_SERVICES
        : activeTab === "marketing"
        ? MARKETING_SERVICES
        : [...TECH_SERVICES, ...MARKETING_SERVICES],
    [activeTab]
  );

  useEffect(() => {
    pauseReasonsRef.current.manual = isPaused;
    syncPlayback();
  }, [isPaused, syncPlayback]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const mover = moverRef.current;
    const primaryStrip = primaryStripRef.current;

    if (reducedMotion || !viewport || !mover || !primaryStrip) {
      if (tweenRef.current) {
        tweenRef.current.kill();
        tweenRef.current = null;
      }
      if (mover) {
        gsap.set(mover, { clearProps: "transform" });
      }
      return;
    }

    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }

    gsap.set(mover, { xPercent: 0 });
    const stripWidth = primaryStrip.getBoundingClientRect().width || visibleDivisions.length * 396;
    const duration = Math.max(20, stripWidth / 44);

    const tween = gsap.fromTo(
      mover,
      { xPercent: 0 },
      {
        xPercent: -50,
        duration,
        ease: "none",
        repeat: -1,
        force3D: true,
      }
    );
    tweenRef.current = tween;
    pauseReasonsRef.current.hidden = document.hidden;
    syncPlayback();

    const onPointerEnter = () => {
      pauseReasonsRef.current.hover = true;
      syncPlayback();
    };
    const onPointerLeave = () => {
      pauseReasonsRef.current.hover = false;
      syncPlayback();
    };
    const onFocusIn = () => {
      pauseReasonsRef.current.focus = true;
      syncPlayback();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!viewport.contains(event.relatedTarget as Node | null)) {
        pauseReasonsRef.current.focus = false;
        syncPlayback();
      }
    };
    const onVisibilityChange = () => {
      pauseReasonsRef.current.hidden = document.hidden;
      syncPlayback();
    };

    const onMarqueePointerDown = (downEvent: PointerEvent) => {
      if (downEvent.button !== 0 && downEvent.pointerType === "mouse") return;
      const startX = downEvent.clientX;
      const startProgress = tween.progress();
      let maxDelta = 0;

      pauseReasonsRef.current.dragging = true;
      syncPlayback();

      const onMove = (moveEvent: PointerEvent) => {
        const dx = moveEvent.clientX - startX;
        maxDelta = Math.max(maxDelta, Math.abs(dx));
        if (maxDelta > 6) {
          dragSuppressClickRef.current = true;
        }
        const deltaProgress = -dx / stripWidth;
        const wrapped = (((startProgress + deltaProgress) % 1) + 1) % 1;
        tween.progress(wrapped);
      };

      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        pauseReasonsRef.current.dragging = false;
        syncPlayback();
        if (maxDelta > 6) {
          window.setTimeout(() => {
            dragSuppressClickRef.current = false;
          }, 80);
        }
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      window.addEventListener("pointercancel", onUp, { passive: true });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          pauseReasonsRef.current.offscreen = !entry.isIntersecting;
          syncPlayback();
        });
      },
      { threshold: 0.01 }
    );

    observer.observe(viewport);
    viewport.addEventListener("pointerdown", onMarqueePointerDown, { passive: true });
    viewport.addEventListener("pointerenter", onPointerEnter);
    viewport.addEventListener("pointerleave", onPointerLeave);
    viewport.addEventListener("focusin", onFocusIn);
    viewport.addEventListener("focusout", onFocusOut);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      viewport.removeEventListener("pointerdown", onMarqueePointerDown);
      viewport.removeEventListener("pointerenter", onPointerEnter);
      viewport.removeEventListener("pointerleave", onPointerLeave);
      viewport.removeEventListener("focusin", onFocusIn);
      viewport.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      pauseReasonsRef.current.dragging = false;
      tween.kill();
      if (tweenRef.current === tween) {
        tweenRef.current = null;
      }
    };
  }, [activeTab, reducedMotion, visibleDivisions.length, syncPlayback]);

  return (
    <>
      {/* Section 04 — Expandable Services Overview Strip (100% FUERA Hardware & Dept Renders) */}
      <section id="services" className="section_services">
        <div className="padding-section-large" />
        <div className="padding-global">
          <div className="container-large">
            <div className="vertical-center">
              <div data-reveal="" className="tag">
                <div className="dot-square" />
                <TextDecode text="Services" durationMs={380} />
              </div>
              <div className="spacer-large" />
              <div data-reveal="" className="max-width-medium is-41rem">
                <h2 className="text-align-center">
                  FUERA Tech Solutions &amp; Digital Marketing
                </h2>
              </div>
              <div className="spacer-large" />
              <div data-reveal="" className="max-width-medium">
                <div className="text-base text-align-center text-color-secondary">
                  Two dedicated departments executing in-house — from custom AI, ERP/CRM &amp; Android engineering to SEO, Meta/Google Ads &amp; brand studio production.
                </div>
              </div>
              <div className="spacer-large" />
              <button
                type="button"
                data-reveal=""
                onClick={() => onEnquire("Both Departments (Full Spectrum Integration)")}
                className="button-arrow is-black"
              >
                <div className="button-arrow_wrap">
                  <div className="button-arrow_text">
                    <div className="text_button">Start Project</div>
                  </div>
                  <div className="button_container-arrow is-black">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 20 20" fill="none" className="icon-1x1-main">
                      <path d="M13.0457 8.13128L5.8733 15.3037L4.69479 14.1252L11.8672 6.95277L5.54568 6.95277L5.54568 5.28636H14.7121V14.4528L13.0457 14.4528V8.13128Z" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="button-arrow_bg is-black" />
                </div>
              </button>
            </div>

            <div className="spacer-section-medium" />

            <div className="services_cards swiper">
              <div className="service_cards-wrapper swiper-wrapper">
                {OVERVIEW_PILLARS.map((card) => (
                  <div
                    key={card.key}
                    data-service-card=""
                    className={`service_card ${card.variantClass} swiper-slide`}
                  >
                    <div role="list" className="service_list">
                      <div role="listitem" className="services_card">
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() => onEnquire(card.scope)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              onEnquire(card.scope);
                            }
                          }}
                          className="service_container cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6002a]"
                        >
                          <div className="service_content">
                            <div className="container-icon bg-green">
                              <PillarIcon pillarKey={card.key} />
                            </div>
                            <div>
                              <div
                                className="text-[11px] uppercase tracking-[0.12em] text-[#525252] mb-1.5"
                                style={{ fontFamily: "'Geist Mono', monospace" }}
                              >
                                {card.tag}
                              </div>
                              <h3 className="text-xl text-[#131313]">{card.title}</h3>
                              <div className="spacer-xsmall" />
                              <div className="text-base text-color-secondary">
                                {card.desc}
                              </div>
                            </div>
                          </div>
                          <div className={`service_img ${card.imgClass} bg-black border border-white/10`}>
                            <img
                              src={card.imageSrc}
                              loading="lazy"
                              decoding="async"
                              alt={card.title}
                              className="w-full h-full object-contain p-4 sm:p-5"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="arrows_wrap is-services">
              <button type="button" aria-label="Previous service" className="arrow_container slide_prev border-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                  <path d="M7.828 13.0007L20 13.0007L20 11.0007L7.828 11.0007L13.192 5.63666L11.778 4.22266L4 12.0007L11.778 19.7787L13.192 18.3647L7.828 13.0007Z" fill="currentColor" />
                </svg>
              </button>
              <button type="button" aria-label="Next service" className="arrow_container slide_next border-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                  <path d="M16.172 13.0007L4 13.0007L4 11.0007L16.172 11.0007L10.808 5.63666L12.222 4.22266L20 12.0007L12.222 19.7787L10.808 18.3647L16.172 13.0007Z" fill="currentColor" />
                </svg>
              </button>
            </div>

            {/* Interactive Swipe Actions Bar */}
            <div data-swipe-actions="" className="mt-8 rounded-2xl bg-[#f2f2f2] p-4 sm:p-5 border border-black/[0.06]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="tag">
                  <div className="dot-square" />
                  <TextDecode text="Swipe Actions • Quick Scope" durationMs={440} />
                </div>
                <span
                  className="text-[11px] uppercase tracking-[0.12em] text-[#585858]"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  <TextDecode text="← Drag or click Swipe to reveal actions" durationMs={480} />
                </span>
              </div>

              <div className="space-y-2.5">
                {SWIPE_SCOPE_ITEMS.map((item) => {
                  const isOpen = openSwipeKey === item.key;
                  const dragX = activeDragOffsets[item.key];
                  const tx = dragX !== undefined ? dragX : isOpen ? -176 : 0;
                  const isConfirmed = confirmedSwipeKey === item.key;

                  return (
                    <div
                      key={item.key}
                      className="relative overflow-hidden rounded-xl border border-black/[0.08] bg-[#131313]"
                    >
                      {/* Revealed Actions Underlay */}
                      <div className="absolute inset-y-0 right-0 flex items-center gap-1.5 pr-2.5 pl-4 z-0">
                        <button
                          type="button"
                          onClick={() => navigate(item.route)}
                          tabIndex={isOpen ? 0 : -1}
                          className="rounded-lg bg-white/15 hover:bg-white/25 text-white px-3 py-2 text-[11px] font-medium uppercase tracking-[0.08em] border-0 cursor-pointer transition-colors"
                          style={{ fontFamily: "'Geist Mono', monospace" }}
                        >
                          Inspect
                        </button>
                        <button
                          type="button"
                          tabIndex={isOpen ? 0 : -1}
                          onClick={() => {
                            setConfirmedSwipeKey(item.key);
                            pushToast({
                              tag: "SWIPE ACTION",
                              title: "Scope prepared for proposal",
                              detail: item.title,
                            });
                            onEnquire(item.scope);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#e6002a] hover:bg-[#c40024] text-white px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] border-0 cursor-pointer transition-colors"
                          style={{ fontFamily: "'Geist Mono', monospace" }}
                        >
                          <span>Scope</span>
                          <ArrowUpRight size={13} />
                        </button>
                      </div>

                      {/* Draggable Foreground Row */}
                      <div
                        onPointerDown={(e) => handleSwipeRowPointerDown(item.key, e)}
                        style={{
                          transform: `translate3d(${tx}px, 0, 0)`,
                          transition:
                            dragX === undefined
                              ? "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)"
                              : "none",
                        }}
                        className="relative z-10 bg-white px-4 py-3.5 flex items-center justify-between gap-4 select-none cursor-grab active:cursor-grabbing"
                      >
                        <div className="min-w-0">
                          <div
                            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#e6002a]"
                            style={{ fontFamily: "'Geist Mono', monospace" }}
                          >
                            {item.code}
                          </div>
                          <div className="text-sm sm:text-base font-semibold text-[#131313] tracking-tight truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-[#585858] truncate">{item.sub}</div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isConfirmed && (
                            <span
                              className="inline-flex items-center gap-1 rounded-full bg-[#e6002a]/10 text-[#e6002a] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]"
                              style={{ fontFamily: "'Geist Mono', monospace" }}
                            >
                              <CheckmarkDraw size={14} /> Scoped
                            </span>
                          )}
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-label={isOpen ? `Close swipe actions for ${item.title}` : `Reveal swipe actions for ${item.title}`}
                            onClick={() => setOpenSwipeKey(isOpen ? null : item.key)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#f2f2f2] hover:bg-[#131313] hover:text-white text-[#131313] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] border-0 cursor-pointer transition-colors"
                            style={{ fontFamily: "'Geist Mono', monospace" }}
                          >
                            <ChevronLeft
                              size={13}
                              className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                            />
                            <span>{isOpen ? "Close" : "Swipe"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 9 Tech Solutions + 14 Digital Marketing Divisions Directory */}
      <section id="divisions" className="pt-20">
        <div className="padding-global">
          <div className="container-large">
            <div className="rounded-[1.5rem] bg-[#f2f2f2] p-4 sm:p-6 lg:p-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                <div>
                  <div className="tag mb-3">
                    <div className="dot-square" />
                    <TextDecode
                      key={activeTab}
                      triggerKey={activeTab}
                      text={
                        activeTab === "tech"
                          ? "01 Tech Solutions • 9 Active Divisions"
                          : activeTab === "marketing"
                          ? "02 Digital Marketing • 14 Active Divisions"
                          : "Full Capability Architecture • 23 Divisions"
                      }
                      durationMs={420}
                    />
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#131313]">
                    Explore FUERA Tech Solutions &amp; Digital Marketing
                  </h3>
                </div>

                {/* Department Filter Tabs & Drag-Left Marquee Controls */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-[#e6e6e6] p-1.5"
                    role="tablist"
                    aria-label="Filter FUERA divisions by department"
                  >
                    {[
                      { id: "all" as const, label: "All Divisions (23)" },
                      { id: "tech" as const, label: "01 Tech Solutions (9)" },
                      { id: "marketing" as const, label: "02 Digital Marketing (14)" },
                    ].map((tab) => {
                      const active = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            onTabChange(tab.id);
                            pushToast({
                              tag: "DIVISIONS FILTER",
                              title: tab.label,
                              detail: "Showing active FUERA tracks",
                            });
                          }}
                          className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] transition-colors cursor-pointer border-0 ${
                            active
                              ? "bg-[#e6002a] text-white shadow-sm"
                              : "bg-transparent text-[#585858] hover:text-[#131313]"
                          }`}
                          style={{ fontFamily: "'Geist Mono', monospace" }}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {!reducedMotion && (
                    <>
                      <span
                        className="hidden xl:inline-flex items-center rounded-full bg-white/80 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.1em] text-[#585858]"
                        style={{ fontFamily: "'Geist Mono', monospace" }}
                      >
                        <TextDecode text="← Drag Left" durationMs={360} />
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setIsPaused((prev) => {
                            const next = !prev;
                            pushToast({
                              tag: "MARQUEE STATE",
                              title: next ? "Divisions marquee paused" : "Divisions marquee playing",
                            });
                            return next;
                          });
                        }}
                        aria-pressed={isPaused}
                        aria-label={isPaused ? "Play division showcase" : "Pause division showcase"}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#e6e6e6] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[#131313] hover:bg-[#131313] hover:text-white transition-colors cursor-pointer border-0"
                        style={{ fontFamily: "'Geist Mono', monospace" }}
                      >
                        {isPaused ? (
                          <Play size={13} aria-hidden="true" />
                        ) : (
                          <Pause size={13} aria-hidden="true" />
                        )}
                        <span>{isPaused ? "Play" : "Pause"}</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {reducedMotion ? (
                <div
                  data-divisions-grid=""
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {visibleDivisions.map((svc) => (
                    <DivisionCard
                      key={`${svc.dept}-${svc.id}`}
                      svc={svc}
                      cardClassName="w-full"
                      onNavigate={navigate}
                      onEnquire={onEnquire}
                    />
                  ))}
                </div>
              ) : (
                <div
                  ref={viewportRef}
                  data-divisions-viewport=""
                  onClickCapture={(e) => {
                    if (dragSuppressClickRef.current) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                  className="relative -mx-4 sm:-mx-6 lg:-mx-8 overflow-hidden py-1 cursor-grab active:cursor-grabbing"
                >
                  <div
                    aria-hidden="true"
                    className="divisions-fade-left pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-12"
                  />
                  <div
                    aria-hidden="true"
                    className="divisions-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-12"
                  />

                  <div
                    ref={moverRef}
                    data-divisions-mover=""
                    className="flex w-max items-stretch will-change-transform"
                  >
                    {[0, 1].map((dup) => (
                      <div
                        key={dup}
                        ref={dup === 0 ? primaryStripRef : setDuplicateInert}
                        aria-hidden={dup === 1 ? "true" : undefined}
                        data-divisions-strip={dup}
                        className="flex items-stretch gap-4 pr-4 shrink-0"
                      >
                        {visibleDivisions.map((svc) => (
                          <DivisionCard
                            key={`${dup}-${svc.dept}-${svc.id}`}
                            svc={svc}
                            cardClassName="w-[290px] sm:w-[340px] lg:w-[380px] shrink-0"
                            onNavigate={navigate}
                            onEnquire={onEnquire}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="padding-section-large" />
      </section>
    </>
  );
}
