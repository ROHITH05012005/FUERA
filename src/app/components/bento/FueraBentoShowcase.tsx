import * as React from "react";
import { ArrowRight, Sun, Moon } from "lucide-react";

interface FueraBentoShowcaseProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onNavigateTech: () => void;
  onNavigateMarketing: () => void;
  onScrollToSection: (id: string) => void;
  onStartProject: (scope?: string) => void;
}

export const FueraBentoShowcase: React.FC<FueraBentoShowcaseProps> = ({
  theme,
  onToggleTheme,
  onNavigateTech,
  onNavigateMarketing,
  onScrollToSection,
  onStartProject,
}) => {
  const gridRef = React.useRef<HTMLDivElement | null>(null);
  const rigRef = React.useRef<HTMLDivElement | null>(null);

  // Staggered reveal, count-up numbers, scroll parallax, and smooth 3D pointer tilt
  React.useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.querySelector(".fuera-bento-root");
    if (!root) return;

    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-r]"));
    els.forEach((el, k) => {
      if (el.classList.contains("bento-tile")) {
        el.style.setProperty("--d", `${(k % 7) * 65}ms`);
      }
    });

    const countUp = (el: HTMLElement) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const to = parseFloat(el.dataset.count || "0");
      const dec = Number(el.dataset.dec || "0");
      let t0: number | null = null;
      const step = (ts: number) => {
        t0 = t0 ?? ts;
        const p = Math.min((ts - t0) / 1400, 1);
        const v = to * (1 - Math.pow(1 - p, 4));
        el.textContent = v.toFixed(dec);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window && !rm) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              target.classList.add("in");
              target.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
              io?.unobserve(target);
            }
          });
        },
        { threshold: 0.12 }
      );
      els.forEach((el) => io?.observe(el));
    } else {
      els.forEach((el) => {
        el.classList.add("in");
        el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
      });
    }

    // Parallax hardware rig depth on scroll
    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      if (rm || !rigRef.current) return;
      const r = rigRef.current.getBoundingClientRect();
      const d = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      rigRef.current.style.setProperty("--py", `${(d * -26).toFixed(1)}px`);
      rigRef.current.style.setProperty("--py2", `${(d * -54).toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    updateParallax();

    // Smooth interpolated 3D pointer tilt on browser & laptop hardware mockups
    const cleanups: Array<() => void> = [];
    if (!rm) {
      root.querySelectorAll<HTMLElement>(".bento-tilt").forEach((el) => {
        let tx = 0;
        let ty = 0;
        let cx = 0;
        let cy = 0;
        let raf = 0;
        const loop = () => {
          cx += (tx - cx) * 0.12;
          cy += (ty - cy) * 0.12;
          el.style.setProperty("--rx", `${cx.toFixed(2)}deg`);
          el.style.setProperty("--ry", `${cy.toFixed(2)}deg`);
          if (Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) {
            raf = requestAnimationFrame(loop);
          } else {
            raf = 0;
          }
        };
        const go = () => {
          if (!raf) raf = requestAnimationFrame(loop);
        };
        const onMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          tx = ((e.clientY - rect.top) / rect.height - 0.5) * -9;
          ty = ((e.clientX - rect.left) / rect.width - 0.5) * 11;
          go();
        };
        const onLeave = () => {
          tx = 0;
          ty = 0;
          go();
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          if (raf) cancelAnimationFrame(raf);
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      {/* ── SECTION 1: 7-COLUMN INTERACTIVE FUERA BENTO PRESENTATION GRID ── */}
      <section id="bento-stage" data-bento-sec="1" className="bento-sec pt-4">
        <div ref={gridRef} className="bento-grid">
          {/* Tile A: 50+ Verified Partner Brands */}
          <div
            className="bento-tile b-A cursor-pointer"
            data-r=""
            onClick={() => onScrollToSection("case-studies")}
            title="View Verified Partner Brands"
          >
            <div className="bento-orb">
              <span data-count="50" data-dec="0">
                50
              </span>
              +
            </div>
            <small>Partner brands</small>
          </div>

          {/* Tile B: Two Unified Divisions & Palette */}
          <div className="bento-tile b-B bento-dark-tile" data-r="">
            <div className="bento-tok">
              <i style={{ "--c": "#e6002a" } as React.CSSProperties} />
              <i style={{ "--c": "#c90024" } as React.CSSProperties} />
              <i style={{ "--c": "#f5f5f7" } as React.CSSProperties} />
              <i style={{ "--c": "#700014" } as React.CSSProperties} />
              <i style={{ "--c": "#24242c" } as React.CSSProperties} />
              <i style={{ "--c": "#0a84ff" } as React.CSSProperties} />
            </div>
            <small>01 Tech · 02 Marketing</small>
          </div>

          {/* Tile C: Custom Engineering */}
          <div
            className="bento-tile b-C cursor-pointer"
            data-r=""
            onClick={() => onScrollToSection("departments-services")}
          >
            <div className="bento-big">
              AI, ERP
              <br />
              &amp; Apps
            </div>
            <small>Software · Cloud · BI</small>
          </div>

          {/* Tile D: 02 Digital Marketing Studio */}
          <div
            className="bento-tile b-D bento-scene cursor-pointer"
            data-r=""
            onClick={onNavigateMarketing}
            title="Enter FUERA Digital Marketing Studio"
          >
            <div className="bento-mini">
              <i />
              <i />
            </div>
            <small>02 Digital Mktg</small>
          </div>

          {/* Tile E: 12+ Cities Reach */}
          <div className="bento-tile b-E" data-r="">
            <div className="bento-wire">
              <i />
              <i />
              <i />
            </div>
            <small>
              <b data-count="12" data-dec="0">
                12
              </b>
              + cities India
            </small>
          </div>

          {/* Tile F: 01 FUERA Tech Solutions -> Launches 3D Dragon */}
          <button
            type="button"
            onClick={onNavigateTech}
            className="bento-tile b-F bento-gr cursor-pointer text-center"
            data-r=""
          >
            <div className="bento-big">
              FUERA Tech
              <br />
              Solutions 3D
            </div>
            <small>Interactive 3D Stage →</small>
          </button>

          {/* Tile G: Core Capabilities & Services */}
          <div
            className="bento-tile b-G cursor-pointer"
            data-r=""
            onClick={() => onScrollToSection("departments-services")}
          >
            <div className="bento-devs">
              <div className="bento-d1" />
              <div className="bento-d2" />
            </div>
            <small>9 Tech · 14 Growth Divisions</small>
          </div>

          {/* Tile M (Centerpiece 3×2): Interactive 3D-Tilt FUERA Showcase Duo */}
          <div className="bento-tile b-M bento-hero-tile" data-r="">
            <div className="bento-duo">
              <div className="bento-brow bento-tilt">
                <div className="bento-bar">
                  <b />
                  <b />
                  <b />
                </div>
                <div className="bento-site">
                  <h4>
                    Growth Powered
                    <br />
                    by Strategy.
                  </h4>
                  <div className="bento-site-row">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="flex items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={onNavigateTech}
                      className="bento-cta-pill cursor-pointer"
                    >
                      01 Tech 3D
                    </button>
                    <button
                      type="button"
                      onClick={onNavigateMarketing}
                      className="text-[10px] font-bold tracking-wider uppercase opacity-80 hover:opacity-100 hover:text-[#e6002a] transition-colors cursor-pointer"
                    >
                      02 Studio →
                    </button>
                  </div>
                </div>
              </div>
              <div className="bento-ph-mini" />
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="text-[15px] sm:text-[16px] font-bold tracking-tight">
                Two Branches · One FUERA
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={onNavigateTech}
                  className="px-3.5 py-1.5 rounded-full bg-[#e6002a] hover:bg-[#c90024] text-white text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span>01 Tech Solutions</span>
                  <ArrowRight size={12} />
                </button>
                <button
                  type="button"
                  onClick={onNavigateMarketing}
                  className="px-3.5 py-1.5 rounded-full border border-[var(--border)] hover:border-[#e6002a] text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span>02 Digital Marketing</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </div>

          {/* Tile R1: Verified Speed SLA Chip */}
          <div className="bento-tile b-R1" data-r="">
            <div className="bento-chip">
              <div>
                SPEED
                <br />
                <span>
                  &lt;
                  <b data-count="1.5" data-dec="1">
                    1.5
                  </b>
                  s
                </span>
              </div>
            </div>
            <small>Verified load SLA</small>
          </div>

          {/* Tile R2: 100% In-House Execution Meter */}
          <div className="bento-tile b-R2" data-r="">
            <div className="bento-bat" />
            <small>
              In-House{" "}
              <b data-count="100" data-dec="0">
                100
              </b>
              %
            </small>
          </div>

          {/* Tile H: Verified 3× Average Growth Impact */}
          <div className="bento-tile b-H" data-r="">
            <div className="bento-thin" />
            <small>
              <b data-count="3" data-dec="0">
                3
              </b>
              × Average Growth Impact
            </small>
          </div>

          {/* Tile S: Code + Creative Synergy */}
          <div
            className="bento-tile b-S cursor-pointer"
            data-r=""
            onClick={() => onScrollToSection("synergy-matrix")}
          >
            <div className="bento-big">
              Code +
              <br />
              Growth
            </div>
            <small>Synergy matrix</small>
          </div>

          {/* Tile V: Full-Funnel Channels */}
          <div
            className="bento-tile b-V cursor-pointer"
            data-r=""
            onClick={() => onScrollToSection("departments-services")}
          >
            <div className="bento-three">
              <i className="b-l" />
              <i className="b-tb" />
              <i className="b-p" />
            </div>
            <small>SEO · Ads · Reels · ORM</small>
          </div>

          {/* Tile T: Verified RetailX Return */}
          <div
            className="bento-tile b-T bento-ti cursor-pointer"
            data-r=""
            onClick={() => onScrollToSection("case-studies")}
          >
            <div className="bento-big">
              <span data-count="420" data-dec="0">
                420
              </span>
              %
              <br />
              ROI
            </div>
            <small>RetailX verified</small>
          </div>

          {/* Tile L: Interactive Light & Dark Theme Switcher Tile */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="bento-tile b-L cursor-pointer"
            data-r=""
            title="Switch between Dark and Light mode"
          >
            <div className="bento-lm">
              <i />
              <i />
            </div>
            <small className="inline-flex items-center gap-1.5">
              {theme === "dark" ? <Moon size={12} className="text-[#e6002a]" /> : <Sun size={12} className="text-[#e6002a]" />}
              <span>Light &amp; Dark mode · Tap to switch</span>
            </small>
          </button>

          {/* Tile K: 24h Consultation CTA */}
          <button
            type="button"
            onClick={() => onStartProject("Both Departments (Full Spectrum Integration)")}
            className="bento-tile b-K bento-blue cursor-pointer"
            data-r=""
          >
            <div className="bento-big">
              Start
              <br />
              Project
            </div>
            <small>24h Bangalore SLA</small>
          </button>

          {/* Tile O: Technical SEO Code */}
          <div className="bento-tile b-O" data-r="">
            <div className="bento-code">
              JSON-LD
              <br />
              &lt;meta&gt;
            </div>
            <small>Top 3 Google SEO</small>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: PARALLAX FUERA SHOWCASE STAGE ── */}
      <section id="showcase-stage" data-bento-sec="2" className="bento-sec">
        <div className="bento-show" data-r="">
          <span className="text-[11px] font-mono font-bold tracking-[0.26em] text-[#e6002a] uppercase">
            GROWTH POWERED BY STRATEGY · BANGALORE HQ
          </span>
          <h2>Technology &amp; Marketing Engineered Under One Roof.</h2>
          <p className="bento-show-sub">
            FUERA Tech Solutions (9 engineering divisions) and FUERA Digital Marketing (14 full-funnel divisions: SEO, GBP, social, video, paid ads, influencers, branding, WhatsApp/email, e-commerce, field/events, leads &amp; ORM).
          </p>

          <div ref={rigRef} className="bento-rig">
            <div className="bento-lap bento-tilt">
              <div className="bento-lap-site">
                <div className="space-y-3">
                  <h4>
                    Build.
                    <br />
                    Rank.
                    <br />
                    Scale.
                  </h4>
                  <button
                    type="button"
                    onClick={onNavigateTech}
                    className="bento-cta-pill cursor-pointer"
                    style={{ width: 132, height: 28, fontSize: 10 }}
                  >
                    Enter 01 Tech 3D →
                  </button>
                </div>
                <div className="bento-blob" />
              </div>
            </div>
            <div className="bento-rig-ph" />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onNavigateTech}
              className="bento-cta-btn"
            >
              <span>Launch 01 Tech Solutions (3D Dragon)</span>
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={onNavigateMarketing}
              className="px-6 py-3.5 rounded-full border border-[var(--border)] bg-[var(--tile)] hover:border-[#e6002a] text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>Explore 02 Digital Marketing Studio</span>
              <ArrowRight size={15} className="text-[#e6002a]" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
