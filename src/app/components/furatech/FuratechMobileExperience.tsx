import * as React from "react";
import { ArrowRight, CheckCircle2, Mail, ArrowUpRight, Layers } from "lucide-react";
import { useNavigate } from "react-router";
import {
  SCENES,
  makeTrack,
  makeSpine,
  createDragon,
  bodyFrame,
  poseHead,
  poseLeg,
  gripAt,
  headUnit,
  tongueAt,
  camDist,
  trackAt,
  gripBoxes,
  styleSpec,
  parseHex,
  lerp,
  smooth,
  clamp01,
  headArc,
  R_BODY,
  SCENE_W,
  SCENE_H,
  DRIFT,
  DEFAULT_SKIN,
  EYE,
  DROP_HOME,
  type HeadPose,
  type LegPose,
  type Pt,
  type SpecimenStyle,
} from "../ui/dragon-type-specimen";
import {
  FURATECH_CHAPTERS,
  FURATECH_SERVICES,
  FURATECH_CAPABILITIES,
  FURATECH_SOLUTIONS,
  INNOVATION_SYSTEM,
  VISION_PILLARS,
} from "./furatechData";
import { FuratechParticles } from "./FuratechParticles";
import { FuratechWebGLFallback } from "./FuratechWebGLFallback";
import fueraTechLogo from "@/imports/fuera-tech-solutions-logo.png";

interface FuratechMobileExperienceProps {
  reducedMotion: boolean;
  styleMode: SpecimenStyle;
  onChangeStyle: (s: SpecimenStyle) => void;
  onStartProject: (scope?: string) => void;
  onContact: () => void;
}

const MOBILE_REST = [0.02, 1.5 / 7, 2.5 / 7, 3.5 / 7, 4.5 / 7, 5.5 / 7, 0.965];

/**
 * Thoughtfully adapted portrait/mobile layout for FUraTech Solutions.
 * Uses a single GPU-guarded sticky WebGL2 stage behind crisp scrollable editorial chapters
 * so typography, touch targets, and 3D lighting stay legible without shrunken landscape bars.
 */
