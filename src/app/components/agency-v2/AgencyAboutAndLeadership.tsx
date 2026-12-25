import { Layers, Sparkles } from "lucide-react";
import { NumberOdometer, TextDecode } from "../ui/FueraMotionPrimitives";
import {
  FUERA_BRAND_ASSETS,
  FUERA_CONTACT,
  MARKETING_LEADERSHIP,
  TECH_LEADERSHIP,
  TESTIMONIALS,
} from "../../data/fueraAgencyV2Data";

interface ExecMember {
  name: string;
  role: string;
  badge: string;
  deptLabel: string;
  image: string;
  bio: string;
}

function LeadershipRowCard({ exec, highlighted }: { exec: ExecMember; highlighted?: boolean }) {
  return (
    <div className="rounded-2xl bg-[#f2f2f2] p-2.5">
      <div className="rounded-xl bg-white p-4 h-full flex flex-col justify-between gap-4 transition-shadow duration-300 hover:shadow-md">
        <div>
          <div className="relative w-full aspect-[4/4.2] rounded-xl overflow-hidden bg-[#ececec] mb-4">
            <img
              src={exec.image}
              alt={exec.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
            <span
              className={`absolute top-2.5 right-2.5 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] ${
                highlighted
                  ? "bg-[#e6002a] text-white"
                  : "bg-[#131313]/90 text-white"
              }`}
              style={{ fontFamily: "'Geist Mono', monospace" }}
            >
              {exec.badge}
            </span>
          </div>

          <h4 className="text-lg font-semibold text-[#131313] tracking-tight">{exec.name}</h4>
          <p
            className="text-xs font-medium uppercase tracking-[0.08em] text-[#585858] mt-1"
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            {exec.role}
          </p>
          <p className="text-sm text-[#585858] mt-2.5 leading-relaxed">{exec.bio}</p>
        </div>

        <div className="pt-3 border-t border-black/5 flex items-center justify-between text-[11px] text-[#585858]">
          <span>{exec.deptLabel}</span>
          <span>Bangalore HQ</span>
        </div>
      </div>
    </div>
  );
}

export default function AgencyAboutAndLeadership() {
  const firstQuote = TESTIMONIALS[0];

  return (
    <section id="about" className="section_about">
      <div className="padding-section-large" />
      <div className="padding-global">
        <div className="container-large">
          {/* Headline */}
          <div className="vertical-center">
            <div data-reveal="" className="tag">
              <div className="dot-square" />
              <TextDecode text="About FUERA" durationMs={380} />
            </div>
            <div className="spacer-large" />
            <div data-reveal="" className="max-width-medium is-41rem">
              <h2 className="title-wrap">
                <span>FUERA</span>{" "}
                <span>branches</span>{" "}
                <span>into</span>{" "}
                <span
                  aria-hidden="true"
                  className="title-icon inline-flex items-center justify-center rounded-full bg-[#131313] text-white h-12 w-12 shrink-0"
                >
                  <Layers size={22} />
                </span>{" "}
                <span>Engineering</span>{" "}
                <span className="text-[#585858]">Software</span>{" "}
                <span
                  aria-hidden="true"
                  className="title-icon inline-flex items-center justify-center rounded-full bg-[#e6002a] text-white h-12 w-12 shrink-0"
                >
                  <Sparkles size={22} />
                </span>{" "}
                <span className="text-[#585858]">and</span>{" "}
                <span className="text-[#585858]">Digital</span>{" "}
                <span className="text-[#585858]">Brand</span>{" "}
                <span className="text-[#585858]">Growth</span>
              </h2>
            </div>
          </div>

          <div className="spacer-section-large" />

          {/* Exact 4-Card Bento Metrics Layout */}
          <div className="about_layout">
            {/* Card 1 — FUERA Eagle Artwork & HQ */}
            <div data-about-card="" className="card_about bg-[#0d0d12]">
              <img
                src={FUERA_BRAND_ASSETS.eagleArt}
                loading="lazy"
                decoding="async"
                alt="FUERA Tech Solutions & Digital Marketing"
                className="img opacity-85"
              />
              <div
                aria-hidden="true"
                className="img"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(13,13,18,0.55) 0%, rgba(13,13,18,0.78) 100%)",
                }}
              />
              <div className="vertical-space-between">
                <div className="card_1-top">
                  <span
                    className="rounded-full bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1.5 text-xs text-white font-medium tracking-[0.1em] uppercase"
                    style={{ fontFamily: "'Geist Mono', monospace" }}
                  >
                    {FUERA_CONTACT.hqShort}
                  </span>
                  <div className="container-svg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                      <path d="M16 20V13H20V20H16ZM10 20V4H14V20H10ZM4 20V9H8V20H4Z" fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <div className="about_card-float">
                  <div className="text-wrap">
                    <NumberOdometer value={23} className="text-5xl font-semibold" />
                  </div>
                  <div className="spacer-small" />
                  <div className="text-weight-medium text-[#131313]">
                    Dedicated FUERA divisions: 09 Tech Solutions + 14 Digital Marketing tracks.
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div data-about-card="" className="card_about bg-subtle">
              <div>
                <div className="text-weight-medium text-[#131313]">In-House Execution &amp; SLAs</div>
                <div className="spacer-small" />
                <div className="text-wrap">
                  <NumberOdometer value={100} suffix="%" className="text-4xl font-semibold" />
                </div>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="avatars-wrap" data-avatar-fan="">
                    {TECH_LEADERSHIP.map((leader, idx) => (
                      <div
                        key={leader.name}
                        title={`${leader.name} — ${leader.role}`}
                        className={`avatar-item is-${idx + 1}`}
                      >
                        <img loading="lazy" src={leader.image} alt={leader.name} className="img object-top" />
                      </div>
                    ))}
                  </div>
                  <span
                    className="avatar-fan-meta text-[10px] uppercase tracking-[0.12em] text-[#585858]"
                    style={{ fontFamily: "'Geist Mono', monospace" }}
                  >
                    Executive Lead Team
                  </span>
                </div>
                <div className="spacer-small" />
                <div className="text-base text-weight-medium text-[#131313]">
                  “{firstQuote.quote}”
                </div>
                <div className="text-xs text-[#585858] mt-2">
                  — {firstQuote.author}, {firstQuote.company}
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div data-about-card="" className="card_about bg-green height-100">
              <div className="vertical-space-between">
                <div>
                  <div className="text-weight-medium text-white/95">Trusted Clients</div>
                  <div className="spacer-small" />
                  <div className="text-wrap text-white">
                    <NumberOdometer value={10} suffix="+" className="text-4xl font-semibold" durationMs={1150} />
                  </div>
                </div>
                <div className="text-base text-weight-medium text-white/95">
                  Brands scaling with FUERA across hospitality, 3D printing, fintech, events &amp; real estate.
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div data-about-card="" className="card_about bg-black">
              <div className="card_4-content">
                <div className="text-weight-medium text-color-on-primary">Cities Across India</div>
                <div className="text-wrap text-color-on-primary">
                  <NumberOdometer value={3} className="text-4xl font-semibold" durationMs={850} />
                </div>
              </div>
            </div>
          </div>

          {/* Integrated Verified FUERA Executive & Department Leadership */}
          <div className="pt-16">
            <div data-reveal="" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="tag mb-3">
                  <div className="dot-square" />
                  <TextDecode text="Executive & Department Teams" durationMs={460} />
                </div>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#131313]">
                  The leadership driving FUERA Tech Solutions &amp; Digital Marketing
                </h3>
              </div>
              <p className="text-sm text-[#585858] max-w-md">
                {FUERA_CONTACT.tagline} {FUERA_CONTACT.subBrand}
              </p>
            </div>

            {/* Department 01 — Main Executive Team & Tech Solutions */}
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e6002a]" />
                <span
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[#131313]"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  01 // Main Executive Team &amp; FUERA Tech Solutions
                </span>
              </div>
              <div data-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {TECH_LEADERSHIP.map((exec) => (
                  <LeadershipRowCard key={exec.name} exec={exec} highlighted />
                ))}
              </div>
            </div>

            {/* Department 02 — Digital & Field Marketing */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-[#131313]" />
                <span
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[#131313]"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  02 // FUERA Digital &amp; Field Marketing
                </span>
              </div>
              <div data-stagger="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {MARKETING_LEADERSHIP.map((exec) => (
                  <LeadershipRowCard key={exec.name} exec={exec} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="padding-section-large" />
    </section>
  );
}
