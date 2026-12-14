
import * as React from "react";
import { ArrowRight, ArrowUpRight, Mail, Layers } from "lucide-react";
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
  fitCap,
  layoutWord,
  chapterAt,
  localT,
  chapterVis,
  parseHex,
  mixColor,
  lerp,
  smooth,
  easeOut,
  clamp01,
  headArc,
  scrollProgress,
  usePrefersReducedMotion,
  Word,
  Label,
  WEIGHTS,
  STYLES,
  G_WEIGHTS,
  COVER_TITLE,
  G_ROW,
  DROP_HOME,
  DROP_LOBES,
  NEEDLE,
  DRIFT,
  LAST,
  EYE,
  R_BODY,
  SCENE_W,
  SCENE_H,
  DEFAULT_SKIN,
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
import { FuratechMobileExperience } from "./FuratechMobileExperience";
import fueraTechLogo from "@/imports/fuera-tech-solutions-logo.png";

export interface FuratechDragonExperienceProps {
  onStartProject: (scope?: string) => void;
  onContact: () => void;
}

type Frame = { p: number; intro: number; hint: number };

const TITLE = "FUERA";
const SUBTITLE = "TECH SOLUTIONS";
const STUDIO = "FUERA TECH SOLUTIONS";
const COVER_KICKER = "DEPARTMENT 01";
const YEAR = "2026";
const SPECIMEN_WORD = "INNOVATE";

const BG_PRIMARY = "#080808";
const BG_SECONDARY = "#111111";
const INK_PRIMARY = "#F5F5F5";
const INK_CRIMSON = "#C90024";
const INK_MUTED = "#A0A0A0";

/** Monolith letters gripped by the 3D cyber-dragon in Chapter 04 — matched in width to `GLYPHS.G`. */
const CAP_GLYPHS = ["T", "E", "C", "H"] as const;

