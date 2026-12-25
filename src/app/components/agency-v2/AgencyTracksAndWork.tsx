import { useNavigate } from "react-router";
import { ArrowUpRight, Flame, Rocket, Star } from "lucide-react";
import {
  ALL_CASE_STUDIES,
  ENGAGEMENT_TRACKS,
  FUERA_BRAND_ASSETS,
  TESTIMONIALS,
  VERIFIED_COLLABORATIONS,
} from "../../data/fueraAgencyV2Data";

interface AgencyTracksAndWorkProps {
  onEnquire: (scope?: string) => void;
}

function TrackIcon({ type }: { type: string }) {
  if (type === "star") return <Star size={20} fill="#ffffff" stroke="#ffffff" />;
  if (type === "flame") return <Flame size={20} fill="#ffffff" stroke="#ffffff" />;
  return <Rocket size={20} fill="#ffffff" stroke="#ffffff" />;
}

export default function AgencyTracksAndWork({ onEnquire }: AgencyTracksAndWorkProps) {
  const navigate = useNavigate();

  return (
    <>
      {/* Section 06 — Official FUERA Packages & Enterprise Scopes */}
      <section id="packages" className="section_pricing">
        <div className="padding-section-medium" />
        <div className="padding-global">
          <div className="container-large">
            <div className="vertical-center">
              <div data-reveal="" className="tag">
                <div className="dot-square" />
                <div>FUERA Packages &amp; Scopes</div>
              </div>
              <div className="spacer-medium" />
              <div data-reveal="" className="max-width-medium is-41rem">
                <h2 className="text-align-center">
                  Transparent packages built for startups, brands &amp; enterprises
                </h2>
              </div>
              <div className="spacer-medium" />
              <div data-reveal="" className="max-width-medium">
                <div className="text-base text-align-center text-color-secondary">
                  Start with our Website &amp; Business Growth packages or commission custom AI, ERP, CRM, and enterprise software engineering.
                </div>
              </div>
              <div className="spacer-medium" />
              <button
                type="button"
                data-reveal=""
                onClick={() => onEnquire("Both Departments (Full Spectrum Integration)")}
                className="button-arrow is-black"
              >
                <div className="button-arrow_wrap">
                  <div className="button-arrow_text">
                    <div className="text_button">Request Custom Quote</div>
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

            <div className="pricing_cards swiper">
              <div className="pricing-cards-wrapper swiper-wrapper">
                {ENGAGEMENT_TRACKS.map((track) => (
                  <div
                    key={track.id}
                    className={`pricing_card ${track.isHighlighted ? "is-top" : ""} swiper-slide`}
                  >
                    <div className="space-y-6">
                      <div className="horizontal-left-center is-small">
                        <div className={`container-icon ${track.isHighlighted ? "bg-green" : "bg-black"}`}>
                          <TrackIcon type={track.badgeIcon} />
                        </div>
                        <div
                          className={`geistmono text-style-nowrap font-semibold text-sm ${
                            track.isHighlighted ? "text-white" : "text-[#131313]"
                          }`}
                        >
                          {track.name}
                        </div>
                      </div>

                      <div
                        className={`text-base leading-relaxed ${
                          track.isHighlighted ? "text-white/75" : "text-color-secondary"
                        }`}
                      >
                        {track.summary}
                      </div>

                      <div className="horizontal-left-center is-small">
                        <div
                          className={`text-4xl font-semibold ${
                            track.isHighlighted ? "text-white" : "text-[#131313]"
                          }`}
                        >
                          {track.headlineMetric}
                        </div>
                        <div
                          className={`text-base ${
                            track.isHighlighted ? "text-white/60" : "text-color-secondary"
                          }`}
                        >
                          {track.unit}
                        </div>
                      </div>

                      <div className="gap-xsmall space-y-3.5">
                        {track.items.map((item) => (
                          <div key={item} className="horizontal-left-center is-small">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="100%"
                              viewBox="0 0 24 24"
                              fill="none"
                              className={`icon-1x1-medium shrink-0 ${
                                track.isHighlighted ? "text-[#e6002a]" : "text-[#e6002a]"
                              }`}
                            >
                              <use href="#chk" />
                            </svg>
                            <div
                              className={`text-sm ${
                                track.isHighlighted ? "text-white/85" : "text-[#363636]"
                              }`}
                            >
                              {item}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onEnquire(track.scope)}
                      className="button is-dark-lime w-full mt-4"
                    >
                      <div className="text-button-wrap">
                        <div>{track.ctaLabel}</div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="arrows_wrap is-pricing">
              <button type="button" aria-label="Previous track" className="arrow_container slide_prev border-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                  <path d="M7.828 13.0007L20 13.0007L20 11.0007L7.828 11.0007L13.192 5.63666L11.778 4.22266L4 12.0007L11.778 19.7787L13.192 18.3647L7.828 13.0007Z" fill="currentColor" />
                </svg>
              </button>
              <button type="button" aria-label="Next track" className="arrow_container slide_next border-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                  <path d="M16.172 13.0007L4 13.0007L4 11.0007L16.172 11.0007L10.808 5.63666L12.222 4.22266L20 12.0007L12.222 19.7787L10.808 18.3647L16.172 13.0007Z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="padding-section-medium" />
      </section>

      {/* Section 07 — FUERA Partner Testimonials Carousel (FUERA Brand Surfaces, Zero Stock Faces) */}
      <section id="testimonials" className="section_testimonials">
        <div className="padding-section-medium" />
        <div className="padding-global">
          <div className="container-large">
            <div>
              <div data-reveal="right" className="tag">
                <div className="dot-square" />
                <div>Client Feedback</div>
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

      {/* Section 08 — Verified FUERA Case Studies & Collaborations */}
      <section id="work" className="section_blog">
        <div className="padding-section-large" />
        <div className="padding-global">
          <div className="container-large">
            <div className="horizontal-bottom is-between flex-wrap gap-6">
              <div>
                <div data-reveal="right" className="tag">
                  <div className="dot-square" />
                  <div>FUERA Collaborations &amp; Case Studies</div>
                </div>
                <div className="spacer-medium" />
                <h2 data-reveal="right">Real client results &amp; collaborations</h2>
                <div className="spacer-medium" />
                <div data-reveal="right" className="text-color-secondary max-w-xl">
                  Explore delivered engineering and performance marketing work alongside FUERA&apos;s verified client collaborations across India.
                </div>
              </div>

              <div className="flex items-center gap-3">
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
              <div className="swiper">
                <div role="list" className="blog_track swiper-wrapper">
                  {ALL_CASE_STUDIES.map((cs, idx) => (
                    <div
                      key={cs.client}
                      role="listitem"
                      tabIndex={0}
                      onClick={() => navigate("/case-studies")}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") navigate("/case-studies");
                      }}
                      className="blog_card swiper-slide bg-[#131313] border border-black/10"
                    >
                      <img
                        src={
                          idx % 2 === 0
                            ? FUERA_BRAND_ASSETS.cardLaptop
                            : FUERA_BRAND_ASSETS.cardMegaphone
                        }
                        loading="eager"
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

            {/* Verified Collaborations Roster from Official FUERA Client Portfolio */}
            <div className="mt-8 rounded-[1.5rem] bg-[#f2f2f2] p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="tag">
                  <div className="dot-square" />
                  <div>Our Most Successful Collaborations</div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("/clients")}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#131313] hover:opacity-75 bg-transparent border-0 p-0 cursor-pointer"
                  style={{ fontFamily: "'Geist Mono', monospace" }}
                >
                  <span>Full Client Directory</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {VERIFIED_COLLABORATIONS.slice(0, 12).map((partner) => (
                  <div
                    key={partner.name}
                    className="rounded-xl bg-white px-3 py-3 border border-black/[0.04] flex flex-col justify-between"
                  >
                    <div className="text-xs font-semibold text-[#131313] leading-snug">
                      {partner.name}
                    </div>
                    <div className="text-[10px] text-[#585858] mt-1">{partner.sector}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="padding-section-large" />
      </section>
    </>
  );
}
