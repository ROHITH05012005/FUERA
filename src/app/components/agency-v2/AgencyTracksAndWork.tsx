import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { TextDecode } from "../ui/FueraMotionPrimitives";
import {
  ALL_CASE_STUDIES,
  FUERA_BRAND_ASSETS,
  SUCCESSFUL_CLIENTS,
  TESTIMONIALS,
} from "../../data/fueraAgencyV2Data";

export default function AgencyTracksAndWork() {
  const navigate = useNavigate();
  const workSectionRef = useRef<HTMLElement | null>(null);
  const [activeWorkSlide, setActiveWorkSlide] = useState(0);

  useEffect(() => {
    const section = workSectionRef.current;
    if (!section) return;
    const onWorkSlide = (e: Event) => {
      const idx = (e as CustomEvent<{ index: number }>).detail?.index;
      if (typeof idx === "number") {
        setActiveWorkSlide(idx);
      }
    };
    section.addEventListener("fuera:work-slide", onWorkSlide);
    return () => section.removeEventListener("fuera:work-slide", onWorkSlide);
  }, []);

  return (
    <>
      {/* Section 06 — FUERA Partner Testimonials Carousel (FUERA Brand Surfaces, Zero Stock Faces) */}
      <section id="testimonials" className="section_testimonials">
        <div className="padding-section-medium" />
        <div className="padding-global">
          <div className="container-large">
            <div>
              <div data-reveal="right" className="tag">
                <div className="dot-square" />
                <TextDecode text="Client Feedback" durationMs={400} />
              </div>
              <div className="spacer-medium" />
              <h2 data-reveal="right">What partner brands say about FUERA</h2>
              <div className="spacer-medium" />
              <div className="testi_wrap">
                <div data-reveal="right" className="text-color-secondary max-w-xl">
                  Verified feedback from retail, healthcare, real estate, and education teams partnering with FUERA in Bangalore.
                </div>
                <div className="arrows_wrap is-testimonals hide-mobile-landscape">
                  <button type="button" aria-label="Previous testimonial" className="arrow_container slide_prev border-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                      <path d="M7.828 13.0007L20 13.0007L20 11.0007L7.828 11.0007L13.192 5.63666L11.778 4.22266L4 12.0007L11.778 19.7787L13.192 18.3647L7.828 13.0007Z" fill="currentColor" />
                    </svg>
                  </button>
                  <button type="button" aria-label="Next testimonial" className="arrow_container slide_next border-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                      <path d="M16.172 13.0007L4 13.0007L4 11.0007L16.172 11.0007L10.808 5.63666L12.222 4.22266L20 12.0007L12.222 19.7787L10.808 18.3647L16.172 13.0007Z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="spacer-section-medium" />

            <div className="testi_swiper">
              <div className="swiper">
                <div className="testimonials_cards swiper-wrapper">
                  {TESTIMONIALS.map((item) => (
                    <div
                      key={item.author}
                      className="testimonials_card swiper-slide bg-[#131313] border border-white/10"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 80% 15%, rgba(230,0,42,0.16) 0%, transparent 55%), linear-gradient(160deg, #16161a 0%, #0b0b0e 100%)",
                      }}
                    >
                      <div className="testimonials_logo-container flex items-center justify-between gap-2">
                        <span
                          className="inline-block rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] text-[#ff3b5c] uppercase tracking-[0.1em]"
                          style={{ fontFamily: "'Geist Mono', monospace" }}
                        >
                          {item.dept}
                        </span>
                        <img
                          src={FUERA_BRAND_ASSETS.eagleEmblem}
                          alt=""
                          aria-hidden="true"
                          className="h-7 w-7 object-contain opacity-65"
                        />
                      </div>

                      <div className="testimonial_card-container mt-auto">
                        <div className="relative text-color-on-primary">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 32 32" fill="none" className="icon-1x1-large mb-3 text-[#e6002a]">
                            <path d="M3.33398 6.66797H14.6673V16.868L8.69132 25.3346H5.06065L8.61532 17.3346H3.33398V6.66797ZM17.334 6.66797H28.6673V16.868L22.6913 25.3346H19.0607L22.6153 17.3346H17.334V6.66797Z" fill="currentColor" />
                          </svg>
                          <div className="text-lg leading-relaxed text-white/95">“{item.quote}”</div>
                          <div className="spacer-large" />
                          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-sm text-white/80">
                            <span className="font-semibold text-white">{item.author}</span>
                            <span className="text-xs text-[#ff3b5c]">{item.company}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="arrows_wrap is-testimonals-phone">
                <button type="button" aria-label="Previous testimonial" className="arrow_container slide_prev border-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                    <path d="M7.828 13.0007L20 13.0007L20 11.0007L7.828 11.0007L13.192 5.63666L11.778 4.22266L4 12.0007L11.778 19.7787L13.192 18.3647L7.828 13.0007Z" fill="currentColor" />
                  </svg>
                </button>
                <button type="button" aria-label="Next testimonial" className="arrow_container slide_next border-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                    <path d="M16.172 13.0007L4 13.0007L4 11.0007L16.172 11.0007L10.808 5.63666L12.222 4.22266L20 12.0007L12.222 19.7787L10.808 18.3647L16.172 13.0007Z" fill="currentColor" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="padding-section-medium" />
      </section>

      {/* Section 08 — Verified FUERA Case Studies & Collaborations (Drag Left Track) */}
      <section ref={workSectionRef} id="work" className="section_blog">
        <div className="padding-section-large" />
        <div className="padding-global">
          <div className="container-large">
            <div className="horizontal-bottom is-between flex-wrap gap-6">
              <div>
                <div data-reveal="right" className="tag">
                  <div className="dot-square" />
                  <TextDecode text="FUERA Collaborations & Case Studies" durationMs={480} />
                </div>
                <div className="spacer-medium" />
                <h2 data-reveal="right">Real client results &amp; collaborations</h2>
                <div className="spacer-medium" />
                <div data-reveal="right" className="text-color-secondary max-w-xl">
                  Explore delivered engineering and performance marketing work alongside FUERA&apos;s verified client collaborations across India.
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span
                  data-drag-left-cue=""
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f2f2f2] border border-black/[0.08] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.1em] text-[#131313]"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  <TextDecode
                    text={`← Drag Left • ${String(activeWorkSlide + 1).padStart(2, "0")} / ${String(ALL_CASE_STUDIES.length).padStart(2, "0")}`}
                    triggerKey={activeWorkSlide}
                    durationMs={340}
                  />
                </span>
                <div className="arrows_wrap">
                  <button type="button" aria-label="Previous case study" className="arrow_container slide_prev border-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                      <path d="M7.828 13.0007L20 13.0007L20 11.0007L7.828 11.0007L13.192 5.63666L11.778 4.22266L4 12.0007L11.778 19.7787L13.192 18.3647L7.828 13.0007Z" fill="currentColor" />
                    </svg>
                  </button>
                  <button type="button" aria-label="Next case study" className="arrow_container slide_next border-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                      <path d="M16.172 13.0007L4 13.0007L4 11.0007L16.172 11.0007L10.808 5.63666L12.222 4.22266L20 12.0007L12.222 19.7787L10.808 18.3647L16.172 13.0007Z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/case-studies")}
                  className="button is-dark-lime"
                >
                  <div className="text-button-wrap">
                    <div>View All</div>
                  </div>
                </button>
              </div>
            </div>

            <div className="spacer-section-medium" />

            <div className="blog_swiper">
              <div className="swiper cursor-grab active:cursor-grabbing">
                <div role="list" className="blog_track swiper-wrapper">
                  {ALL_CASE_STUDIES.map((cs, idx) => (
                    <div
                      key={cs.client}
                      role="listitem"
                      tabIndex={0}
                      onClick={() => navigate("/case-studies")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          navigate("/case-studies");
                        }
                      }}
                      className="blog_card swiper-slide bg-[#131313] border border-black/10"
                    >
                      <img
                        src={
                          idx % 2 === 0
                            ? FUERA_BRAND_ASSETS.cardLaptop
                            : FUERA_BRAND_ASSETS.cardMegaphone
                        }
                        loading="lazy"
                        decoding="async"
                        alt={`${cs.client} — ${cs.dept}`}
                        className="img opacity-35"
                      />
                      <div
                        aria-hidden="true"
                        className="img"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(19,19,19,0.35) 0%, rgba(19,19,19,0.95) 85%)",
                        }}
                      />
                      <div className="blog_card-content flex flex-col justify-between h-full">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] text-white uppercase tracking-[0.1em]"
                            style={{ fontFamily: "'Geist Mono', monospace" }}
                          >
                            {cs.dept}
                          </span>
                          <span
                            className="rounded-full bg-[#e6002a] px-3 py-1 text-[11px] font-semibold text-white"
                            style={{ fontFamily: "'Geist Mono', monospace" }}
                          >
                            {cs.result}
                          </span>
                        </div>

                        <div className="mt-auto">
                          <div className="text-xs text-[#ff3b5c] uppercase tracking-[0.08em] mb-1">
                            {cs.industry}
                          </div>
                          <h3 className="text-xl text-color-on-primary mb-2">
                            {cs.client} — {cs.metrics[0]}
                          </h3>
                          <p className="text-sm text-white/80 line-clamp-2 mb-3">{cs.solution}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {cs.metrics.map((m) => (
                              <span
                                key={m}
                                className="rounded-full bg-white/10 border border-white/10 px-2.5 py-0.5 text-[11px] text-white/90"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="padding-section-large" />
      </section>

      {/* Section 09 — Our Successful Clients (Opens Full 13-Client Directory) */}
      <section id="clients" className="bg-[#f2f2f2] border-t border-black/[0.06]">
        <div className="padding-section-medium" />
        <div className="padding-global">
          <div className="container-large">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <div data-reveal="right" className="tag mb-3">
                  <div className="dot-square" />
                  <TextDecode text="Our Successful Clients" durationMs={400} />
                </div>
                <h2 data-reveal="right" className="text-[#131313]">
                  Our Successful Clients
                </h2>
                <p data-reveal="right" className="text-color-secondary max-w-2xl mt-3">
                  Trusted by 10+ businesses and creators partnering with FUERA across hospitality, 3D printing, fintech, events, fashion, real estate, healthcare, e-commerce, and education.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate("/clients")}
                className="button is-dark-lime shrink-0 self-start lg:self-auto"
              >
                <div className="text-button-wrap inline-flex items-center gap-2">
                  <span>View All Clients ({SUCCESSFUL_CLIENTS.length})</span>
                  <ArrowUpRight size={15} />
                </div>
              </button>
            </div>

            {/* Signature Featured Client Cards — Clicking Any Card Opens the Full Directory */}
            <div data-collab-grid="" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SUCCESSFUL_CLIENTS.slice(0, 6).map((client, idx) => (
                <button
                  key={client.slug}
                  type="button"
                  data-collab-tile=""
                  onClick={() => navigate(`/clients?client=${client.slug}`)}
                  className="text-left rounded-2xl bg-white p-5 sm:p-6 border border-black/[0.06] flex flex-col justify-between gap-5 transition-[border-color,box-shadow,transform] duration-300 hover:border-[#e6002a]/40 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#585858]"
                        style={{ fontFamily: "'Geist Mono', monospace" }}
                      >
                        CLIENT {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full bg-[#f2f2f2] px-3 py-1 text-[11px] font-medium text-[#131313]">
                        {client.sector}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-[#131313] tracking-tight mb-1.5">
                      {client.name}
                    </h3>
                    <p className="text-sm text-[#585858] leading-relaxed">
                      {client.engagement}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between gap-3 w-full">
                    <span
                      className="text-[11px] uppercase tracking-[0.1em] text-[#e6002a] font-medium"
                      style={{ fontFamily: "'Geist Mono', monospace" }}
                    >
                      {client.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#131313]">
                      Open Client <ArrowUpRight size={14} className="text-[#e6002a]" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Portfolio Client Preview Strip & Open-All Action */}
            <div className="mt-6 rounded-2xl bg-[#131313] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#e6002a]" aria-hidden="true" />
                  <span
                    className="text-[11px] uppercase tracking-[0.14em] text-white/75"
                    style={{ fontFamily: "'Geist Mono', monospace" }}
                  >
                    +7 Delivered Case Study Clients • {SUCCESSFUL_CLIENTS.length} Total Verified Clients
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUCCESSFUL_CLIENTS.slice(6).map((client) => (
                    <button
                      key={client.slug}
                      type="button"
                      onClick={() => navigate(`/clients?client=${client.slug}`)}
                      className="rounded-full bg-white/10 hover:bg-[#e6002a] border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
                    >
                      {client.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate("/clients")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e6002a] hover:bg-[#c40024] text-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] transition-colors shrink-0 border-0 cursor-pointer"
                style={{ fontFamily: "'Geist Mono', monospace" }}
              >
                <span>Open All {SUCCESSFUL_CLIENTS.length} Clients</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>
        <div className="padding-section-medium" />
      </section>
    </>
  );
}