export const FuratechDragonExperience: React.FC<FuratechDragonExperienceProps> = ({
  onStartProject,
  onContact,
}) => {
  const navigate = useNavigate();
  const reduced = usePrefersReducedMotion();

  const [isDesktopLandscape, setIsDesktopLandscape] = React.useState(() => {
    if (typeof window === "undefined") return true;
    return window.innerWidth >= 900 && window.innerWidth / Math.max(1, window.innerHeight) >= 1.15;
  });

  React.useEffect(() => {
    const check = () => {
      setIsDesktopLandscape(
        window.innerWidth >= 900 && window.innerWidth / Math.max(1, window.innerHeight) >= 1.15
      );
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const [style, setStyle] = React.useState<SpecimenStyle>("regular");

  if (!isDesktopLandscape) {
    return (
      <FuratechMobileExperience
        reducedMotion={reduced}
        styleMode={style}
        onChangeStyle={setStyle}
        onStartProject={onStartProject}
        onContact={onContact}
      />
    );
  }

  return (
    <FuratechDesktopStage
      reduced={reduced}
      style={style}
      onChangeStyle={setStyle}
      onStartProject={onStartProject}
      onContact={onContact}
      onNavigateHome={() => navigate("/")}
      onNavigateService={(slug) => navigate(slug)}
    />
  );
};

interface DesktopStageProps {
  reduced: boolean;
  style: SpecimenStyle;
  onChangeStyle: (s: SpecimenStyle) => void;
  onStartProject: (scope?: string) => void;
  onContact: () => void;
  onNavigateHome: () => void;
  onNavigateService: (slug: string) => void;
}

const FuratechDesktopStage: React.FC<DesktopStageProps> = ({
  reduced,
  style,
  onChangeStyle,
  onStartProject,
  onContact,
  onNavigateHome,
  onNavigateService,
}) => {
  const rootRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const glRef = React.useRef<HTMLCanvasElement | null>(null);
  const frontRef = React.useRef<HTMLCanvasElement | null>(null);
  const blobRefs = React.useRef<(SVGCircleElement | null)[]>([]);
  const dropRef = React.useRef<SVGGElement | null>(null);

  const id = "ftd" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const [f, setF] = React.useState<Frame>({ p: 0, intro: 0, hint: 0 });
  const [view, setView] = React.useState({ w: 1600, h: 1000 });
  const [hoverCap, setHoverCap] = React.useState(-1);
  const [selectedServiceId, setSelectedServiceId] = React.useState(FURATECH_SERVICES[0].id);
  const [hoverInnovation, setHoverInnovation] = React.useState(0);
  const [webglReady, setWebglReady] = React.useState(true);
  const [gen, setGen] = React.useState(0);

  const tracks = React.useMemo(() => SCENES.map((s) => makeTrack(s)), []);

  const rgb = React.useMemo(() => {
    const skin = parseHex("#484d5e") ?? DEFAULT_SKIN;
    return {
      bg: parseHex(BG_PRIMARY) ?? [8, 8, 8],
      night: parseHex(BG_SECONDARY) ?? [17, 17, 17],
      alb: skin.map((v, k) => v / DEFAULT_SKIN[k]),
      eye: parseHex(INK_CRIMSON) ?? [201, 0, 36],
      rim: [0.92, 0.04, 0.18],
    };
  }, []);

  const weight = styleSpec(style).weight;
  const boxes = React.useMemo(() => gripBoxes(TITLE, weight), [weight]);
  const cfg = React.useRef({ reduced, rgb, boxes });
  cfg.current = { reduced, rgb, boxes };
  const pointer = React.useRef<{ x: number; y: number } | null>(null);
  const snapAt = React.useRef(-1e9);

  React.useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const glc = glRef.current;
    const over = frontRef.current;
    if (!root || !stage || !glc || !over) return;

    const dragon = createDragon(glc, over);
    if (!dragon) {
      setWebglReady(false);
    } else {
      setWebglReady(true);
    }

    const P = makeSpine(dragon ? dragon.samples : 0);
    const legs: LegPose[] = [];
    let shown = true;
    let opacity = 1;
    let raf = 0;
    let visible = true;

    const target = () =>
      scrollProgress(
        root.getBoundingClientRect().top,
        root.offsetHeight,
        stage.offsetHeight
      );

    let p = target();
    let intro = 0;
    let last: Frame | null = null;
    let look = 0;
    let glint = 0.5;
    let lids = 0;
    let blob: Pt = [DROP_HOME[0], DROP_HOME[1]];
    let nextBlink = performance.now() + 2200;
    const pose: HeadPose = {
      place: new Float32Array(16),
      jaw: new Float32Array(16),
      tongue: new Float32Array(16),
      stretch: [1, 1, 1],
      open: false,
    };
    const t0 = performance.now();
    const size = { w: 1, h: 1, dpr: 1 };

    const measure = () => {
      const r = stage.getBoundingClientRect();
      size.w = Math.max(1, r.width);
      size.h = Math.max(1, r.height);
      size.dpr = Math.min(2, window.devicePixelRatio || 1);
      dragon?.resize(size.w, size.h, size.dpr);
      setView({ w: size.w, h: size.h });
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
      const c = cfg.current;
      const goal = target();
      p = c.reduced ? goal : p + (goal - p) * 0.1;
      if (Math.abs(goal - p) < 0.0002) p = goal;
      intro = c.reduced ? 1 : Math.min(1, (now - t0) / 1600);
      const hint = !c.reduced && now - t0 > 1500 && now - t0 < 5200 ? 1 : 0;
      if (!last || Math.abs(p - last.p) > 1e-5 || intro !== last.intro || hint !== last.hint) {
        last = { p, intro, hint };
        setF(last);
      }

      const time = c.reduced ? 0 : now / 1000;
      const scale = Math.min(size.w / SCENE_W, size.h / SCENE_H);
      const vx = SCENE_W / 2 - size.w / 2 / scale;
      const vy = SCENE_H / 2 - size.h / 2 / scale;
      const { i, t } = chapterAt(p);
      const k4 = chapterVis(4, localT(p, 4));
      const page = [0, 1, 2].map((k) => lerp(c.rgb.bg[k], c.rgb.night[k], k4) / 255);
      const eye = c.rgb.eye.map((v) => (v / 255) * lerp(1, 0.85, k4));

      const r = stage!.getBoundingClientRect();
      const ptr: Pt | null = pointer.current
        ? [(pointer.current.x - r.left) / scale + vx, (pointer.current.y - r.top) / scale + vy]
        : null;

      let blink = 0;
      if (!c.reduced) {
        const since = now - nextBlink;
        if (since > 0) blink = since < 80 ? since / 80 : since < 200 ? 1 - (since - 80) / 120 : 0;
        if (since > 200) nextBlink = now + 2600 + Math.random() * 3400;
      }
      const sinceSnap = now - snapAt.current;
      const snap = c.reduced
        ? 0
        : sinceSnap < 110
          ? sinceSnap / 110
          : Math.max(0, 1 - (sinceSnap - 110) / 520);

      const lt = localT(p, LAST);
      if (lt > -0.05) {
        const want: Pt =
          ptr && !c.reduced && ptr[1] > 540 && ptr[0] > 600
            ? [Math.max(780, Math.min(1400, ptr[0])), Math.max(700, Math.min(880, ptr[1]))]
            : [
              DROP_HOME[0] + Math.sin(time * 0.6) * 24,
              DROP_HOME[1] + Math.cos(time * 0.8) * 10,
            ];
        blob = [
          lerp(blob[0], want[0], c.reduced ? 1 : 0.08),
          lerp(blob[1], want[1], c.reduced ? 1 : 0.08),
        ];
        dropRef.current?.setAttribute(
          "transform",
          "translate(" +
          (blob[0] - DROP_HOME[0]).toFixed(1) +
          " " +
          (blob[1] - DROP_HOME[1]).toFixed(1) +
          ")"
        );
        blobRefs.current.forEach((el, k) => {
          if (!el) return;
          const a = time * (0.9 + k * 0.23) + k * 1.9;
          el.setAttribute(
            "cx",
            (DROP_HOME[0] + DROP_LOBES[k][0] + Math.cos(a) * 5).toFixed(1)
          );
          el.setAttribute(
            "cy",
            (DROP_HOME[1] + DROP_LOBES[k][1] + Math.sin(a * 1.3) * 4).toFixed(1)
          );
        });
      }

      let drew = false;
      if (dragon && i === 1) {
        const reveal = smooth(0.03, 0.28, t) * (1 - smooth(0.8, 0.97, t));
        if (reveal > 0.001) {
          const open = smooth(0.22, 0.5, t) * (1 - smooth(0.68, 0.84, t));
          const focus = c.reduced ? null : ptr;
          const wantG = focus
            ? clamp01((focus[0] - 650) / 300)
            : 0.5 + 0.3 * Math.sin(time * 0.5);
          const near = focus
            ? 1 - smooth(120, 420, Math.hypot(focus[0] - EYE.x, focus[1] - EYE.y))
            : 0;
          glint = c.reduced ? 0.5 : lerp(glint, wantG, 0.1);
          lids = c.reduced ? 0 : lerp(lids, near, 0.1);
          if (opacity !== 1) glc!.style.opacity = over!.style.opacity = String((opacity = 1));
          dragon.drawEye({
            vw: size.w / scale,
            vh: size.h / scale,
            bg: page,
            alb: c.rgb.alb,
            rim: c.rgb.rim,
            tech: 1,
            key: 0.95,
            dust: 0,
            reveal,
            shut: 1 - open * (1 - blink) * (1 - 0.4 * lids),
            glint,
            eye,
          });
          drew = shown = true;
        }
      }

      const si = SCENES.findIndex((s) => s.chapter === i);
      if (dragon && si >= 0) {
        const scene = SCENES[si];
        const tr = tracks[si];
        let a = headArc(tr, t, i === 0, i === LAST);
        let alpha = 1;
        if (c.reduced) {
          a = tr.restArc;
          alpha = chapterVis(i, t);
        }
        const restness = clamp01(1 - Math.abs(a - tr.restArc - DRIFT * 0.5) / 500);
        a += snap * 55 * restness;
        if (alpha > 0.01) {
          const most = scene.look ?? 0.2;
          const focus: Pt | null = c.reduced ? null : i === LAST ? blob : ptr;
          let want = Math.sin(time * 0.7) * most * 0.5;
          if (focus) {
            const [hx, hy, htx, hty] = trackAt(tr, a);
            const ang = Math.atan2(focus[1] - hy, focus[0] - hx) - Math.atan2(hty, htx);
            want = Math.atan2(Math.sin(ang), Math.cos(ang)) * 0.7;
          }
          look = c.reduced ? 0 : lerp(look, Math.max(-most, Math.min(most, want)) * restness, 0.08);
          const D = camDist(size.h / scale);
          bodyFrame(P, tr, a, time, c.reduced, scene, look, D);
          const settled = smooth(0, 0.8, restness);
          poseHead(
            P,
            scene,
            headUnit(scene),
            settled,
            look,
            scene.jaw + snap * 0.6 * restness,
            tongueAt(scene.tongue, time),
            pose
          );

          const sl = scene.legs ?? [];
          legs.length = sl.length;
          for (let l = 0; l < sl.length; l++) {
            const L = sl[l];
            const goal = gripAt(L, c.boxes, blob);
            let curl = L.curl;
            if (L.ref === "drop") {
              const q = P[Math.round(L.u * (P.length - 1))];
              const gk = (D - goal[2]) / D;
              const far = Math.hypot(
                SCENE_W / 2 + (goal[0] - SCENE_W / 2) * gk - q.x,
                SCENE_H / 2 + (goal[1] - SCENE_H / 2) * gk - q.y,
                goal[2] - q.z
              );
              curl *=
                1 -
                0.6 *
                smooth(
                  0.8,
                  1.05,
                  far / ((L.len[0] + L.len[1]) * R_BODY * (scene.scale ?? 1))
                );
            }
            legs[l] ??= {} as LegPose;
            poseLeg(P, L, l, scene, tr, a, settled, D, goal, curl, legs[l]);
          }

          if (alpha !== opacity) glc!.style.opacity = over!.style.opacity = String((opacity = alpha));
          dragon.draw(P, {
            vw: size.w / scale,
            vh: size.h / scale,
            bg: page,
            alb: c.rgb.alb,
            rim: c.rgb.rim,
            tech: 1,
            key: i === 4 ? 0.88 : 1,
            dust: scene.dust ?? 0.35,
            zoom: scene.scale ?? 1,
            scene: si,
            head: pose,
            blink,
            eye,
            mouth: page.map((v, k) => lerp(v, eye[k], 0.25)),
            legs,
          });
          drew = shown = true;
        }
      }
      if (dragon && shown && !drew) {
        dragon.clear();
        shown = false;
      }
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
      dragon?.dispose();
    };
  }, [tracks, gen]);

  // Helper to jump smoothly to any chapter along the scrollDistance stage
  const jumpToChapter = (chapterIndex: number) => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;
    const chapter = FURATECH_CHAPTERS[chapterIndex];
    if (!chapter) return;
    const rootTop = window.scrollY + root.getBoundingClientRect().top;
    const scrollableRange = Math.max(0, root.offsetHeight - stage.offsetHeight);
    window.scrollTo({
      top: rootTop + chapter.restProgress * scrollableRange,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  // Layout geometry matching SVG & WebGL2 projection 1:1
  const scale = Math.min(view.w / SCENE_W, view.h / SCENE_H);
  const vw = view.w / scale;
  const vh = view.h / scale;
  const viewBox =
    (SCENE_W / 2 - vw / 2).toFixed(1) +
    " " +
    (SCENE_H / 2 - vh / 2).toFixed(1) +
    " " +
    vw.toFixed(1) +
    " " +
    vh.toFixed(1);

  const cur = chapterAt(f.p).i;
  const vis = FURATECH_CHAPTERS.map((_, i) => chapterVis(i, localT(f.p, i)));
  const rev = FURATECH_CHAPTERS.map((_, i) =>
    i === 0 ? easeOut(f.intro * 1.1) : smooth(0.02, 0.36, localT(f.p, i))
  );
  const bg = mixColor(BG_PRIMARY, BG_SECONDARY, vis[4]);
  const st = styleSpec(style);
  const outlineId = id + "-outline";
  const outline = st.outline ? outlineId : undefined;
  const titleCap = fitCap(TITLE, st.weight, 0, COVER_TITLE.width, COVER_TITLE.cap);
  const titleW = (layoutWord(TITLE, st.weight).width * titleCap) / 100;
  const subCap = fitCap(SUBTITLE, WEIGHTS.bold, 8, titleW, 46);
  const specCap = fitCap(SPECIMEN_WORD, WEIGHTS.regular, 36, 620, 102);
  const letters = TITLE.split("");
  const brandW = (layoutWord("FUERA", WEIGHTS.bold, 6).width * 15) / 100;
  const reach = smooth(0.2, 0.6, localT(f.p, LAST));

  const selectedService =
    FURATECH_SERVICES.find((s) => s.id === selectedServiceId) ?? FURATECH_SERVICES[0];

  return (
    <section
      ref={rootRef}
      className="relative w-full overflow-x-clip"
      style={{
        height: "calc(100svh + 700svh)",
        background: bg,
        overflow: "clip",
      }}
      aria-label="FUERA Tech Solutions interactive 3D engineering showcase"
    >
      {/* ── FLOATING TOP BRAND HUD BAR ── */}
      <div className="fixed top-0 inset-x-0 z-40 pointer-events-none px-6 py-4 flex items-center justify-between">
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            onClick={onNavigateHome}
            data-ui=""
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111]/88 hover:bg-[#C90024] text-[#F5F5F5] text-xs font-mono uppercase tracking-wider backdrop-blur-xl border border-white/10 transition-all shadow-xl cursor-pointer group"
          >
            <span className="transition-transform group-hover:-translate-x-0.5">←</span>
            <span>FUERA Home</span>
          </button>

          <img
            src={fueraTechLogo}
            alt="FUERA Tech Solutions"
            className="hidden sm:block h-8 w-auto object-contain drop-shadow-[0_4px_16px_rgba(201,0,36,0.28)] select-none"
          />
        </div>

        <div className="pointer-events-auto flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#111111]/85 border border-white/10 backdrop-blur-xl text-[11px] font-mono tracking-[0.2em] text-[#A0A0A0] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C90024] animate-pulse" />
            <span>Dept 01 // Tech Solutions</span>
          </div>
          <button
            onClick={() => onStartProject("Enterprise Web Engineering")}
            data-ui=""
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C90024] hover:bg-[#a8001e] text-[#F5F5F5] text-xs font-bold uppercase tracking-wider transition-all shadow-[0_4px_20px_rgba(201,0,36,0.4)] hover:scale-[1.03] cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* ── FLOATING CHAPTER NAVIGATION PILL ── */}
      <nav
        aria-label="Chapter Navigation"
        data-ui=""
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 pointer-events-auto flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#111111]/88 backdrop-blur-xl border border-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.85)]"
      >
        {FURATECH_CHAPTERS.map((ch, idx) => {
          const active = idx === cur;
          return (
            <button
              key={ch.id}
              onClick={() => jumpToChapter(idx)}
              className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-[0.16em] transition-all cursor-pointer flex items-center gap-1.5 ${active
                ? "bg-[#C90024] text-[#F5F5F5] font-bold shadow-[0_0_16px_rgba(201,0,36,0.5)]"
                : "text-[#A0A0A0] hover:text-[#F5F5F5] hover:bg-white/5"
                }`}
            >
              <span className={active ? "text-white/90" : "text-[#C90024]"}>{ch.index}</span>
              <span className="hidden xl:inline">{ch.navLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* ── PINNED INTERACTIVE STAGE ── */}
      <div
        ref={stageRef}
        className="sticky top-0 w-full overflow-hidden select-none"
        style={{ height: "100svh", background: bg, cursor: "crosshair" }}
        onPointerMove={(e) => {
          pointer.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerLeave={() => {
          pointer.current = null;
        }}
        onPointerDown={(e) => {
          if (!(e.target as Element).closest("[data-ui]")) snapAt.current = performance.now();
        }}
      >
        {/* Atmospheric Crimson Lighting Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              cur === 4
                ? "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(112,0,20,0.28) 0%, rgba(201,0,36,0.06) 45%, rgba(17,17,17,0) 78%)"
                : "radial-gradient(ellipse 68% 58% at 50% 44%, rgba(112,0,20,0.34) 0%, rgba(201,0,36,0.09) 45%, rgba(8,8,8,0) 76%)",
          }}
        />

        {/* Subtle Particle Telemetry */}
        <FuratechParticles reducedMotion={reduced} className="absolute inset-0 z-0 opacity-75" />

        {/* WebGL Fallback if WebGL2 unavailable */}
        {!webglReady && <FuratechWebGLFallback activeChapter={cur} reducedMotion={reduced} />}

        {/* Background SVG Layer: grain, vignette, and Chapter 07 liquid crimson energy core */}
        <svg
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            maxWidth: "none",
            display: "block",
          }}
        >
          <defs>
            <filter id={id + "-grain"} x="0" y="0" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.9"
                numOctaves="2"
                seed="7"
                stitchTiles="stitch"
              />
              <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.45 0" />
            </filter>
            <radialGradient id={id + "-vig"} cx="0.5" cy="0.5" r="0.75">
              <stop offset="0.5" stopColor="#080808" stopOpacity={0} />
              <stop offset="1" stopColor="#000000" stopOpacity={0.35} />
            </radialGradient>
            <filter id={id + "-goo"} x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b" />
              <feColorMatrix
                in="b"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"
              />
            </filter>
          </defs>
          <rect
            x={-2000}
            y={-2000}
            width={5600}
            height={5000}
            filter={"url(#" + id + "-grain)"}
            opacity={0.07 * (1 - vis[4])}
          />
          <rect
            x={SCENE_W / 2 - vw / 2}
            y={SCENE_H / 2 - vh / 2}
            width={vw}
            height={vh}
            fill={"url(#" + id + "-vig)"}
            opacity={1 - vis[4]}
          />
          {vis[6] > 0.001 ? (
            <g opacity={vis[6]} ref={dropRef}>
              <g filter={"url(#" + id + "-goo)"} fill={INK_CRIMSON}>
                {DROP_LOBES.map(([dx, dy, r], k) => (
                  <circle
                    key={k}
                    ref={(el) => void (blobRefs.current[k] = el)}
                    cx={DROP_HOME[0] + dx}
                    cy={DROP_HOME[1] + dy}
                    r={r * rev[6]}
                  />
                ))}
              </g>
              <circle
                cx={DROP_HOME[0] + 35}
                cy={DROP_HOME[1] + 30}
                r={27 * rev[6]}
                fill={bg}
              />
            </g>
          ) : null}
        </svg>

        {/* Main WebGL2 3D Canvas */}
        <canvas
          ref={glRef}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            maxWidth: "none",
            display: "block",
          }}
        />

        {/* Procedural Angular Vector Display Typography */}
        <svg
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={
            TITLE +
            " " +
            SUBTITLE +
            " interactive showcase, chapter " +
            (cur + 1) +
            " of " +
            FURATECH_CHAPTERS.length
          }
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            maxWidth: "none",
            display: "block",
            pointerEvents: "none",
          }}
        >
          <defs>
            <filter id={outlineId} x="-5%" y="-10%" width="110%" height="120%">
              <feMorphology in="SourceGraphic" operator="erode" radius="2.6" result="in" />
              <feComposite in="SourceGraphic" in2="in" operator="out" />
            </filter>
          </defs>

          {/* CHAPTER 01: BRAND INTRODUCTION / HERO DISPLAY */}
          {vis[0] > 0.001 ? (
            <g opacity={vis[0]}>
              <Word
                text={YEAR}
                x={198}
                y={228}
                cap={26}
                weight={WEIGHTS.bold}
                tracking={6}
                fill={INK_CRIMSON}
                reveal={rev[0]}
              />
              <Word
                text={COVER_KICKER}
                x={613}
                y={423}
                cap={18}
                weight={WEIGHTS.bold}
                tracking={14}
                fill={INK_MUTED}
                reveal={rev[0]}
              />
              <Word
                text={TITLE}
                x={COVER_TITLE.x}
                y={COVER_TITLE.y}
                cap={titleCap}
                weight={st.weight}
                outline={outline}
                anchor="middle"
                fill={INK_PRIMARY}
                reveal={rev[0]}
              />
              <Word
                text={SUBTITLE}
                x={800 - titleW / 2}
                y={736}
                cap={subCap}
                weight={WEIGHTS.bold}
                tracking={8}
                fill={INK_CRIMSON}
                reveal={rev[0]}
              />
              <g opacity={smooth(0.5, 1, f.intro)}>
                <Label text="SYSTEMS" x={1136} y={895} cap={16} anchor="end" fill={INK_MUTED} />
                <Label text="ENGINEERING" x={1136} y={925} cap={16} anchor="end" fill={INK_PRIMARY} />
                <rect x={1164} y={865} width={2.5} height={65} fill={INK_CRIMSON} />
                {G_WEIGHTS.map((w, k) => (
                  <Word
                    key={w}
                    text={CAP_GLYPHS[k]}
                    x={1200 + k * 58}
                    y={925}
                    cap={54}
                    weight={w}
                    fill={INK_PRIMARY}
                  />
                ))}
              </g>
            </g>
          ) : null}

          {/* CHAPTER 02: OUR VISION (Flanking the Crimson Scanning Eye Slot) */}
          {vis[1] > 0.001 ? (
            <g opacity={vis[1]}>
              <g opacity={rev[1]}>
                <Word
                  text={TITLE}
                  x={61}
                  y={88}
                  cap={15}
                  weight={WEIGHTS.bold}
                  tracking={6}
                  fill={INK_MUTED}
                />
                <rect x={61 + brandW + 12} y={70} width={2} height={20} fill={INK_CRIMSON} />
                <Word
                  text={SUBTITLE}
                  x={61 + brandW + 26}
                  y={88}
                  cap={15}
                  weight={WEIGHTS.bold}
                  tracking={6}
                  fill={INK_PRIMARY}
                />
                <Label text={"CH. 02 / " + YEAR} x={61} y={118} cap={7} fill={INK_CRIMSON} />
                <Label
                  text="ENGINEERED FOR PRECISION - INTELLIGENT AUTOMATION AND SCALABLE CLOUD SYSTEMS"
                  x={800}
                  y={76}
                  cap={9}
                  anchor="middle"
                  fill={INK_PRIMARY}
                />
                <Label
                  text="TRANSFORMING BUSINESS OPERATIONS INTO HIGH-VELOCITY DIGITAL ADVANTAGES"
                  x={800}
                  y={98}
                  cap={9}
                  anchor="middle"
                  fill={INK_MUTED}
                />
                <Label
                  text={"02 // OUR VISION"}
                  x={1547}
                  y={88}
                  cap={8}
                  anchor="end"
                  fill={INK_CRIMSON}
                />
              </g>
              <Word
                text="OUR VISION"
                x={800}
                y={205}
                cap={32}
                weight={WEIGHTS.bold}
                tracking={8}
                anchor="middle"
                fill={INK_PRIMARY}
                reveal={rev[1]}
              />
              {letters.map((ch, k) => (
                <Word
                  key={k}
                  text={ch}
                  x={
                    letters.length > 1
                      ? 312 + (k * 1008) / (letters.length - 1)
                      : 800
                  }
                  y={540}
                  cap={84}
                  weight={st.weight === WEIGHTS.regular ? 7 : st.weight}
                  outline={outlineId}
                  anchor="middle"
                  fill={INK_PRIMARY}
                  opacity={0.32}
                  reveal={rev[1]}
                />
              ))}
            </g>
          ) : null}

          {/* CHAPTER 03: TECHNOLOGY SERVICES */}
          {vis[2] > 0.001 ? (
            <g opacity={vis[2]}>
              <Word
                text={TITLE}
                x={800}
                y={132}
                cap={48}
                tracking={8}
                anchor="middle"
                fill={INK_PRIMARY}
                reveal={rev[2]}
              />
              <g opacity={rev[2]}>
                <Label
                  text="03 // FUERA TECH SOLUTIONS"
                  x={800}
                  y={162}
                  cap={9}
                  tracking={24}
                  anchor="middle"
                  fill={INK_CRIMSON}
                />
              </g>
              <Word
                text={YEAR}
                x={800}
                y={905}
                cap={24}
                weight={WEIGHTS.bold}
                tracking={10}
                anchor="middle"
                fill={INK_MUTED}
                reveal={rev[2]}
              />
            </g>
          ) : null}

          {/* CHAPTER 04: OUR CAPABILITIES (Dragon Claws Grip Progressive T E C H Monoliths) */}
          {vis[3] > 0.001 ? (
            <g opacity={vis[3]}>
              <g opacity={rev[3]}>
                <Label text="04 // OUR CAPABILITIES" x={408} y={182} cap={10} fill={INK_CRIMSON} />
                <Label
                  text="FOUR ARCHITECTURAL TIERS"
                  x={408}
                  y={204}
                  cap={9}
                  fill={INK_MUTED}
                />
                <Label text="FOUNDATION" x={336} y={408} cap={9} anchor="end" fill={INK_MUTED} />
              </g>
              <g data-ui="" style={{ pointerEvents: vis[3] > 0.35 ? "auto" : "none" }}>
                {G_WEIGHTS.map((w, k) => {
                  const x = G_ROW.x + k * G_ROW.step;
                  const lift = hoverCap === k ? 16 : 0;
                  const kk = clamp01((rev[3] - k * 0.1) / 0.6);
                  return (
                    <g
                      key={CAP_GLYPHS[k]}
                      onPointerEnter={() => setHoverCap(k)}
                      onPointerLeave={() => setHoverCap(-1)}
                      style={{ cursor: "pointer" }}
                      opacity={kk}
                    >
                      <rect
                        x={x - 20}
                        y={G_ROW.base - G_ROW.cap - 20}
                        width={((166 + 40) * G_ROW.cap) / 100}
                        height={240}
                        fill="transparent"
                      />
                      <Word
                        text={CAP_GLYPHS[k]}
                        x={x}
                        y={G_ROW.base - lift}
                        cap={G_ROW.cap}
                        weight={w}
                        fill={hoverCap === k ? INK_CRIMSON : INK_PRIMARY}
                        reveal={kk}
                      />
                    </g>
                  );
                })}
              </g>
              <Word
                text={TITLE}
                x={1480}
                y={878}
                cap={44}
                tracking={6}
                anchor="end"
                fill={INK_PRIMARY}
                reveal={rev[3]}
              />
              <Label
                text={SUBTITLE}
                x={1480}
                y={905}
                cap={8}
                anchor="end"
                fill={INK_CRIMSON}
                opacity={rev[3]}
              />
            </g>
          ) : null}

          {/* CHAPTER 05: OUR SOLUTIONS (Night Mode + Crimson Needle Reticle) */}
          {vis[4] > 0.001 ? (
            <g opacity={vis[4]}>
              <Label
                text="05 // STARTUP - ENTERPRISE SOLUTIONS"
                x={800}
                y={204}
                cap={11}
                anchor="middle"
                fill={INK_CRIMSON}
                opacity={rev[4]}
              />
              <Word
                text={TITLE}
                x={800}
                y={403}
                cap={fitCap(TITLE, st.weight, 0, 440, 88)}
                weight={st.weight}
                outline={outline}
                anchor="middle"
                fill={INK_PRIMARY}
                reveal={rev[4]}
              />
              <Label
                text="SYSTEMS DESIGNED FOR VELOCITY"
                x={800}
                y={446}
                cap={11}
                tracking={30}
                anchor="middle"
                fill={INK_MUTED}
                opacity={rev[4]}
              />
              {/* Original Crimson Needle Crosshair framing center entity */}
              <g fill={INK_CRIMSON} opacity={rev[4]}>
                <path d={NEEDLE} />
                <Label text={STUDIO} x={800} y={810} cap={7} anchor="middle" fill={INK_PRIMARY} />
              </g>
            </g>
          ) : null}

          {/* CHAPTER 06: INNOVATION (Specimen Word: INNOVATE) */}
          {vis[5] > 0.001 ? (
            <g opacity={vis[5]}>
              <Word
                text={SPECIMEN_WORD}
                x={829}
                y={289}
                cap={specCap}
                tracking={36}
                alt
                fill={INK_CRIMSON}
                reveal={rev[5]}
              />
              <Word
                text={SPECIMEN_WORD}
                x={829}
                y={422}
                cap={specCap}
                tracking={36}
                fill={INK_PRIMARY}
                reveal={rev[5]}
              />
              <g opacity={rev[5]}>
                <Label text="NEXT" x={768} y={244} cap={8} anchor="end" fill={INK_CRIMSON} />
                <Label text="CORE" x={768} y={376} cap={8} anchor="end" fill={INK_MUTED} />
                <Label
                  text="06 // INTELLIGENT INNOVATION SYSTEMS"
                  x={829}
                  y={162}
                  cap={10}
                  fill={INK_MUTED}
                />
              </g>
              <Word
                text={TITLE}
                x={88}
                y={831}
                cap={42}
                tracking={6}
                fill={INK_PRIMARY}
                reveal={rev[5]}
              />
              <Label
                text={SUBTITLE}
                x={88}
                y={858}
                cap={8}
                fill={INK_CRIMSON}
                opacity={rev[5]}
              />
            </g>
          ) : null}

          {/* CHAPTER 07: LET'S BUILD THE FUTURE (Interactive Crimson Drop & Telemetry Circuit) */}
          {vis[6] > 0.001 ? (
            <g opacity={vis[6]}>
              <Label
                text={"07 // " + STUDIO}
                x={140}
                y={144}
                cap={8}
                fill={INK_CRIMSON}
                opacity={rev[6]}
              />
              <Word
                text="BUILD THE"
                x={140}
                y={212}
                cap={36}
                tracking={14}
                fill={INK_MUTED}
                reveal={rev[6]}
              />
              <Word
                text="FUTURE"
                x={140}
                y={288}
                cap={54}
                weight={WEIGHTS.bold}
                tracking={18}
                fill={INK_PRIMARY}
                reveal={rev[6]}
              />
              <Word
                text={TITLE}
                x={1448}
                y={216}
                cap={44}
                tracking={6}
                anchor="end"
                fill={INK_PRIMARY}
                reveal={rev[6]}
              />
              <Label
                text={SUBTITLE}
                x={1448}
                y={245}
                cap={8}
                anchor="end"
                fill={INK_CRIMSON}
                opacity={rev[6]}
              />
              {/* Architectural Circuit Traces extending to the Cyber-Hand & Liquid Drop */}
              <g stroke={INK_CRIMSON} fill="none" strokeWidth={1.6} opacity={rev[6] * 0.75}>
                <path
                  d="M589 235 L720 235 L1120 445 L1224 620 L1136 740"
                  pathLength={1}
                  strokeDasharray="1 1"
                  strokeDashoffset={1 - reach}
                />
              </g>
              <g fill={INK_CRIMSON} opacity={rev[6]}>
                {[
                  [589, 235, 0],
                  [720, 235, 0.1],
                  [1120, 445, 0.55],
                  [1224, 620, 0.8],
                ].map(([x, y, at], k) => (
                  <circle key={k} cx={x} cy={y} r={4.5} opacity={smooth(at, at + 0.05, reach)} />
                ))}
              </g>
            </g>
          ) : null}
        </svg>

        {/* WebGL2 Front Gripping Claws Layer (Renders in front of Chapter 01/04 SVG Display Letters) */}
        <canvas
          ref={frontRef}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            maxWidth: "none",
            display: "block",
            pointerEvents: "none",
          }}
        />

        {/* ── 1600×1000-SYNCED INTERACTIVE EDITORIAL CONTENT OVERLAY ── */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: SCENE_W,
            height: SCENE_H,
            transform: `translate(-50%, -50%) scale(${scale.toFixed(5)})`,
            transformOrigin: "center center",
          }}
          className="pointer-events-none"
        >
          {/* ── CHAPTER 01 HERO CONTENT OVERLAY ── */}
          {vis[0] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[0] * smooth(0.25, 0.9, f.intro),
                pointerEvents: vis[0] > 0.35 ? "auto" : "none",
                left: 196,
                top: 764,
                width: 780,
              }}
              className="absolute"
            >
              <div className="bg-[#080808]/80 backdrop-blur-xl border border-white/10 rounded-2xl px-7 py-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex items-center justify-between gap-6">
                <div className="space-y-1">
                  <p className="text-[20px] italic font-medium text-[#F5F5F5]">
                    Engineering Tomorrow. Building Today.
                  </p>
                  <p className="text-[14.5px] text-[#A0A0A0]">
                    Build the Future of Your Business — AI Automation, ERP &amp; CRM, Custom Apps, Cloud, BI &amp; IoT.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => jumpToChapter(2)}
                    className="px-5 py-3 rounded-full bg-[#C90024] hover:bg-[#a8001e] text-[#F5F5F5] text-[14px] font-bold tracking-wide uppercase transition-all shadow-[0_4px_24px_rgba(201,0,36,0.45)] hover:scale-[1.03] flex items-center gap-2 cursor-pointer"
                  >
                    <span>Explore Our Solutions</span>
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={() => onStartProject("Enterprise Web Engineering")}
                    className="px-5 py-3 rounded-full bg-[#111111] hover:bg-white hover:text-[#080808] text-[#F5F5F5] border border-white/20 text-[14px] font-semibold tracking-wide uppercase transition-all cursor-pointer"
                  >
                    <span>Let&apos;s Build Something</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── CHAPTER 02 VISION OVERLAY (Frames central unobstructed WebGL Eye) ── */}
          {vis[1] > 0.01 && (
            <div
              style={{
                opacity: vis[1] * rev[1],
                pointerEvents: vis[1] > 0.35 ? "auto" : "none",
              }}
              className="absolute inset-0"
            >
              {/* Left Pillar */}
              <div
                data-ui=""
                style={{ left: 58, top: 320, width: 356 }}
                className="absolute bg-[#111111]/88 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-2 shadow-2xl"
              >
                <span className="text-[13px] font-mono font-bold tracking-[0.2em] text-[#C90024] uppercase block">
                  {VISION_PILLARS[0].code}
                </span>
                <h3
                  className="text-[22px] font-bold text-[#F5F5F5]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {VISION_PILLARS[0].title}
                </h3>
                <p className="text-[15px] text-[#A0A0A0] leading-relaxed">
                  {VISION_PILLARS[0].text}
                </p>
              </div>

              {/* Right Pillar */}
              <div
                data-ui=""
                style={{ right: 58, top: 320, width: 356 }}
                className="absolute bg-[#111111]/88 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-2 shadow-2xl"
              >
                <span className="text-[13px] font-mono font-bold tracking-[0.2em] text-[#C90024] uppercase block">
                  {VISION_PILLARS[1].code}
                </span>
                <h3
                  className="text-[22px] font-bold text-[#F5F5F5]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {VISION_PILLARS[1].title}
                </h3>
                <p className="text-[15px] text-[#A0A0A0] leading-relaxed">
                  {VISION_PILLARS[1].text}
                </p>
              </div>

              {/* Bottom Vision Statement below the WebGL Optical Slit */}
              <div
                data-ui=""
                style={{ left: 260, top: 760, width: 1080 }}
                className="absolute bg-[#111111]/88 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-6 text-center shadow-2xl"
              >
                <span className="text-[13px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase block mb-1.5">
                  ARCHITECTURAL VISION
                </span>
                <h3
                  className="text-[26px] font-black text-[#F5F5F5] mb-1.5"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Scaling Modern Enterprises Through Technology, Automation &amp; Custom Software.
                </h3>
                <p className="text-[16px] text-[#A0A0A0] max-w-4xl mx-auto leading-relaxed">
                  FUERA Tech Solutions replaces brittle workflows and static templates with modular software, AI orchestration, and cloud infrastructure built to accelerate revenue and resilience.
                </p>
              </div>
            </div>
          )}

          {/* ── CHAPTER 03 TECHNOLOGY SERVICES OVERLAY (Flanks Central WebGL Dragon) ── */}
          {vis[2] > 0.01 && (
            <div
              style={{
                opacity: vis[2] * rev[2],
                pointerEvents: vis[2] > 0.35 ? "auto" : "none",
              }}
              className="absolute inset-0"
            >
              {/* Left 5 Technology Divisions (01–05) */}
              <div
                data-ui=""
                style={{ left: 44, top: 185, width: 425 }}
                className="absolute space-y-2.5"
              >
                {FURATECH_SERVICES.slice(0, 5).map((srv) => {
                  const Icon = srv.icon;
                  const active = srv.id === selectedServiceId;
                  return (
                    <div
                      key={srv.id}
                      onPointerEnter={() => setSelectedServiceId(srv.id)}
                      onClick={() => setSelectedServiceId(srv.id)}
                      className={`rounded-2xl p-3.5 border transition-all cursor-pointer backdrop-blur-xl ${active
                        ? "bg-[#111111]/95 border-[#C90024]/70 shadow-[0_12px_32px_rgba(201,0,36,0.22)]"
                        : "bg-[#111111]/82 border-white/10 hover:border-white/25"
                        }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#080808] border border-white/10 flex items-center justify-center text-[#C90024] shrink-0">
                            <Icon size={15} />
                          </div>
                          <div>
                            <span className="text-[10.5px] font-mono text-[#A0A0A0] block leading-tight">
                              {srv.code} // {srv.stack}
                            </span>
                            <h3 className="text-[15.5px] font-bold text-[#F5F5F5] leading-snug">{srv.title}</h3>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#080808] border border-white/10 text-[#C90024] shrink-0">
                          {srv.items.length}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#A0A0A0] leading-snug line-clamp-2">{srv.summary}</p>
                    </div>
                  );
                })}
              </div>

              {/* Right 4 Technology Divisions (06–09) + Full Sub-Service Inspector */}
              <div
                data-ui=""
                style={{ right: 44, top: 185, width: 455 }}
                className="absolute space-y-2.5"
              >
                {FURATECH_SERVICES.slice(5, 9).map((srv) => {
                  const Icon = srv.icon;
                  const active = srv.id === selectedServiceId;
                  return (
                    <div
                      key={srv.id}
                      onPointerEnter={() => setSelectedServiceId(srv.id)}
                      onClick={() => setSelectedServiceId(srv.id)}
                      className={`rounded-2xl p-3.5 border transition-all cursor-pointer backdrop-blur-xl ${active
                        ? "bg-[#111111]/95 border-[#C90024]/70 shadow-[0_12px_32px_rgba(201,0,36,0.22)]"
                        : "bg-[#111111]/82 border-white/10 hover:border-white/25"
                        }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[#080808] border border-white/10 flex items-center justify-center text-[#C90024] shrink-0">
                            <Icon size={15} />
                          </div>
                          <div>
                            <span className="text-[10.5px] font-mono text-[#A0A0A0] block leading-tight">
                              {srv.code} // {srv.stack}
                            </span>
                            <h3 className="text-[15.5px] font-bold text-[#F5F5F5] leading-snug">{srv.title}</h3>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#080808] border border-white/10 text-[#C90024] shrink-0">
                          {srv.items.length}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#A0A0A0] leading-snug line-clamp-2">{srv.summary}</p>
                    </div>
                  );
                })}

                {/* Active Division Capabilities & Action Inspector */}
                <div className="bg-[#080808]/94 border border-[#C90024]/45 rounded-2xl p-4 space-y-3 shadow-[0_18px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                    <span className="text-[12.5px] font-mono font-bold text-[#F5F5F5] truncate">
                      {selectedService.code} // {selectedService.title}
                    </span>
                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        onClick={() => onNavigateService(selectedService.slug)}
                        className="text-[11.5px] font-mono text-[#A0A0A0] hover:text-[#F5F5F5] cursor-pointer"
                      >
                        Specs →
                      </button>
                      <button
                        onClick={() => onStartProject(selectedService.title)}
                        className="px-3.5 py-1 rounded-full bg-[#C90024] text-[#F5F5F5] text-[11px] font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Request Scope
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedService.items.map((item) => (
                      <span
                        key={item}
                        className="text-[10.5px] font-mono px-2 py-0.5 rounded-md bg-[#111111] border border-white/10 text-[#F5F5F5]/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── CHAPTER 04 CAPABILITIES OVERLAY (Aligned under T E C H monoliths) ── */}
          {vis[3] > 0.01 && (
            <div
              style={{
                opacity: vis[3] * rev[3],
                pointerEvents: vis[3] > 0.35 ? "auto" : "none",
              }}
              className="absolute inset-0"
            >
              <div
                data-ui=""
                style={{ left: 210, top: 542, width: 1180 }}
                className="absolute grid grid-cols-4 gap-5"
              >
                {FURATECH_CAPABILITIES.map((cap, k) => {
                  const active = hoverCap === k;
                  return (
                    <div
                      key={cap.title}
                      onPointerEnter={() => setHoverCap(k)}
                      onPointerLeave={() => setHoverCap(-1)}
                      className={`rounded-2xl p-5 border transition-all backdrop-blur-xl cursor-pointer ${active
                        ? "bg-[#111111]/95 border-[#C90024] -translate-y-1.5 shadow-[0_14px_35px_rgba(201,0,36,0.28)]"
                        : "bg-[#111111]/86 border-white/10"
                        }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[12px] font-mono font-bold text-[#C90024]">
                          {cap.glyph} // TIER 0{k + 1}
                        </span>
                        <span className="text-[12px] font-mono px-2.5 py-0.5 rounded-full bg-[#080808] border border-white/10 text-[#F5F5F5]">
                          {cap.metric}
                        </span>
                      </div>
                      <h3
                        className="text-[19px] font-bold text-[#F5F5F5] mb-1.5"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {cap.title}
                      </h3>
                      <p className="text-[14px] text-[#A0A0A0] leading-relaxed">{cap.spec}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── CHAPTER 05 OUR SOLUTIONS OVERLAY (Symmetrical Left & Right + Typographic Mode Selector) ── */}
          {vis[4] > 0.01 && (
            <div
              style={{
                opacity: vis[4] * rev[4],
                pointerEvents: vis[4] > 0.35 ? "auto" : "none",
              }}
              className="absolute inset-0"
            >
              {/* Left 2 Solution Cards */}
              <div
                data-ui=""
                style={{ left: 56, top: 215, width: 470 }}
                className="absolute space-y-5"
              >
                {FURATECH_SOLUTIONS.slice(0, 2).map((sol) => {
                  const Icon = sol.icon;
                  return (
                    <div
                      key={sol.id}
                      className="bg-[#080808]/90 backdrop-blur-xl border border-white/10 hover:border-[#C90024]/50 rounded-2xl p-6 space-y-3 transition-all shadow-2xl"
                    >
                      <div className="flex items-center gap-2 text-[#C90024] text-[13px] font-mono font-bold tracking-widest">
                        <Icon size={16} />
                        <span>{sol.tag}</span>
                      </div>
                      <h3
                        className="text-[22px] font-bold text-[#F5F5F5]"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {sol.title}
                      </h3>
                      <p className="text-[15px] text-[#A0A0A0] leading-relaxed">{sol.outcome}</p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {sol.points.map((pt) => (
                          <span
                            key={pt}
                            className="text-[12px] font-mono px-3 py-1 rounded-full bg-[#111111] border border-white/10 text-[#F5F5F5]/85"
                          >
                            {pt}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right 2 Solution Cards */}
              <div
                data-ui=""
                style={{ right: 56, top: 215, width: 470 }}
                className="absolute space-y-5"
              >
                {FURATECH_SOLUTIONS.slice(2, 4).map((sol) => {
                  const Icon = sol.icon;
                  return (
                    <div
                      key={sol.id}
                      className="bg-[#080808]/90 backdrop-blur-xl border border-white/10 hover:border-[#C90024]/50 rounded-2xl p-6 space-y-3 transition-all shadow-2xl"
                    >
                      <div className="flex items-center gap-2 text-[#C90024] text-[13px] font-mono font-bold tracking-widest">
                        <Icon size={16} />
                        <span>{sol.tag}</span>
                      </div>
                      <h3
                        className="text-[22px] font-bold text-[#F5F5F5]"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {sol.title}
                      </h3>
                      <p className="text-[15px] text-[#A0A0A0] leading-relaxed">{sol.outcome}</p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {sol.points.map((pt) => (
                          <span
                            key={pt}
                            className="text-[12px] font-mono px-3 py-1 rounded-full bg-[#111111] border border-white/10 text-[#F5F5F5]/85"
                          >
                            {pt}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Interactive Display Weight & Render Style Switcher at Bottom Center */}
              <div
                data-ui=""
                style={{ left: 480, top: 830, width: 640 }}
                className="absolute flex flex-col items-center gap-2"
              >
                <span className="text-[12px] font-mono tracking-[0.25em] text-[#A0A0A0] uppercase">
                  Display System Mode
                </span>
                <div className="flex items-center gap-2 bg-[#080808]/92 border border-white/15 rounded-full p-1.5">
                  {STYLES.map((stOpt) => (
                    <button
                      key={stOpt}
                      onClick={() => onChangeStyle(stOpt)}
                      className={`px-4 py-1.5 rounded-full text-[13px] font-mono uppercase tracking-wider transition-all cursor-pointer ${style === stOpt
                        ? "bg-[#C90024] text-[#F5F5F5] font-bold"
                        : "text-[#A0A0A0] hover:text-[#F5F5F5]"
                        }`}
                    >
                      {stOpt.replace("-", " ")}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── CHAPTER 06 INNOVATION OVERLAY (Right Half beside Lunging Cyber-Entity) ── */}
          {vis[5] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[5] * rev[5],
                pointerEvents: vis[5] > 0.35 ? "auto" : "none",
                left: 785,
                top: 470,
                width: 745,
              }}
              className="absolute space-y-4"
            >
              <div className="bg-[#111111]/88 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                <span className="text-[13px] font-mono font-bold tracking-[0.22em] text-[#C90024] uppercase block mb-1.5">
                  INTELLIGENCE → AUTOMATION → SCALE
                </span>
                <h3
                  className="text-[24px] font-black text-[#F5F5F5] mb-1.5"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Where Intelligent Systems Drive Autonomous Operations.
                </h3>
                <p className="text-[15px] text-[#A0A0A0] leading-relaxed">
                  True innovation links real-time intelligence with automated execution on composable software foundations that never become obsolete.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {INNOVATION_SYSTEM.map((node, idx) => {
                  const active = idx === hoverInnovation;
                  return (
                    <div
                      key={node.step}
                      onPointerEnter={() => setHoverInnovation(idx)}
                      onClick={() => setHoverInnovation(idx)}
                      className={`rounded-2xl p-5 border transition-all cursor-pointer backdrop-blur-xl ${active
                        ? "bg-[#111111]/96 border-[#C90024] shadow-[0_12px_30px_rgba(201,0,36,0.22)]"
                        : "bg-[#111111]/85 border-white/10"
                        }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[16px] font-mono font-bold text-[#C90024]">
                          {node.step}
                        </span>
                        <span className="text-[11px] font-mono text-[#A0A0A0] tracking-wider">
                          {node.role}
                        </span>
                      </div>
                      <h4 className="text-[17px] font-bold text-[#F5F5F5] mb-1.5">{node.title}</h4>
                      <p className="text-[13.5px] text-[#A0A0A0] leading-relaxed">{node.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── CHAPTER 07 LET'S BUILD THE FUTURE OVERLAY (Left Sanctuary beside Interactive Energy Core) ── */}
          {vis[6] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[6] * rev[6],
                pointerEvents: vis[6] > 0.35 ? "auto" : "none",
                left: 140,
                top: 350,
                width: 640,
              }}
              className="absolute"
            >
              <div className="bg-[#111111]/92 backdrop-blur-2xl border border-[#C90024]/40 rounded-3xl p-8 space-y-5 shadow-[0_28px_80px_rgba(0,0,0,0.9)]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#080808] border border-white/10 text-[12px] font-mono font-bold tracking-[0.2em] text-[#C90024] uppercase">
                    <Layers size={14} />
                    <span>07 // LET&apos;S BUILD THE FUTURE</span>
                  </div>
                  <img
                    src={fueraTechLogo}
                    alt="FUERA Tech Solutions"
                    className="h-7 w-auto object-contain opacity-95"
                  />
                </div>

                <h2
                  className="text-[36px] font-black text-[#F5F5F5] leading-[1.12]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Your Vision. Our Technology.{" "}
                  <span className="text-[#C90024]">Limitless Possibilities.</span>
                </h2>

                <p className="text-[15.5px] text-[#A0A0A0] leading-relaxed">
                  From AI chatbots, custom ERP/CRM, and Android/web applications to cloud hosting, cybersecurity, Power BI analytics, and industrial IoT — partner with FUERA Tech Solutions in Bangalore.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => onStartProject("Custom Enterprise Transformation")}
                    className="px-6 py-3.5 rounded-full bg-[#C90024] hover:bg-[#a8001e] text-[#F5F5F5] text-[14px] font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_6px_26px_rgba(201,0,36,0.45)] hover:scale-[1.03] transition-all cursor-pointer"
                  >
                    <span>Start a Project</span>
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={onContact}
                    className="px-6 py-3.5 rounded-full bg-[#080808] hover:bg-white hover:text-[#080808] text-[#F5F5F5] border border-white/20 text-[14px] font-semibold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <Mail size={15} className="text-[#C90024]" />
                    <span>Contact FUERA Tech</span>
                  </button>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[13px] font-mono text-[#A0A0A0]">
                  <span>FUERA TECH SOLUTIONS — Future ERA</span>
                  <span>Move cursor toward energy node →</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Cover Scroll Hint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-20 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.35em] transition-opacity duration-1000 motion-reduce:transition-none"
          style={{
            color: INK_MUTED,
            opacity: Math.max(0, 0.85 - localT(f.p, 0) * 4) * f.hint,
          }}
        >
          <span>Scroll to Explore 7 Chapters</span>
          <span className="block h-5 w-px animate-pulse motion-reduce:animate-none bg-[#C90024]" />
        </div>
      </div>
    </section>
  );
};
