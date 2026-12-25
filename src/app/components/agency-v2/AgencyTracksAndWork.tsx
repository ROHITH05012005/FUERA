import { useNavigate } from "react-router";
import { Flame, Rocket, Star } from "lucide-react";
import {
  ALL_CASE_STUDIES,
  CASE_STUDY_BACKDROPS,
  ENGAGEMENT_TRACKS,
  TESTIMONIAL_BACKDROPS,
  TESTIMONIALS,
} from "../../data/fueraAgencyV2Data";

interface AgencyTracksAndWorkProps {
  onEnquire: (scope?: string) => void;
}

function TrackIcon({ type }: { type: string }) {
  if (type === "star") return <Star size={20} fill="#d6fd70" stroke="#d6fd70" />;
  if (type === "flame") return <Flame size={20} fill="currentColor" />;
  return <Rocket size={20} fill="currentColor" />;
}

export default function AgencyTracksAndWork({ onEnquire }: AgencyTracksAndWorkProps) {
  const navigate = useNavigate();

  return (
    <>
      {/* Section 06 — Engagement Tracks (Custom Proposal Tiers) */}
      <section id="packages" className="section_pricing">
        <div className="padding-section-medium" />
        <div className="padding-global">
          <div className="container-large">
            <div className="vertical-center">
              <div data-reveal="" className="tag">
                <div className="dot-square" />
                <div>Engagement Models</div>
              </div>
              <div className="spacer-medium" />
              <div data-reveal="" className="max-width-medium is-41rem">
                <h2 className="text-align-center">
                  Tailored Scopes Built for Every Stage of Growth
                </h2>
              </div>
              <div className="spacer-medium" />
              <div data-reveal="" className="max-width-medium">
                <div className="text-base text-align-center text-color-secondary">
                  Engage FUERA Tech Solutions independently, partner solely with Digital Marketing, or unify both departments under a single roadmap.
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
                        <div className={`container-icon ${track.isHighlighted ? "bg-black" : "bg-green"}`}>
                          <TrackIcon type={track.badgeIcon} />
                        </div>
                        <div className="geistmono text-style-nowrap font-semibold text-sm">
                          {track.name}
                        </div>
                      </div>

                      <div className="text-base text-color-secondary leading-relaxed">
                        {track.summary}
                      </div>

                      <div className="horizontal-left-center is-small">
                        <div className="text-4xl font-semibold text-[#131313]">
                          {track.headlineMetric}
                        </div>
                        <div className="text-base text-color-secondary">{track.unit}</div>
                      </div>

                      <div className="gap-xsmall space-y-3.5">
                        {track.items.map((item) => (
                          <div key={item} className="horizontal-left-center is-small">
                            <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium shrink-0 text-[#131313]">
                              <use href="#chk" />
                            </svg>
                            <div className="text-color-secondary text-sm text-[#363636]">{item}</div>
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

      {/* Section 07 — Testimonials Slider */}
      <section id="testimonials" className="section_testimonials">
        <div className="padding-section-medium" />
        <div className="padding-global">
          <div className="container-large">
            <div>
              <div data-reveal="right" className="tag">
                <div className="dot-square" />
                <div>Testimonials</div>
              </div>
              <div className="spacer-medium" />
              <h2 data-reveal="right">What partners say about FUERA</h2>
              <div className="spacer-medium" />
              <div className="testi_wrap">
                <div data-reveal="right" className="text-color-secondary max-w-xl">
                  Feedback from verified partner organizations across healthcare, retail, real estate, and education working with our teams in Bangalore.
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
                  {TESTIMONIALS.map((item, idx) => (
                    <div key={item.author} className="testimonials_card swiper-slide">
                      <img
                        src={TESTIMONIAL_BACKDROPS[idx % TESTIMONIAL_BACKDROPS.length]}
                        loading="lazy"
                        alt={item.company}
                        className="img"
                      />
                      <div className="testimonials_logo-container">
                        <span
                          className="inline-block rounded-full bg-black/50 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] text-[#d6fd70] uppercase tracking-[0.1em]"
                          style={{ fontFamily: "'Geist Mono', monospace" }}
                        >
                          {item.dept}
                        </span>
                      </div>
                      <div className="testimonial_card-container">
                        <div className="card-black-gradient" />
                        <div className="relative text-color-on-primary">
                          <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 32 32" fill="none" className="icon-1x1-large mb-2">
                            <path d="M3.33398 6.66797H14.6673V16.868L8.69132 25.3346H5.06065L8.61532 17.3346H3.33398V6.66797ZM17.334 6.66797H28.6673V16.868L22.6913 25.3346H19.0607L22.6153 17.3346H17.334V6.66797Z" fill="currentColor" />
                          </svg>
                          <div className="text-lg text-style-3lines">“{item.quote}”</div>
                          <div className="spacer-large" />
                          <div className="text-align-right text-sm text-white/90 font-medium">
                            — {item.author}, {item.company}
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

      {/* Section 08 — Verified Case Studies / Delivered Impact */}
      <section id="work" className="section_blog">
        <div className="padding-section-large" />
        <div className="padding-global">
          <div className="container-large">
            <div className="horizontal-bottom is-between flex-wrap gap-6">
              <div>
                <div data-reveal="right" className="tag">
                  <div className="dot-square" />
                  <div>Verified Case Studies</div>
                </div>
                <div className="spacer-medium" />
                <h2 data-reveal="right">Real business impact & shipped systems</h2>
                <div className="spacer-medium" />
                <div data-reveal="right" className="text-color-secondary max-w-xl">
                  Browse verified outcomes across FUERA Tech Solutions and Digital Marketing — swipe through all six partner deployments.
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
                      className="blog_card swiper-slide"
                    >
                      <img
                        src={CASE_STUDY_BACKDROPS[idx % CASE_STUDY_BACKDROPS.length]}
                        loading="eager"
                        alt={cs.client}
                        className="img"
                      />
                      <div className="card-black-gradient" />
                      <div className="blog_card-content flex flex-col justify-between h-full">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] text-white uppercase tracking-[0.1em]"
                            style={{ fontFamily: "'Geist Mono', monospace" }}
                          >
                            {cs.dept}
                          </span>
                          <span
                            className="rounded-full bg-[#d6fd70] px-3 py-1 text-[11px] font-semibold text-[#131313]"
                            style={{ fontFamily: "'Geist Mono', monospace" }}
                          >
                            {cs.result}
                          </span>
                        </div>

                        <div className="mt-auto">
                          <div className="text-xs text-white/75 uppercase tracking-[0.08em] mb-1">
                            {cs.industry}
                          </div>
                          <h3 className="text-xl text-color-on-primary mb-2">
                            {cs.client} — {cs.metrics[0]}
                          </h3>
                          <p className="text-sm text-white/80 line-clamp-2">{cs.solution}</p>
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
    </>
  );
}
