import * as React from "react";

/**
 * Clean geometric/crimson atmospheric fallback shown automatically whenever WebGL2
 * is unavailable or disabled on the client device.
 */
export const FuratechWebGLFallback: React.FC<{
  activeChapter: number;
  reducedMotion?: boolean;
}> = ({ activeChapter, reducedMotion = false }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle geometric vector spine & orbital energy geometry */}
      <svg
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-45"
      >
        <defs>
          <radialGradient id="furatech-fb-core" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#C90024" stopOpacity="0.34" />
            <stop offset="45%" stopColor="#700014" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="furatech-fb-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C90024" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#F5F5F5" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#700014" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <rect width="1600" height="1000" fill="url(#furatech-fb-core)" />

        {/* Concentric cybernetic calibration rings */}
        <circle
          cx="800"
          cy="500"
          r={240 + (activeChapter % 3) * 36}
          fill="none"
          stroke="url(#furatech-fb-line)"
          strokeWidth="1.2"
          strokeDasharray="8 14"
          className={reducedMotion ? "" : "origin-center animate-[spin_45s_linear_infinite]"}
        />
        <circle
          cx="800"
          cy="500"
          r={380 - (activeChapter % 2) * 28}
          fill="none"
          stroke="#C90024"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 18"
        />

        {/* Sculpted kinetic spline path */}
        <path
          d="M 140 820 C 320 640, 480 260, 820 380 C 1120 485, 1180 760, 1480 680"
          fill="none"
          stroke="url(#furatech-fb-line)"
          strokeWidth="2.4"
        />
        <path
          d="M 180 860 C 420 560, 620 200, 920 340 C 1220 480, 1280 820, 1520 710"
          fill="none"
          stroke="#C90024"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Focal sensor nodes */}
        <circle cx="800" cy="500" r="8" fill="#C90024" fillOpacity="0.8" />
        <line x1="740" y1="500" x2="860" y2="500" stroke="#C90024" strokeOpacity="0.4" strokeWidth="1" />
        <line x1="800" y1="440" x2="800" y2="560" stroke="#C90024" strokeOpacity="0.4" strokeWidth="1" />
      </svg>
    </div>
  );
};
