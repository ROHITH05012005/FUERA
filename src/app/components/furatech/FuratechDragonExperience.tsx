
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
    const skin = parseHex("#343742") ?? DEFAULT_SKIN;
    return {
      bg: parseHex(BG_PRIMARY) ?? [8, 8, 8],
      night: parseHex(BG_SECONDARY) ?? [17, 17, 17],
      alb: skin.map((v, k) => v / DEFAULT_SKIN[k]),
      eye: parseHex(INK_CRIMSON) ?? [201, 0, 36],
      rim: (parseHex(INK_CRIMSON) ?? [201, 0, 36]).map((v) => v / 255),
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
          glc!.style.opacity = "0.52";
          over!.style.opacity = "0.22";
          opacity = 0.52;
          dragon.drawEye({
            vw: size.w / scale,
            vh: size.h / scale,
            bg: page,
            alb: c.rgb.alb,
            rim: c.rgb.rim,
            tech: 1,
            key: 0.68,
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

          const stageWeight = i === 0 ? 0.42 : 0.34;
          const glOp = alpha * stageWeight;
          if (glOp !== opacity) {
            opacity = glOp;
            glc!.style.opacity = String(glOp);
            over!.style.opacity = String(alpha * 0.16);
          }
          dragon.draw(P, {
            vw: size.w / scale,
            vh: size.h / scale,
            bg: page,
            alb: c.rgb.alb,
            rim: c.rgb.rim,
            tech: 1,
            key: i === 4 ? 0.52 : 0.62,
            dust: (scene.dust ?? 0.35) * 0.5,
            zoom: scene.scale ?? 1,
            scene: si,
            head: pose,
            blink,
            eye,
            mouth: page.map((v, k) => lerp(v, eye[k], 0.2)),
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
            opacity: 0.22,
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

        {/* WebGL2 Front Gripping Claws Layer (Muted atmospheric depth behind content) */}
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
            opacity: 0.2,
          }}
        />

        {/* Editorial Contrast Scrim so FUERA Content Always Dominates the Stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 84% 78% at 50% 50%, rgba(8,8,8,0.44) 0%, rgba(8,8,8,0.62) 65%, rgba(8,8,8,0.84) 100%)",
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
          {/* ── CHAPTER 01 HERO CONTENT OVERLAY (Commanding Front-and-Center Stage) ── */}
          {vis[0] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[0] * smooth(0.18, 0.8, f.intro),
                pointerEvents: vis[0] > 0.35 ? "auto" : "none",
                left: 110,
                top: 128,
                width: 1380,
              }}
              className="absolute"
            >
              <div className="bg-[#0B0B0F]/88 backdrop-blur-2xl border border-white/12 rounded-3xl p-10 shadow-[0_32px_90px_rgba(0,0,0,0.9)] grid grid-cols-12 gap-10 items-center">
                <div className="col-span-7 space-y-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={fueraTechLogo}
                      alt="FUERA Tech Solutions"
                      className="h-16 w-auto object-contain drop-shadow-[0_6px_22px_rgba(201,0,36,0.35)]"
                    />
                    <span className="px-3.5 py-1.5 rounded-full bg-[#C90024]/15 border border-[#C90024]/40 text-[#FF3355] text-[12px] font-mono font-bold tracking-[0.2em] uppercase">
                      Dept 01 // FUERA — Future ERA
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h1
                      className="text-[58px] font-black text-[#F5F5F5] leading-[1.03] tracking-tight"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      Build the <span className="text-[#C90024]">Future</span> of Your Business.
                    </h1>
                    <p className="text-[24px] italic font-medium text-[#F5F5F5]/95">
                      Engineering Tomorrow. Building Today.
                    </p>
                    <p className="text-[17px] text-[#B8B8C2] leading-relaxed max-w-2xl">
                      FUERA Tech Solutions architects high-performance websites, custom web applications, AI automation pipelines, resilient cloud infrastructure, and hardened enterprise security systems built to compound business growth.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      onClick={() => jumpToChapter(2)}
                      className="px-7 py-4 rounded-full bg-[#C90024] hover:bg-[#a8001e] text-[#F5F5F5] text-[15px] font-bold tracking-wider uppercase transition-all shadow-[0_8px_28px_rgba(201,0,36,0.45)] hover:scale-[1.03] flex items-center gap-2.5 cursor-pointer"
                    >
                      <span>Explore Our Solutions</span>
                      <ArrowRight size={17} />
                    </button>
                    <button
                      onClick={() => onStartProject("Enterprise Web Engineering")}
                      className="px-7 py-4 rounded-full bg-[#15151C] hover:bg-white hover:text-[#080808] text-[#F5F5F5] border border-white/20 text-[15px] font-semibold tracking-wider uppercase transition-all cursor-pointer"
                    >
                      <span>Let&apos;s Build Something</span>
                    </button>
                  </div>
                </div>

                {/* Right Column: Immediate Engineering Pillars & Metrics */}
                <div className="col-span-5 grid grid-cols-2 gap-4">
                  <div className="bg-[#121218]/95 border border-white/10 rounded-2xl p-5 space-y-1.5">
                    <span className="text-[11px] font-mono font-bold text-[#C90024] tracking-widest uppercase">01 // WEB & APPS</span>
                    <div className="text-[26px] font-black text-[#F5F5F5]">&lt;1.2s LCP</div>
                    <p className="text-[13px] text-[#A0A0A0] leading-snug">Sub-second React, Next.js &amp; SaaS platforms engineered cleanly.</p>
                  </div>
                  <div className="bg-[#121218]/95 border border-white/10 rounded-2xl p-5 space-y-1.5">
                    <span className="text-[11px] font-mono font-bold text-[#C90024] tracking-widest uppercase">02 // AI & AUTO</span>
                    <div className="text-[26px] font-black text-[#F5F5F5]">3× Velocity</div>
                    <p className="text-[13px] text-[#A0A0A0] leading-snug">Autonomous agent pipelines &amp; LLM workflow integration.</p>
                  </div>
                  <div className="bg-[#121218]/95 border border-white/10 rounded-2xl p-5 space-y-1.5">
                    <span className="text-[11px] font-mono font-bold text-[#C90024] tracking-widest uppercase">03 // CLOUD SLA</span>
                    <div className="text-[26px] font-black text-[#F5F5F5]">99.9% Uptime</div>
                    <p className="text-[13px] text-[#A0A0A0] leading-snug">Global edge routing, auto-scaling &amp; zero-downtime CI/CD.</p>
                  </div>
                  <div className="bg-[#121218]/95 border border-white/10 rounded-2xl p-5 space-y-1.5">
                    <span className="text-[11px] font-mono font-bold text-[#C90024] tracking-widest uppercase">04 // EXECUTION</span>
                    <div className="text-[26px] font-black text-[#F5F5F5]">100% In-House</div>
                    <p className="text-[13px] text-[#A0A0A0] leading-snug">Koramangala HQ engineering with zero outsourcing.</p>
                  </div>
                  <button
                    onClick={() => jumpToChapter(1)}
                    className="col-span-2 bg-[#16161F] hover:bg-[#C90024]/15 border border-[#C90024]/35 rounded-2xl px-5 py-3.5 flex items-center justify-between text-[13px] font-mono font-bold text-[#F5F5F5] uppercase tracking-wider cursor-pointer transition-colors"
                  >
                    <span>Explore Vision, 7 Services &amp; Solutions</span>
                    <ArrowRight size={15} className="text-[#C90024]" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── CHAPTER 02 VISION OVERLAY (Centered Dominant Editorial Stage) ── */}
          {vis[1] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[1] * rev[1],
                pointerEvents: vis[1] > 0.35 ? "auto" : "none",
                left: 110,
                top: 138,
                width: 1380,
              }}
              className="absolute space-y-6"
            >
              {/* Primary Vision Header */}
              <div className="bg-[#0B0B0F]/86 backdrop-blur-2xl border border-white/12 rounded-3xl p-9 shadow-2xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[13px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase">
                    02 // OUR VISION &amp; ENGINEERING THESIS
                  </span>
                  <span className="text-[12px] font-mono text-[#A0A0A0] uppercase tracking-widest">
                    FUERA TECH SOLUTIONS
                  </span>
                </div>
                <h2
                  className="text-[44px] font-black text-[#F5F5F5] leading-[1.08] mb-3"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Scaling Modern Enterprises Through Technology, Automation &amp; Custom Software.
                </h2>
                <p className="text-[18px] text-[#B8B8C2] max-w-4xl leading-relaxed">
                  FUERA Tech Solutions replaces brittle manual workflows and static templates with modular software, AI orchestration, and cloud infrastructure built to multiply operational velocity and long-term resilience.
                </p>
              </div>

              {/* 3 Prominent Vision Pillars */}
              <div className="grid grid-cols-3 gap-6">
                {VISION_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.code}
                    className="bg-[#0E0E14]/90 backdrop-blur-2xl border border-white/12 hover:border-[#C90024]/50 rounded-3xl p-7 space-y-3 shadow-2xl transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-mono font-bold tracking-[0.2em] text-[#C90024] uppercase">
                        0{idx + 1} // {pillar.code}
                      </span>
                    </div>
                    <h3
                      className="text-[24px] font-bold text-[#F5F5F5] leading-snug"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      {pillar.title}
                    </h3>
                    <p className="text-[15.5px] text-[#A8A8B3] leading-relaxed">{pillar.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── CHAPTER 03 TECHNOLOGY SERVICES OVERLAY (7-Service Centered Bento Grid) ── */}
          {vis[2] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[2] * rev[2],
                pointerEvents: vis[2] > 0.35 ? "auto" : "none",
                left: 88,
                top: 112,
                width: 1424,
              }}
              className="absolute space-y-4"
            >
              {/* Section Header + Active Service Control */}
              <div className="bg-[#0B0B0F]/90 backdrop-blur-2xl border border-white/12 rounded-2xl px-7 py-4 flex items-center justify-between gap-6 shadow-2xl">
                <div>
                  <span className="text-[12px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase block">
                    03 // TECHNOLOGY SERVICES
                  </span>
                  <h2
                    className="text-[32px] font-black text-[#F5F5F5] leading-tight"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    Seven Core Engineering Disciplines.
                  </h2>
                </div>
                <div className="flex items-center gap-3 shrink-0 bg-[#14141B] border border-white/10 rounded-full px-4 py-2">
                  <span className="text-[13px] font-mono text-[#F5F5F5]">
                    Selected: <b className="text-[#C90024]">{selectedService.title}</b>
                  </span>
                  {selectedService.slug && (
                    <button
                      onClick={() => onNavigateService(selectedService.slug!)}
                      className="text-[12px] font-mono text-[#A0A0A0] hover:text-[#F5F5F5] cursor-pointer px-2"
                    >
                      Specs →
                    </button>
                  )}
                  <button
                    onClick={() => onStartProject(selectedService.title)}
                    className="px-4 py-1.5 rounded-full bg-[#C90024] hover:bg-[#a8001e] text-[#F5F5F5] text-[12px] font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Request Scope
                  </button>
                </div>
              </div>

              {/* Row 1: 4 Services */}
              <div className="grid grid-cols-4 gap-4">
                {FURATECH_SERVICES.slice(0, 4).map((srv) => {
                  const Icon = srv.icon;
                  const active = srv.id === selectedServiceId;
                  return (
                    <div
                      key={srv.id}
                      onPointerEnter={() => setSelectedServiceId(srv.id)}
                      onClick={() => setSelectedServiceId(srv.id)}
                      className={`rounded-2xl p-5 border transition-all cursor-pointer backdrop-blur-2xl flex flex-col justify-between min-h-[270px] ${active
                          ? "bg-[#13131A]/95 border-[#C90024] shadow-[0_14px_36px_rgba(201,0,36,0.28)]"
                          : "bg-[#0D0D13]/90 border-white/10 hover:border-white/25"
                        }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-xl bg-[#080808] border border-white/10 flex items-center justify-center text-[#C90024]">
                            <Icon size={20} />
                          </div>
                          <span className="text-[11px] font-mono font-bold text-[#A0A0A0]">{srv.code}</span>
                        </div>
                        <span className="text-[11px] font-mono text-[#C90024] block tracking-wider uppercase">
                          {srv.stack}
                        </span>
                        <h3 className="text-[20px] font-bold text-[#F5F5F5] leading-snug">{srv.title}</h3>
                        <p className="text-[14px] text-[#A8A8B3] leading-relaxed">{srv.summary}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartProject(srv.title);
                        }}
                        className="mt-4 pt-3 border-t border-white/10 w-full flex items-center justify-between text-[12px] font-mono font-bold text-[#F5F5F5] hover:text-[#C90024] cursor-pointer"
                      >
                        <span>Scope Project</span>
                        <ArrowRight size={13} className="text-[#C90024]" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Row 2: 3 Services */}
              <div className="grid grid-cols-3 gap-4">
                {FURATECH_SERVICES.slice(4, 7).map((srv) => {
                  const Icon = srv.icon;
                  const active = srv.id === selectedServiceId;
                  return (
                    <div
                      key={srv.id}
                      onPointerEnter={() => setSelectedServiceId(srv.id)}
                      onClick={() => setSelectedServiceId(srv.id)}
                      className={`rounded-2xl p-5 border transition-all cursor-pointer backdrop-blur-2xl flex flex-col justify-between min-h-[250px] ${active
                          ? "bg-[#13131A]/95 border-[#C90024] shadow-[0_14px_36px_rgba(201,0,36,0.28)]"
                          : "bg-[#0D0D13]/90 border-white/10 hover:border-white/25"
                        }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-xl bg-[#080808] border border-white/10 flex items-center justify-center text-[#C90024]">
                            <Icon size={20} />
                          </div>
                          <span className="text-[11px] font-mono text-[#C90024] font-bold uppercase tracking-wider">
                            {srv.code} // {srv.stack}
                          </span>
                        </div>
                        <h3 className="text-[20px] font-bold text-[#F5F5F5]">{srv.title}</h3>
                        <p className="text-[14px] text-[#A8A8B3] leading-relaxed">{srv.summary}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartProject(srv.title);
                        }}
                        className="mt-4 pt-3 border-t border-white/10 w-full flex items-center justify-between text-[12px] font-mono font-bold text-[#F5F5F5] hover:text-[#C90024] cursor-pointer"
                      >
                        <span>Scope Project</span>
                        <ArrowRight size={13} className="text-[#C90024]" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── CHAPTER 04 CAPABILITIES OVERLAY (Dominant 4-Tier Architecture Showcase) ── */}
          {vis[3] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[3] * rev[3],
                pointerEvents: vis[3] > 0.35 ? "auto" : "none",
                left: 110,
                top: 145,
                width: 1380,
              }}
              className="absolute space-y-6"
            >
              <div className="bg-[#0B0B0F]/90 backdrop-blur-2xl border border-white/12 rounded-3xl p-8 flex items-center justify-between gap-8 shadow-2xl">
                <div className="space-y-2 max-w-3xl">
                  <span className="text-[13px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase block">
                    04 // OUR CAPABILITIES
                  </span>
                  <h2
                    className="text-[42px] font-black text-[#F5F5F5] leading-tight"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    Full-Stack Engineering Depth Across Every Layer.
                  </h2>
                  <p className="text-[17px] text-[#B8B8C2] leading-relaxed">
                    From millisecond frontend interfaces to fault-tolerant backend microservices, autonomous AI orchestration, and hardened cloud infrastructure.
                  </p>
                </div>
                <button
                  onClick={() => onStartProject("Full-Stack Architecture Review")}
                  className="px-6 py-4 rounded-full bg-[#C90024] hover:bg-[#a8001e] text-[#F5F5F5] text-[14px] font-bold uppercase tracking-wider shrink-0 flex items-center gap-2 shadow-[0_6px_24px_rgba(201,0,36,0.45)] cursor-pointer"
                >
                  <span>Discuss Architecture</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-5">
                {FURATECH_CAPABILITIES.map((cap, k) => {
                  const active = hoverCap === k;
                  return (
                    <div
                      key={cap.title}
                      onPointerEnter={() => setHoverCap(k)}
                      onPointerLeave={() => setHoverCap(-1)}
                      className={`rounded-3xl p-7 border transition-all backdrop-blur-2xl cursor-pointer flex flex-col justify-between min-h-[340px] ${active
                          ? "bg-[#13131A]/96 border-[#C90024] -translate-y-1.5 shadow-[0_18px_42px_rgba(201,0,36,0.3)]"
                          : "bg-[#0E0E14]/90 border-white/12"
                        }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span
                            className="text-[40px] font-black leading-none text-[#C90024]"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                          >
                            {cap.glyph}
                          </span>
                          <span className="text-[12px] font-mono px-3 py-1 rounded-full bg-[#080808] border border-white/15 text-[#F5F5F5]">
                            {cap.metric}
                          </span>
                        </div>
                        <span className="text-[12px] font-mono font-bold text-[#A0A0A0] block uppercase tracking-wider">
                          {cap.code}
                        </span>
                        <h3
                          className="text-[24px] font-bold text-[#F5F5F5]"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                          {cap.title}
                        </h3>
                        <p className="text-[15.5px] text-[#A8A8B3] leading-relaxed">{cap.spec}</p>
                      </div>
                      <div className="pt-4 border-t border-white/10 text-[12px] font-mono text-[#C90024] uppercase tracking-wider">
                        TIER 0{k + 1} // PRODUCTION STANDARD
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── CHAPTER 05 OUR SOLUTIONS OVERLAY (Centered 2×2 Enterprise Grid + Display Style Control) ── */}
          {vis[4] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[4] * rev[4],
                pointerEvents: vis[4] > 0.35 ? "auto" : "none",
                left: 100,
                top: 118,
                width: 1400,
              }}
              className="absolute space-y-5"
            >
              {/* Header + Display Style Switcher */}
              <div className="bg-[#0B0B0F]/92 backdrop-blur-2xl border border-white/12 rounded-2xl px-7 py-5 flex items-center justify-between gap-6 shadow-2xl">
                <div>
                  <span className="text-[12px] font-mono font-bold tracking-[0.25em] text-[#C90024] uppercase block">
                    05 // OUR SOLUTIONS
                  </span>
                  <h2
                    className="text-[34px] font-black text-[#F5F5F5] leading-tight"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                  >
                    Tailored Platforms for Startups, Growing Businesses &amp; Enterprises.
                  </h2>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className="text-[11px] font-mono tracking-[0.2em] text-[#A0A0A0] uppercase">
                    Display Type Mode
                  </span>
                  <div className="flex items-center gap-1.5 bg-[#080808] border border-white/15 rounded-full p-1">
                    {STYLES.map((stOpt) => (
                      <button
                        key={stOpt}
                        onClick={() => onChangeStyle(stOpt)}
                        className={`px-3.5 py-1.5 rounded-full text-[12px] font-mono uppercase tracking-wider transition-all cursor-pointer ${style === stOpt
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

              {/* 2×2 Grid */}
              <div className="grid grid-cols-2 gap-5">
                {FURATECH_SOLUTIONS.map((sol) => {
                  const Icon = sol.icon;
                  return (
                    <div
                      key={sol.id}
                      className="bg-[#0C0C11]/92 backdrop-blur-2xl border border-white/12 hover:border-[#C90024]/55 rounded-3xl p-7 flex flex-col justify-between space-y-4 transition-all shadow-2xl"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5 text-[#C90024] text-[13px] font-mono font-bold tracking-widest">
                            <Icon size={18} />
                            <span>{sol.tag}</span>
                          </div>
                          <button
                            onClick={() => onStartProject(sol.title)}
                            className="text-[12px] font-mono font-bold text-[#F5F5F5] hover:text-[#C90024] cursor-pointer"
                          >
                            Launch Scope →
                          </button>
                        </div>
                        <h3
                          className="text-[26px] font-bold text-[#F5F5F5]"
                          style={{ fontFamily: "'Poppins', sans-serif" }}
                        >
                          {sol.title}
                        </h3>
                        <p className="text-[15.5px] text-[#B0B0BB] leading-relaxed">{sol.outcome}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                        {sol.points.map((pt) => (
                          <span
                            key={pt}
                            className="text-[12.5px] font-mono px-3.5 py-1.5 rounded-full bg-[#14141B] border border-white/10 text-[#F5F5F5]/90"
                          >
                            {pt}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── CHAPTER 06 INNOVATION OVERLAY (Centered Innovation Architecture Showcase) ── */}
          {vis[5] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[5] * rev[5],
                pointerEvents: vis[5] > 0.35 ? "auto" : "none",
                left: 110,
                top: 145,
                width: 1380,
              }}
              className="absolute space-y-6"
            >
              <div className="bg-[#0B0B0F]/90 backdrop-blur-2xl border border-white/12 rounded-3xl p-9 shadow-2xl">
                <span className="text-[13px] font-mono font-bold tracking-[0.22em] text-[#C90024] uppercase block mb-2">
                  06 // INNOVATION — INTELLIGENCE → AUTOMATION → SCALE
                </span>
                <h2
                  className="text-[44px] font-black text-[#F5F5F5] leading-tight mb-2.5"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Where Intelligent Systems Drive Autonomous Operations.
                </h2>
                <p className="text-[18px] text-[#B8B8C2] max-w-4xl leading-relaxed">
                  True innovation connects real-time analytics with autonomous software workflows on composable architectures engineered never to become obsolete.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {INNOVATION_SYSTEM.map((node, idx) => {
                  const active = idx === hoverInnovation;
                  return (
                    <div
                      key={node.step}
                      onPointerEnter={() => setHoverInnovation(idx)}
                      onClick={() => setHoverInnovation(idx)}
                      className={`rounded-3xl p-7 border transition-all cursor-pointer backdrop-blur-2xl space-y-3 min-h-[260px] flex flex-col justify-between ${active
                          ? "bg-[#13131A]/96 border-[#C90024] shadow-[0_16px_40px_rgba(201,0,36,0.28)]"
                          : "bg-[#0E0E14]/90 border-white/12 hover:border-white/25"
                        }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[22px] font-mono font-bold text-[#C90024]">
                            {node.step}
                          </span>
                          <span className="text-[12px] font-mono px-3 py-1 rounded-full bg-[#080808] border border-white/10 text-[#A0A0A0] tracking-wider">
                            {node.role}
                          </span>
                        </div>
                        <h3 className="text-[24px] font-bold text-[#F5F5F5]">{node.title}</h3>
                        <p className="text-[15.5px] text-[#A8A8B3] leading-relaxed">{node.detail}</p>
                      </div>
                      <span className="text-[12px] font-mono text-[#C90024] uppercase tracking-widest">
                        SPECIMEN AXIS // INNOVATE
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── CHAPTER 07 LET'S BUILD THE FUTURE OVERLAY (Centered Final Closing Monument) ── */}
          {vis[6] > 0.01 && (
            <div
              data-ui=""
              style={{
                opacity: vis[6] * rev[6],
                pointerEvents: vis[6] > 0.35 ? "auto" : "none",
                left: 220,
                top: 175,
                width: 1160,
              }}
              className="absolute"
            >
              <div className="bg-[#0D0D12]/94 backdrop-blur-2xl border border-[#C90024]/45 rounded-3xl p-11 space-y-7 shadow-[0_32px_100px_rgba(0,0,0,0.92)]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#080808] border border-white/15 text-[12px] font-mono font-bold tracking-[0.2em] text-[#C90024] uppercase">
                    <Layers size={14} />
                    <span>07 // LET&apos;S BUILD THE FUTURE</span>
                  </div>
                  <img
                    src={fueraTechLogo}
                    alt="FUERA Tech Solutions"
                    className="h-12 w-auto object-contain drop-shadow-[0_6px_18px_rgba(201,0,36,0.3)]"
                  />
                </div>

                <h2
                  className="text-[48px] font-black text-[#F5F5F5] leading-[1.08]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Your Vision. Our Technology.{" "}
                  <span className="text-[#C90024]">Limitless Possibilities.</span>
                </h2>

                <p className="text-[18px] text-[#B8B8C2] max-w-4xl leading-relaxed">
                  From high-speed websites and bespoke enterprise software to autonomous AI pipelines and cloud resilience — partner with FUERA Tech Solutions in Bangalore to architect what comes next.
                </p>

                <div className="grid grid-cols-3 gap-4 py-2">
                  <div className="bg-[#14141B] border border-white/10 rounded-2xl p-4">
                    <span className="text-[11px] font-mono text-[#C90024] font-bold uppercase block">HEADQUARTERS</span>
                    <span className="text-[15px] font-semibold text-[#F5F5F5]">Koramangala 5th Block, Bangalore</span>
                  </div>
                  <div className="bg-[#14141B] border border-white/10 rounded-2xl p-4">
                    <span className="text-[11px] font-mono text-[#C90024] font-bold uppercase block">RESPONSE SLA</span>
                    <span className="text-[15px] font-semibold text-[#F5F5F5]">24-Hour Architecture Proposal</span>
                  </div>
                  <div className="bg-[#14141B] border border-white/10 rounded-2xl p-4">
                    <span className="text-[11px] font-mono text-[#C90024] font-bold uppercase block">DIRECT CONTACT</span>
                    <span className="text-[15px] font-semibold text-[#F5F5F5]">fuera.solutions.23@gmail.com</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    onClick={() => onStartProject("Custom Enterprise Transformation")}
                    className="px-8 py-4 rounded-full bg-[#C90024] hover:bg-[#a8001e] text-[#F5F5F5] text-[15px] font-bold uppercase tracking-wider flex items-center gap-2.5 shadow-[0_8px_28px_rgba(201,0,36,0.45)] hover:scale-[1.03] transition-all cursor-pointer"
                  >
                    <span>Start a Project</span>
                    <ArrowRight size={17} />
                  </button>
                  <button
                    onClick={onContact}
                    className="px-8 py-4 rounded-full bg-[#15151C] hover:bg-white hover:text-[#080808] text-[#F5F5F5] border border-white/20 text-[15px] font-semibold uppercase tracking-wider flex items-center gap-2.5 transition-all cursor-pointer"
                  >
                    <Mail size={16} className="text-[#C90024]" />
                    <span>Contact FUERA Tech Solutions</span>
                  </button>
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
