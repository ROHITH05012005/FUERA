import { useEffect, useRef } from "react";

interface HeroInteractiveCanvasProps {
  reducedMotion: boolean;
}

interface GridNode {
  bx: number;
  by: number;
  x: number;
  y: number;
  phase: number;
  tier: number;
}

const CRIMSON_RGB = "230, 0, 42";
const SILVER_RGB = "255, 255, 255";

/**
 * Interactive GPU-friendly lattice & kinetic signal canvas for the FUERA hero backdrop.
 * Tracks pointer position on desktop via damped interpolation (no React state re-renders),
 * pauses automatically when offscreen or hidden, and renders a static architectural frame
 * under prefers-reduced-motion.
 */
export default function HeroInteractiveCanvas({ reducedMotion }: HeroInteractiveCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const section = host.closest<HTMLElement>(".section_hero") || host.parentElement;
    if (!section) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: GridNode[] = [];
    let rafId = 0;
    let visible = true;
    let pageHidden = document.hidden;

    const pointer = {
      active: false,
      tx: 0,
      ty: 0,
      x: 0,
      y: 0,
      strength: 0,
    };

    const buildGrid = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(480, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      if (!pointer.active) {
        pointer.tx = width * 0.5;
        pointer.ty = height * 0.38;
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }

      const spacing = width < 640 ? 44 : width < 1024 ? 50 : 54;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      const built: GridNode[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;
          built.push({
            bx,
            by,
            x: bx,
            y: by,
            phase: (r * 0.55 + c * 0.8) % (Math.PI * 2),
            tier: (r + c) % 5 === 0 ? 2 : (r * 3 + c) % 4 === 0 ? 1 : 0,
          });
        }
      }
      nodes = built;
    };

    const updateSpotlight = (x: number, y: number, strength: number) => {
      const el = spotlightRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${(x - 320).toFixed(1)}px, ${(y - 320).toFixed(1)}px, 0)`;
      el.style.opacity = `${(0.26 + strength * 0.44).toFixed(3)}`;
    };

    const renderFrame = (timeMs: number, staticOnly = false) => {
      if (!width || !height) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const t = timeMs * 0.001;
      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * (staticOnly ? 1 : 0.08);
      pointer.x += (pointer.tx - pointer.x) * (staticOnly ? 1 : 0.12);
      pointer.y += (pointer.ty - pointer.y) * (staticOnly ? 1 : 0.12);

      // Idle ambient focal sweep when mouse is outside
      const idleX = width * 0.5 + Math.cos(t * 0.35) * Math.min(width * 0.18, 160);
      const idleY = height * 0.36 + Math.sin(t * 0.45) * Math.min(height * 0.1, 70);
      const focusX = pointer.x * pointer.strength + idleX * (1 - pointer.strength);
      const focusY = pointer.y * pointer.strength + idleY * (1 - pointer.strength);

      updateSpotlight(focusX, focusY, pointer.strength);

      const radius = width < 640 ? 135 : 205;
      const radiusSq = radius * radius;
      const nearNodes: Array<{ node: GridNode; boost: number }> = [];

      // Subtle architectural crosshairs in hero horizon
      ctx.strokeStyle = `rgba(${SILVER_RGB}, 0.032)`;
      ctx.lineWidth = 1;
      const centerHorizonY = Math.round(height * 0.48) + 0.5;
      const centerAxisX = Math.round(width * 0.5) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, centerHorizonY);
      ctx.lineTo(width, centerHorizonY);
      ctx.moveTo(centerAxisX, 0);
      ctx.lineTo(centerAxisX, height);
      ctx.stroke();

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const driftX = staticOnly ? 0 : Math.sin(t * 0.9 + n.phase) * 1.4;
        const driftY = staticOnly ? 0 : Math.cos(t * 0.75 + n.phase) * 1.4;

        const dx = n.bx - focusX;
        const dy = n.by - focusY;
        const distSq = dx * dx + dy * dy;

        let boost = 0;
        let pushX = 0;
        let pushY = 0;

        if (distSq < radiusSq && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / radius;
          boost = falloff * falloff * (0.42 + pointer.strength * 0.58);
          const force = falloff * (10 + pointer.strength * 14);
          pushX = (dx / dist) * force;
          pushY = (dy / dist) * force;
        }

        n.x = n.bx + driftX + pushX;
        n.y = n.by + driftY + pushY;

        if (boost > 0.14) {
          nearNodes.push({ node: n, boost });
        }

        const baseAlpha = n.tier === 2 ? 0.22 : n.tier === 1 ? 0.13 : 0.08;
        const dotRadius = (n.tier === 2 ? 1.55 : 1.05) + boost * 1.65;

        if (n.tier === 2 || boost > 0.22) {
          const crimsonMix = Math.min(1, boost * 1.1 + (n.tier === 2 ? 0.25 : 0));
          ctx.fillStyle =
            crimsonMix > 0.45
              ? `rgba(${CRIMSON_RGB}, ${(0.24 + boost * 0.72).toFixed(3)})`
              : `rgba(${SILVER_RGB}, ${(baseAlpha + boost * 0.52).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(${SILVER_RGB}, ${(baseAlpha + boost * 0.35).toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp micro-filaments linking highlighted nodes within interaction field
      if (nearNodes.length > 1) {
        const maxLinkDist = width < 640 ? 64 : 78;
        const maxLinkDistSq = maxLinkDist * maxLinkDist;
        ctx.lineWidth = 0.85;

        for (let i = 0; i < nearNodes.length; i++) {
          const a = nearNodes[i];
          for (let j = i + 1; j < nearNodes.length; j++) {
            const b = nearNodes[j];
            const ldx = a.node.x - b.node.x;
            const ldy = a.node.y - b.node.y;
            const lSq = ldx * ldx + ldy * ldy;
            if (lSq < maxLinkDistSq) {
              const linkFade = 1 - Math.sqrt(lSq) / maxLinkDist;
              const alpha = Math.min(0.45, Math.min(a.boost, b.boost) * linkFade * 0.65);
              if (alpha > 0.025) {
                ctx.strokeStyle = `rgba(${CRIMSON_RGB}, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(a.node.x, a.node.y);
                ctx.lineTo(b.node.x, b.node.y);
                ctx.stroke();
              }
            }
          }
        }
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible || pageHidden || reducedMotion) return;
      renderFrame(now, false);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion || !visible || pageHidden || rafId) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = section.getBoundingClientRect();
      pointer.active = true;
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      pageHidden = document.hidden;
      if (pageHidden) {
        stopLoop();
      } else if (reducedMotion) {
        renderFrame(0, true);
      } else {
        startLoop();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (!visible) {
          stopLoop();
        } else if (reducedMotion) {
          renderFrame(0, true);
        } else {
          startLoop();
        }
      },
      { threshold: 0.02 }
    );

    const ro = new ResizeObserver(() => {
      buildGrid();
      if (reducedMotion) {
        renderFrame(0, true);
      }
    });

    buildGrid();
    io.observe(section);
    ro.observe(section);

    if (reducedMotion) {
      renderFrame(0, true);
    } else {
      section.addEventListener("pointermove", onPointerMove, { passive: true });
      section.addEventListener("pointerleave", onPointerLeave, { passive: true });
      document.addEventListener("visibilitychange", onVisibilityChange);
      startLoop();
    }

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-[1]"
    >
      {/* Damped Pointer-Following Crimson & Silver Radial Glow */}
      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 h-[640px] w-[640px] rounded-full will-change-transform"
        style={{
          opacity: 0.28,
          background:
            "radial-gradient(circle, rgba(230,0,42,0.34) 0%, rgba(230,0,42,0.12) 34%, rgba(255,255,255,0.05) 58%, transparent 74%)",
          filter: "blur(24px)",
        }}
      />
      <canvas ref={canvasRef} className="block w-full h-full opacity-90" />
    </div>
  );
}
