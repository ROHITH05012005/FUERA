import { useEffect, useRef, useState } from "react";

const DECODE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/•+#";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

interface TextDecodeProps {
  text: string;
  className?: string;
  /** Increment or change this key to replay decode cleanly on state switches */
  triggerKey?: string | number;
  durationMs?: number;
}

/**
 * Decodes technical / monospace typography left-to-right on scroll-enter or key change
 * without reflowing container dimensions and with clean full-string aria-label support.
 */
export function TextDecode({
  text,
  className = "",
  triggerKey,
  durationMs = 460,
}: TextDecodeProps) {
  const elRef = useRef<HTMLSpanElement | null>(null);
  const [rendered, setRendered] = useState(text);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el || prefersReducedMotion()) {
      setHasEntered(true);
      setRendered(text);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  useEffect(() => {
    if (!hasEntered || prefersReducedMotion()) {
      setRendered(text);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const lockedCount = Math.floor(progress * text.length);

      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " " || ch === "•" || ch === "—" || i < lockedCount) {
          out += ch;
        } else {
          out += DECODE_GLYPHS[(i * 7 + Math.floor(now / 36)) % DECODE_GLYPHS.length];
        }
      }
      setRendered(out);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setRendered(text);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasEntered, text, triggerKey, durationMs]);

  return (
    <span ref={elRef} className={className} aria-label={text}>
      <span aria-hidden="true">{rendered}</span>
    </span>
  );
}

interface NumberOdometerProps {
  value: number | string;
  prefix?: string;
  suffix?: string;
  className?: string;
  durationMs?: number;
}

/**
 * Vertical mechanical digit drum odometer for stat & telemetry typography.
 * Scrolls digit columns via GPU translate3d on scroll-enter and preserves
 * clean numeric text under prefers-reduced-motion.
 */
export function NumberOdometer({
  value,
  prefix = "",
  suffix = "",
  className = "",
  durationMs = 950,
}: NumberOdometerProps) {
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reduced) {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const raw = String(value);
  const fullLabel = `${prefix}${raw}${suffix}`;

  if (reduced) {
    return (
      <span ref={rootRef} className={`tabular-nums inline-flex items-baseline ${className}`.trim()}>
        {fullLabel}
      </span>
    );
  }

  return (
    <span
      ref={rootRef}
      aria-label={fullLabel}
      className={`tabular-nums inline-flex items-baseline leading-none ${className}`.trim()}
    >
      {prefix && <span aria-hidden="true">{prefix}</span>}
      {raw.split("").map((char, idx) => {
        const digit = /\d/.test(char) ? parseInt(char, 10) : null;
        if (digit === null) {
          return (
            <span key={`${char}-${idx}`} aria-hidden="true">
              {char}
            </span>
          );
        }
        return (
          <span
            key={idx}
            aria-hidden="true"
            className="inline-block h-[1.06em] overflow-hidden align-top"
          >
            <span
              className="flex flex-col will-change-transform"
              style={{
                transform: active
                  ? `translate3d(0, -${digit * 10}%, 0)`
                  : "translate3d(0, 0%, 0)",
                transitionProperty: "transform",
                transitionDuration: `${durationMs + idx * 120}ms`,
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n} className="block h-[1.06em] leading-[1.06em]">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
}

interface CheckmarkDrawProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

/**
 * Self-drawing vector checkmark confirmation SVG via CSS stroke-dashoffset.
 */
export function CheckmarkDraw({
  size = 18,
  className = "",
  strokeWidth = 2.5,
}: CheckmarkDrawProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`.trim()}
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth={strokeWidth}
      />
      <path
        d="M7.5 12.5L10.6 15.6L16.8 9"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="fuera-checkmark-path"
      />
    </svg>
  );
}

/**
 * Executes a Dark Mode Wipe transition radially from the toggle trigger point using the
 * View Transitions API when supported, falling back cleanly when unavailable.
 */
export function triggerDarkModeWipe(
  originEl: HTMLElement | null,
  applyTheme: () => void
) {
  const reduced = prefersReducedMotion();
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };

  if (reduced || typeof doc.startViewTransition !== "function") {
    applyTheme();
    return;
  }

  const rect = originEl?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
  const y = rect ? rect.top + rect.height / 2 : 36;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = doc.startViewTransition(() => {
    applyTheme();
  });

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius.toFixed(0)}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 540,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(() => {
      // Theme update already applied safely
    });
}
