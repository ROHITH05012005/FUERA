import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowUpRight, Cpu, Layers, Megaphone } from "lucide-react";
import {
  MARKETING_SERVICES,
  OVERVIEW_PILLARS,
  TECH_SERVICES,
} from "../../data/fueraAgencyV2Data";

interface AgencyServicesAndDivisionsProps {
  onEnquire: (scope?: string) => void;
}

type DeptTab = "all" | "tech" | "marketing";

function PillarIcon({ pillarKey }: { pillarKey: string }) {
  if (pillarKey === "tech") return <Cpu size={22} className="text-[#131313]" />;
  if (pillarKey === "marketing") return <Megaphone size={22} className="text-[#131313]" />;
  return <Layers size={22} className="text-[#131313]" />;
}

export default function AgencyServicesAndDivisions({
  onEnquire,
}: AgencyServicesAndDivisionsProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<DeptTab>("all");

  const visibleDivisions =
    activeTab === "tech"
      ? TECH_SERVICES
      : activeTab === "marketing"
      ? MARKETING_SERVICES
      : [...TECH_SERVICES, ...MARKETING_SERVICES];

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
                <div>Services</div>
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
                    className={`service_card ${card.variantClass} swiper-slide`}
                  >
                    <div role="list" className="service_list">
                      <div role="listitem" className="services_card">
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() => onEnquire(card.scope)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") onEnquire(card.scope);
                          }}
                          className="service_container cursor-pointer"
                        >
                          <div className="service_content">
                            <div className="container-icon bg-green">
                              <PillarIcon pillarKey={card.key} />
                            </div>
                            <div>
                              <div
                                className="text-[11px] uppercase tracking-[0.12em] text-[#585858] mb-1.5"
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
                          <div className={`service_img ${card.imgClass} bg-[#0d0d12]`}>
                            <img
                              src={card.imageSrc}
                              loading="lazy"
                              alt={card.title}
                              className="w-full h-full object-contain p-3"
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
                    <div>Full Capability Architecture • 23 Divisions</div>
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#131313]">
                    Explore FUERA Tech Solutions &amp; Digital Marketing
                  </h3>
                </div>

                {/* Department Filter Tabs */}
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
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] transition-all cursor-pointer border-0 ${
                          active
                            ? "bg-[#131313] text-[#d6fd70] shadow-sm"
                            : "bg-transparent text-[#585858] hover:text-[#131313]"
                        }`}
                        style={{ fontFamily: "'Geist Mono', monospace" }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleDivisions.map((svc) => {
                  const IconComponent = svc.icon;
                  const isTech = svc.dept === "tech";
                  return (
                    <div
                      key={`${svc.dept}-${svc.id}`}
                      className="rounded-xl bg-white p-5 flex flex-col justify-between gap-5 transition-shadow duration-300 hover:shadow-md border border-black/[0.04]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div className="flex items-center gap-3">
                            <div
                              className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                                isTech
                                  ? "bg-[#131313] text-[#d6fd70]"
                                  : "bg-[#d6fd70] text-[#131313]"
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
                          onClick={() => navigate(svc.slug)}
                          className="text-xs font-medium text-[#585858] hover:text-[#131313] transition-colors bg-transparent border-0 p-0 cursor-pointer"
                        >
                          Division Details →
                        </button>
                        <button
                          type="button"
                          onClick={() => onEnquire(svc.scope)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#131313] text-[#d6fd70] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] border-0 cursor-pointer hover:bg-[#2f2f2f] transition-colors"
                          style={{ fontFamily: "'Geist Mono', monospace" }}
                        >
                          <span>Scope</span>
                          <ArrowUpRight size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <div className="padding-section-large" />
      </section>
    </>
  );
}