export const FuratechMobileExperience: React.FC<FuratechMobileExperienceProps> = ({
  reducedMotion,
  styleMode,
  onChangeStyle,
  onStartProject,
  onContact,
}) => {
  const navigate = useNavigate();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const glRef = React.useRef<HTMLCanvasElement | null>(null);
  const frontRef = React.useRef<HTMLCanvasElement | null>(null);
  const pointerRef = React.useRef<{ x: number; y: number } | null>(null);
  const snapAtRef = React.useRef(-1e9);
  const activeChapterRef = React.useRef(0);

  const [activeChapter, setActiveChapter] = React.useState(0);
  const [webglReady, setWebglReady] = React.useState(true);
  const [selectedServiceId, setSelectedServiceId] = React.useState(FURATECH_SERVICES[0].id);
  const [gen, setGen] = React.useState(0);

  const tracks = React.useMemo(() => SCENES.map((s) => makeTrack(s)), []);
  const rgb = React.useMemo(() => {
    const skin = parseHex("#484d5e") ?? DEFAULT_SKIN;
    return {
      bg: parseHex("#080808") ?? [8, 8, 8],
      night: parseHex("#111111") ?? [17, 17, 17],
      alb: skin.map((v, k) => v / DEFAULT_SKIN[k]),
      eye: parseHex("#C90024") ?? [201, 0, 36],
      rim: [0.92, 0.04, 0.18],
    };
  }, []);

  const weight = styleSpec(styleMode).weight;
  const boxes = React.useMemo(() => gripBoxes("FUERA", weight), [weight]);
  const cfgRef = React.useRef({ reducedMotion, rgb, boxes });
  cfgRef.current = { reducedMotion, rgb, boxes };

  // Track which chapter section is currently centered in viewport
  React.useEffect(() => {
    const sections = FURATECH_CHAPTERS.map((c) => document.getElementById(`mobile-${c.id}`)).filter(
      Boolean
    ) as HTMLElement[];
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        let bestIdx = activeChapterRef.current;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= bestRatio) {
            const idx = Number(entry.target.getAttribute("data-chapter-idx"));
            if (!Number.isNaN(idx)) {
              bestRatio = entry.intersectionRatio;
              bestIdx = idx;
            }
          }
        }
        if (bestRatio > 0 && bestIdx !== activeChapterRef.current) {
          activeChapterRef.current = bestIdx;
          setActiveChapter(bestIdx);
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Single mobile-adapted WebGL2 instance smoothly interpolating between active chapters
  React.useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const glc = glRef.current;
    const over = frontRef.current;
    if (!root || !stage || !glc || !over) return;

    const dragon = createDragon(glc, over);
    if (!dragon) {
      setWebglReady(false);
      return;
    }
    setWebglReady(true);

    const P = makeSpine(dragon.samples);
    const legs: LegPose[] = [];
    let p = MOBILE_REST[activeChapterRef.current];
    let look = 0;
    let glint = 0.5;
    let lids = 0;
    let raf = 0;
    let visible = true;
    let nextBlink = performance.now() + 2400;
    const pose: HeadPose = {
      place: new Float32Array(16),
      jaw: new Float32Array(16),
      tongue: new Float32Array(16),
      stretch: [1, 1, 1],
      open: false,
    };
    const size = { w: 1, h: 1, dpr: 1 };

    const measure = () => {
      const r = stage.getBoundingClientRect();
      size.w = Math.max(1, r.width);
      size.h = Math.max(1, r.height);
      size.dpr = Math.min(1.5, window.devicePixelRatio || 1);
      dragon.resize(size.w, size.h, size.dpr);
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(root);

    function tick(now: number) {
      raf = 0;
      if (!visible) return;
      const c = cfgRef.current;
      const goal = MOBILE_REST[activeChapterRef.current] ?? 0.02;
      p = c.reducedMotion ? goal : p + (goal - p) * 0.08;
      if (Math.abs(goal - p) < 0.0005) p = goal;

      const time = c.reducedMotion ? 0 : now / 1000;
      // Adapted zoom scale for portrait viewports so the 3D subject has presence instead of shrinking
      const scale = Math.max(0.38, Math.min(0.74, size.w / 960));
      const vx = SCENE_W / 2 - size.w / 2 / scale;
      const vy = SCENE_H / 2 - size.h / 2 / scale;
      const chapterIdx = activeChapterRef.current;
      const t = 0.5; // Hold settled theatrical framing for each mobile section

      const page =
        chapterIdx === 4
          ? c.rgb.night.map((v) => v / 255)
          : c.rgb.bg.map((v) => v / 255);
      const eye = c.rgb.eye.map((v) => v / 255);

      const r = stage!.getBoundingClientRect();
      const ptr: Pt | null = pointerRef.current
        ? [(pointerRef.current.x - r.left) / scale + vx, (pointerRef.current.y - r.top) / scale + vy]
        : null;

      let blink = 0;
      if (!c.reducedMotion) {
        const since = now - nextBlink;
        if (since > 0) blink = since < 80 ? since / 80 : since < 200 ? 1 - (since - 80) / 120 : 0;
        if (since > 200) nextBlink = now + 2600 + Math.random() * 3400;
      }
      const sinceSnap = now - snapAtRef.current;
      const snap = c.reducedMotion
        ? 0
        : sinceSnap < 110
          ? sinceSnap / 110
          : Math.max(0, 1 - (sinceSnap - 110) / 520);

      let drew = false;
      if (chapterIdx === 1) {
        const focus = c.reducedMotion ? null : ptr;
        const wantG = focus ? clamp01((focus[0] - 650) / 300) : 0.5 + 0.3 * Math.sin(time * 0.5);
        const near = focus ? 1 - smooth(120, 420, Math.hypot(focus[0] - EYE.x, focus[1] - EYE.y)) : 0;
        glint = c.reducedMotion ? 0.5 : lerp(glint, wantG, 0.1);
        lids = c.reducedMotion ? 0 : lerp(lids, near, 0.1);
        dragon.drawEye({
          vw: size.w / scale,
          vh: size.h / scale,
          bg: page,
          alb: c.rgb.alb,
          rim: c.rgb.rim,
          tech: 1,
          key: 0.95,
          dust: 0,
          reveal: 1,
          shut: 0.08 + blink * 0.9 + 0.35 * lids,
          glint,
          eye,
        });
        drew = true;
      } else {
        const si = SCENES.findIndex((s) => s.chapter === chapterIdx);
        if (si >= 0) {
          const scene = SCENES[si];
          const tr = tracks[si];
          const a = tr.restArc + DRIFT * 0.35 + snap * 45;
          const most = scene.look ?? 0.2;
          let want = Math.sin(time * 0.7) * most * 0.5;
          if (!c.reducedMotion && ptr) {
            const [hx, hy, htx, hty] = trackAt(tr, a);
            const ang = Math.atan2(ptr[1] - hy, ptr[0] - hx) - Math.atan2(hty, htx);
            want = Math.atan2(Math.sin(ang), Math.cos(ang)) * 0.7;
          }
          look = c.reducedMotion ? 0 : lerp(look, Math.max(-most, Math.min(most, want)), 0.08);
          const D = camDist(size.h / scale);
          bodyFrame(P, tr, a, time, c.reducedMotion, scene, look, D);
          poseHead(
            P,
            scene,
            headUnit(scene),
            1,
            look,
            scene.jaw + snap * 0.55,
            tongueAt(scene.tongue, time),
            pose
          );
          const sl = scene.legs ?? [];
          legs.length = sl.length;
          const blobPt: Pt = [DROP_HOME[0], DROP_HOME[1]];
          for (let l = 0; l < sl.length; l++) {
            const L = sl[l];
            const goal = gripAt(L, c.boxes, blobPt);
            legs[l] ??= {} as LegPose;
            poseLeg(P, L, l, scene, tr, a, 1, D, goal, L.curl, legs[l]);
          }
          dragon.draw(P, {
            vw: size.w / scale,
            vh: size.h / scale,
            bg: page,
            alb: c.rgb.alb,
            rim: c.rgb.rim,
            tech: 1,
            key: chapterIdx === 4 ? 0.88 : 1,
            dust: scene.dust ?? 0.35,
            zoom: scene.scale ?? 1,
            scene: si,
            head: pose,
            blink,
            eye,
            mouth: page.map((v, k) => lerp(v, eye[k], 0.22)),
            legs,
          });
          drew = true;
        }
      }

      if (!drew) dragon.clear();
      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);

    const lost = (e: Event) => e.preventDefault();
    const restored = () => setGen((g) => g + 1);
    for (const c of [glc, over]) {
      c.addEventListener("webglcontextlost", lost);
      c.addEventListener("webglcontextrestored", restored);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      for (const c of [glc, over]) {
        c.removeEventListener("webglcontextlost", lost);
        c.removeEventListener("webglcontextrestored", restored);
      }
      dragon.dispose();
    };
  }, [tracks, gen]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`mobile-${id}`);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div
      ref={rootRef}
      className="relative w-full bg-[#080808] text-[#F5F5F5] overflow-x-clip"
      onPointerMove={(e) => {
        pointerRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerDown={() => {
        snapAtRef.current = performance.now();
      }}
    >
      {/* ── PINNED BACKGROUND 3D WEBGL2 + ATMOSPHERIC STAGE ── */}
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden pointer-events-none z-0"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 65% at 50% 38%, rgba(112,0,20,0.42) 0%, rgba(201,0,36,0.12) 42%, #080808 78%)",
          }}
        />
        <FuratechParticles reducedMotion={reducedMotion} className="absolute inset-0 opacity-75" />
        {!webglReady && (
          <FuratechWebGLFallback activeChapter={activeChapter} reducedMotion={reducedMotion} />
        )}
        <canvas
          ref={glRef}
          aria-hidden="true"
          className="absolute inset-0 block h-full w-full opacity-95"
        />
        <canvas
          ref={frontRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block h-full w-full opacity-95"
        />
        {/* Depth gradient vignette to ensure crisp readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              activeChapter === 1
                ? "linear-gradient(180deg, rgba(8,8,8,0.45) 0%, rgba(8,8,8,0.04) 38%, rgba(8,8,8,0.72) 80%, #080808 100%)"
                : "linear-gradient(180deg, rgba(8,8,8,0.42) 0%, rgba(8,8,8,0.16) 45%, rgba(8,8,8,0.8) 85%, #080808 100%)",
          }}
        />
      </div>

      {/* ── STREAMING MOBILE CHAPTER FLOW OVER STAGE ── */}
      <div className="relative z-10 -mt-[100svh]">
        {/* Sticky compact mobile top bar */}
        <div className="sticky top-0 z-40 px-4 py-3 bg-[#080808]/80 backdrop-blur-xl border-b border-white/[0.08] flex items-center justify-between gap-2">
          <button
            onClick={() => navigate("/")}
            className="text-[11px] font-mono font-semibold text-[#A0A0A0] hover:text-[#F5F5F5] flex items-center gap-1.5 cursor-pointer"
          >
            <span>←</span>
            <span>FUERA</span>
          </button>
          <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#F5F5F5] uppercase">
            FUERA TECH <span className="text-[#C90024]">•</span> 0{activeChapter + 1}/07
          </span>
          <button
            onClick={() => onStartProject("Enterprise Web Engineering")}
            className="px-3 py-1.5 rounded-full bg-[#C90024] text-white text-[10px] font-bold uppercase tracking-wider cursor-pointer"
          >
            Start
          </button>
        </div>

        {/* CHAPTER 01: BRAND INTRODUCTION / HERO */}
        <section
          id="mobile-brand-introduction"
          data-chapter-idx="0"
          className="min-h-[90svh] px-5 pt-10 pb-14 flex flex-col justify-between"
        >
          <div className="space-y-4 mt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111]/90 border border-[#C90024]/40 text-[10px] font-mono tracking-[0.22em] text-[#C90024] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C90024]" />
              <span>DEPARTMENT 01 • 2026</span>
            </div>

            <div className="space-y-3">
              <img
                src={fueraTechLogo}
                alt="FUERA Tech Solutions"
                className="w-64 sm:w-80 h-auto object-contain drop-shadow-[0_12px_32px_rgba(201,0,36,0.3)] select-none"
              />
              <h1 className="sr-only">FUERA Tech Solutions</h1>
              <p className="mt-2 text-sm sm:text-base italic text-[#F5F5F5]/90 font-medium">
                Engineering Tomorrow. Building Today.
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#A0A0A0] max-w-md leading-relaxed">
                Build the Future of Your Business with AI automation, custom ERP &amp; CRM, Android &amp; web software, cloud &amp; cybersecurity, Power BI analytics, and industrial IoT.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-6">
            <button
              onClick={() => scrollToSection("technology-services")}
              className="w-full py-3.5 px-5 rounded-full bg-[#C90024] hover:bg-[#a8001e] text-[#F5F5F5] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_6px_24px_rgba(201,0,36,0.45)] cursor-pointer"
            >
              <span>Explore Our Solutions</span>
              <ArrowRight size={15} />
            </button>
            <button
              onClick={() => onStartProject("Enterprise Web Engineering")}
              className="w-full py-3.5 px-5 rounded-full bg-[#111111]/90 border border-white/15 text-[#F5F5F5] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Let&apos;s Build Something</span>
              <ArrowUpRight size={15} className="text-[#C90024]" />
            </button>
            <div className="pt-2 text-center text-[10px] font-mono tracking-[0.25em] text-[#A0A0A0] uppercase">
              Tap 3D Stage • Scroll Chapters
            </div>
          </div>
        </section>

        {/* CHAPTER 02: OUR VISION */}
        <section
          id="mobile-our-vision"
          data-chapter-idx="1"
          className="min-h-[82svh] px-5 py-10 flex flex-col justify-between"
        >
          <div>
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase block mb-2">
              02 // OUR VISION
            </span>
            <h2
              className="text-2xl sm:text-3xl font-black text-[#F5F5F5] leading-tight"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Technology Engineered to Compound Business Growth.
            </h2>
          </div>

          {/* Open optical viewport frame revealing the WebGL scanning eye */}
          <div className="my-6 h-52 sm:h-64 rounded-2xl border border-[#C90024]/30 relative flex items-end justify-center p-3">
            <span className="px-2.5 py-0.5 rounded bg-[#080808]/80 text-[10px] font-mono tracking-widest text-[#A0A0A0] uppercase">
              Optical Telemetry Viewport
            </span>
          </div>

          <div className="bg-[#111111]/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 space-y-4">
            <p className="text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
              We partner with growth-stage founders and enterprise leaders to replace slow, fragmented systems with bespoke software, AI automation, and cloud-resilient platforms.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
              {VISION_PILLARS.map((pillar) => (
                <div key={pillar.code} className="space-y-1">
                  <span className="text-[10px] font-mono text-[#C90024] font-bold uppercase tracking-widest">
                    {pillar.code}
                  </span>
                  <div className="text-xs font-bold text-[#F5F5F5]">{pillar.title}</div>
                  <p className="text-[11px] text-[#A0A0A0] leading-relaxed">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 03: TECHNOLOGY SERVICES */}
        <section
          id="mobile-technology-services"
          data-chapter-idx="2"
          className="px-5 py-12 space-y-5"
        >
          <div className="bg-[#080808]/80 backdrop-blur-md rounded-2xl p-4 border border-white/10">
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase block mb-1.5">
              03 // TECHNOLOGY SERVICES
            </span>
            <h2
              className="text-2xl sm:text-3xl font-black text-[#F5F5F5]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Nine Core Technology Divisions.
            </h2>
          </div>

          <div className="space-y-3">
            {FURATECH_SERVICES.map((srv) => {
              const Icon = srv.icon;
              const isSelected = srv.id === selectedServiceId;
              return (
                <div
                  key={srv.id}
                  onClick={() => setSelectedServiceId(srv.id)}
                  className={`rounded-2xl p-4 border transition-all backdrop-blur-md cursor-pointer ${isSelected
                    ? "bg-[#111111]/95 border-[#C90024]/60 shadow-[0_10px_30px_rgba(201,0,36,0.18)]"
                    : "bg-[#111111]/85 border-white/10"
                    }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#080808] border border-white/10 flex items-center justify-center text-[#C90024] shrink-0">
                        <Icon size={17} />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-[#A0A0A0]">
                          {srv.code} // {srv.stack}
                        </span>
                        <h3 className="text-sm font-bold text-[#F5F5F5]">{srv.title}</h3>
                      </div>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs text-[#A0A0A0] leading-relaxed">{srv.summary}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {srv.items.map((item) => (
                      <span
                        key={item}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#080808]/90 border border-white/10 text-[#F5F5F5]/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  {isSelected && (
                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartProject(srv.title);
                        }}
                        className="text-[11px] font-bold text-[#C90024] uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                      >
                        <span>Request Scope</span>
                        <ArrowRight size={12} />
                      </button>
                      {srv.slug && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(srv.slug!);
                          }}
                          className="text-[11px] font-mono text-[#F5F5F5]/75 hover:text-white cursor-pointer"
                        >
                          Full Service Page →
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CHAPTER 04: OUR CAPABILITIES */}
        <section
          id="mobile-our-capabilities"
          data-chapter-idx="3"
          className="px-5 py-12 space-y-5"
        >
          <div className="bg-[#080808]/80 backdrop-blur-md rounded-2xl p-4 border border-white/10">
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase block mb-1.5">
              04 // OUR CAPABILITIES
            </span>
            <h2
              className="text-2xl sm:text-3xl font-black text-[#F5F5F5]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Progressive Engineering Depth.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FURATECH_CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="bg-[#111111]/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black font-mono text-[#C90024]">{cap.glyph}</span>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#080808] border border-white/10 text-[#F5F5F5]">
                    {cap.metric}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#A0A0A0] block mb-0.5">
                    {cap.code}
                  </span>
                  <h3 className="text-base font-bold text-[#F5F5F5] mb-1">{cap.title}</h3>
                  <p className="text-xs text-[#A0A0A0] leading-relaxed">{cap.spec}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CHAPTER 05: OUR SOLUTIONS */}
        <section
          id="mobile-our-solutions"
          data-chapter-idx="4"
          className="px-5 py-12 space-y-5 bg-[#111111]/55 backdrop-blur-sm border-y border-white/10"
        >
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase">
              05 // OUR SOLUTIONS
            </span>
            <h2
              className="text-2xl sm:text-3xl font-black text-[#F5F5F5]"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Built for Startups, Businesses &amp; Enterprises.
            </h2>

            {/* Interactive typography display weight/style toggle preserved from 21st.dev */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(["regular", "bold", "outline", "bold-outline"] as SpecimenStyle[]).map((st) => (
                <button
                  key={st}
                  onClick={() => onChangeStyle(st)}
                  className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border transition-colors cursor-pointer ${styleMode === st
                    ? "bg-[#C90024] border-[#C90024] text-white"
                    : "bg-[#080808]/90 border-white/15 text-[#A0A0A0]"
                    }`}
                >
                  {st.replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {FURATECH_SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.id}
                  className="bg-[#080808]/90 border border-white/10 rounded-2xl p-5 space-y-2.5"
                >
                  <div className="flex items-center gap-2 text-[#C90024] text-[10px] font-mono font-bold tracking-widest">
                    <Icon size={14} />
                    <span>{sol.tag}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#F5F5F5]">{sol.title}</h3>
                  <p className="text-xs text-[#A0A0A0] leading-relaxed">{sol.outcome}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {sol.points.map((pt) => (
                      <span
                        key={pt}
                        className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#111111] border border-white/10 text-[#F5F5F5]/80"
                      >
                        <CheckCircle2 size={10} className="text-[#C90024]" />
                        {pt}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CHAPTER 06: INNOVATION */}
        <section
          id="mobile-innovation"
          data-chapter-idx="5"
          className="px-5 py-12 space-y-5"
        >
          <div className="bg-[#080808]/85 backdrop-blur-md border border-white/10 rounded-2xl p-5 space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase block">
              06 // INNOVATE • SPECIMEN AXIS
            </span>
            <h2
              className="text-3xl font-black text-[#F5F5F5] tracking-wider uppercase"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              INNOVATE
            </h2>
            <p className="text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
              Where intelligent systems, autonomous execution, and future-ready infrastructure converge into measurable speed.
            </p>
          </div>

          <div className="space-y-3">
            {INNOVATION_SYSTEM.map((item) => (
              <div
                key={item.step}
                className="bg-[#111111]/90 backdrop-blur-md border border-white/10 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-mono font-bold text-[#C90024]">{item.step}</span>
                  <span className="text-[10px] font-mono text-[#A0A0A0] tracking-widest">
                    {item.role}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#F5F5F5] mb-1">{item.title}</h3>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CHAPTER 07: LET'S BUILD THE FUTURE */}
        <section
          id="mobile-build-the-future"
          data-chapter-idx="6"
          className="min-h-[75svh] px-5 pt-10 pb-20 flex flex-col justify-end"
        >
          <div className="bg-[#111111]/95 backdrop-blur-xl border border-[#C90024]/35 rounded-3xl p-6 sm:p-8 space-y-5 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase flex items-center gap-2">
              <Layers size={13} />
              <span>07 // LET&apos;S BUILD THE FUTURE</span>
            </span>

            <h2
              className="text-2xl sm:text-3xl font-black text-[#F5F5F5] leading-tight"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Your Vision. Our Technology. Limitless Possibilities.
            </h2>

            <p className="text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
              Partner with FUERA Tech Solutions — engineered in Bangalore for ambitious startups and enterprises worldwide.
            </p>

            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => onStartProject("Custom Enterprise Transformation")}
                className="w-full py-3.5 px-5 rounded-full bg-[#C90024] hover:bg-[#a8001e] text-[#F5F5F5] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_6px_24px_rgba(201,0,36,0.45)] cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowRight size={15} />
              </button>
              <button
                onClick={onContact}
                className="w-full py-3.5 px-5 rounded-full bg-[#080808] border border-white/15 text-[#F5F5F5] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail size={14} className="text-[#C90024]" />
                <span>Contact FUERA Tech</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
