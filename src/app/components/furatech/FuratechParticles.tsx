import * as React from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  crimson: boolean;
  alpha: number;
}

/**
 * Lightweight, GPU-friendly ambient telemetry particle field for FUraTech Solutions.
 * Respects `prefers-reduced-motion` and pauses RAF automatically when scrolled off screen.
 */
export const FuratechParticles: React.FC<{
  reducedMotion?: boolean;
  className?: string;
}> = ({ reducedMotion = false, className = "" }) => {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let visible = true;
    const count = 28;

    // Deterministic seeded PRNG so particles stay tasteful and balanced
    let seed = 2026;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: rnd(),
      y: rnd(),
      vx: (rnd() - 0.5) * 0.00018,
      vy: -0.00008 - rnd() * 0.00022,
      r: idx % 4 === 0 ? 1.8 : 1.0 + rnd() * 0.8,
      crimson: idx % 3 === 0,
      alpha: 0.16 + rnd() * 0.34,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reducedMotion && !raf) {
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(canvas);

    function draw() {
      raf = 0;
      if (!ctx || !canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -0.02) p.y = 1.02;
          if (p.x < -0.02) p.x = 1.02;
          if (p.x > 1.02) p.x = -0.02;
        }
        const px = p.x * w;
        const py = p.y * h;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.crimson
          ? `rgba(201, 0, 36, ${p.alpha})`
          : `rgba(245, 245, 245, ${p.alpha * 0.65})`;
        ctx.fill();
      }

      if (!reducedMotion && visible) {
        raf = requestAnimationFrame(draw);
      }
    }

    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
};
