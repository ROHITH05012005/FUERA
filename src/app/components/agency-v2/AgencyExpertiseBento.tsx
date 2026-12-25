import { Lightbulb, TrendingUp, Cpu } from "lucide-react";
import { MARKETING_LEADERSHIP, TECH_LEADERSHIP } from "../../data/fueraAgencyV2Data";

const WORKFLOW_ROWS = [
  { label: "WhatsApp AI Bot", meta: "24/7 Lead Qualification", status: "Active" },
  { label: "Custom ERP & CRM", meta: "Unified Inventory & Billing", status: "In-House" },
  { label: "Paid Ads + SEO", meta: "Meta, Google & Search", status: "Scaling" },
];

const BARS = [
  { label: "AI", cls: "" },
  { label: "ERP", cls: "is-h2" },
  { label: "WEB", cls: "is-h3" },
  { label: "BI", cls: "is-h4" },
  { label: "SEO", cls: "is-fill" },
  { label: "ADS", cls: "is-active is-h5" },
  { label: "ORM", cls: "is-h3" },
];

const MARQUEE_ROW_1 = [
  "AI Automation",
  "Custom ERP",
  "Android Apps",
  "Power BI",
];

const MARQUEE_ROW_2 = [
  "Technical SEO",
  "Meta & Google Ads",
  "Reels Studio",
  "Field Ops",
];

export default function AgencyExpertiseBento() {
  const executiveThumbs = [...TECH_LEADERSHIP.slice(0, 2), ...MARKETING_LEADERSHIP.slice(0, 1)];

  return (
    <section id="expertise" className="section_expertise">
      <div className="padding-section-large" />
      <div className="padding-global">
        <div className="container-large">
          <div className="vertical-center">
            <div data-reveal="" className="tag">
              <div className="dot-square" />
              <div>Expertise</div>
            </div>
            <div className="spacer-large" />
            <div data-reveal="" className="max-width-medium is-41rem">
              <h2 className="text-align-center">
                Where software precision meets creative growth
              </h2>
            </div>
            <div className="spacer-large" />
            <div data-reveal="" className="max-width-medium is-34rem">
              <div className="text-base text-align-center text-color-secondary">
                From AI workflow engineering and Power BI reporting to full-funnel digital & field campaigns, every system works as one connected engine.
              </div>
            </div>
          </div>

          <div className="spacer-section-medium" />

          <div className="expertise_cards swiper">
            <div className="expertise-cards-wrapper swiper-wrapper">
              {/* Bento Card 1 — Automation & Optimization */}
              <div className="expertise_card swiper-slide">
                <div className="visual">
                  <div className="visual_wrap-first">
                    <div data-anim="card-reveal" className="vcard">
                      <div className="vcard_inner">
                        <div className="vcard_section">
                          <div className="vcard_text-group">
                            <p data-anim="fade-up" className="vcard_text-label text-weight-medium">
                              Unified service divisions
                            </p>
                            <div data-anim="fade-up" className="vcard_amount-wrap">
                              <div className="text-wrap">
                                <div
                                  fs-numbercount-duration="1400"
                                  fs-numbercount-element="number"
                                  fs-numbercount-start="0"
                                  fs-numbercount-end="23"
                                  className="vcard_text-amount"
                                >
                                  23
                                </div>
                              </div>
                              <p className="vcard_text-amount-muted text-weight-medium">
                                / 9 Tech + 14 Growth
                              </p>
                            </div>
                          </div>
                          <div data-anim="progress" className="vcard_progress-bg">
                            <div className="vcard_progress-fill" style={{ width: "86%" }} />
                          </div>
                        </div>

                        <div data-anim="stagger-rows" className="vcard_section-list">
                          {WORKFLOW_ROWS.map((row) => (
                            <div key={row.label} className="vcard_row">
                              <div className="vcard_row-left">
                                <Cpu size={14} className="vcard_row-icon" />
                                <div className="vcard_row-info">
                                  <p className="vcard_text-label text-weight-medium">{row.label}</p>
                                  <p className="vcard_text-date text-weight-medium">{row.meta}</p>
                                </div>
                              </div>
                              <p className="vcard_text-price text-weight-medium">{row.status}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div data-anim="card-reveal" className="pcard">
                      <div className="pcard_inner">
                        <div className="pcard_header">
                          <div data-anim="fade-up" className="pcard_header-text">
                            <p className="pcard_text-title">Growth Velocity</p>
                            <p className="pcard_text-muted">FUERA Verified Impact</p>
                          </div>
                          <TrendingUp data-anim="fade-up" className="pcard_icon" />
                        </div>
                        <div data-anim="fade-up" className="pcard_body">
                          <div className="text-wrap">
                            <div
                              fs-numbercount-duration="1000"
                              fs-numbercount-element="number"
                              fs-numbercount-start="0"
                              fs-numbercount-end="3"
                              className="pcard_text-value"
                            >
                              3
                            </div>
                            <div className="pcard_text-value">×</div>
                          </div>
                          <p className="pcard_text-muted">Average inbound lead velocity</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-padding-medium">
                  <div className="vertical-center">
                    <h3 className="text-xl text-align-center">Automation & workflow engineering</h3>
                    <div className="spacer-xsmall" />
                    <div className="text-base text-align-center text-color-secondary">
                      Streamline operations with WhatsApp AI bots, custom ERP/CRM software, cloud deployments, and automated lead routing.
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento Card 2 — Data Analytics & Power BI */}
              <div className="expertise_card swiper-slide">
                <div className="visual">
                  <div className="visual_wrap-second">
                    <div data-anim="card-reveal" className="bcard">
                      <div className="bcard_inner">
                        <div data-anim="fade-up" className="bcard_title-wrap">
                          <p className="bcard_text-title">Power BI & Performance Telemetry</p>
                        </div>
                        <div data-anim="bar-grow" className="bcard_chart">
                          {BARS.map((bar) => (
                            <div key={bar.label} className="bcard_chart-col">
                              <div className={`bcard_bar ${bar.cls}`} />
                              <p className="bcard_text-year">{bar.label}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div data-anim="card-reveal" className="ecard">
                      <div data-anim="stagger-text" className="ecard_inner">
                        <p className="ecard_text">Systems</p>
                        <div className="ecard_badge">
                          <Lightbulb size={10} strokeWidth={2.5} />
                        </div>
                        <p className="text-muted-40">built</p>
                        <p className="text-muted-40">to unify</p>
                        <p className="text-muted-40">Engineering,</p>
                        <p className="ecard_text">Data,</p>
                        <p className="text-muted-40">and Brand</p>
                        <p className="ecard_text">Growth</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-padding-medium">
                  <div className="vertical-center">
                    <h3 className="text-xl text-align-center">Business intelligence & insights</h3>
                    <div className="spacer-xsmall" />
                    <div className="text-base text-align-center text-color-secondary">
                      Turn sales, employee, financial, and advertising metrics into live Power BI dashboards for faster executive decisions.
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento Card 3 — Digital Transformation & Performance Marketing */}
              <div className="expertise_card swiper-slide">
                <div className="visual">
                  <div className="visual_wrap-third">
                    <div data-anim="card-reveal" className="gcard">
                      <div className="gcard_inner">
                        <div data-anim="fade-up" className="gcard_dark-block">
                          <div className="pcard_header">
                            <div className="pcard_header-text">
                              <p className="pcard_text-title">FUERA Reach</p>
                              <p className="pcard_text-muted">SEO, Ads &amp; Web Stack</p>
                            </div>
                            <TrendingUp className="pcard_icon" />
                          </div>
                        </div>

                        <div data-anim="fade-up" className="gcard_stats">
                          <div className="gcard_value-row">
                            <div className="text-wrap">
                              <div className="pcard_text-value">+</div>
                              <div
                                fs-numbercount-duration="1200"
                                fs-numbercount-element="number"
                                fs-numbercount-start="0"
                                fs-numbercount-end="180"
                                className="pcard_text-value"
                              >
                                180
                              </div>
                              <div className="pcard_text-value">%</div>
                            </div>
                            <div className="gcard_badge">
                              <p>420% ROI</p>
                            </div>
                          </div>
                          <p className="gcard_text-sub">Verified RetailX case metric</p>
                        </div>

                        <div data-anim="marquee-tags" className="gcard_tags">
                          <div data-anim="marquee-right" className="gcard_tags-row">
                            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((tag, i) => (
                              <div key={`r1-${i}`} className="gcard_tag">
                                <p>{tag}</p>
                              </div>
                            ))}
                          </div>
                          <div data-anim="marquee-left" className="gcard_tags-row">
                            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((tag, i) => (
                              <div key={`r2-${i}`} className="gcard_tag">
                                <p>{tag}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div data-anim="card-reveal" className="scard">
                      <div className="scard_inner">
                        <div data-anim="fade-up" className="scard_top-bar">
                          <div className="scard_avatars">
                            {executiveThumbs.map((m) => (
                              <div key={m.name} className="scard_avatar">
                                <img loading="lazy" src={m.image} alt={m.name} className="img object-top" />
                              </div>
                            ))}
                          </div>
                          <p className="pcard_text-muted">50+ partner brands</p>
                        </div>
                        <div data-anim="stagger-text" className="scard_text-wrap">
                          <p className="text-muted-40">Build.</p>
                          <p className="text-muted-40">Automate.</p>
                          <p className="ecard_text">Convert.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-padding-medium">
                  <div className="vertical-center">
                    <h3 className="text-xl text-align-center">Omnichannel digital transformation</h3>
                    <div className="spacer-xsmall" />
                    <div className="text-base text-align-center text-color-secondary">
                      Pair blazing-fast React & Shopify storefronts with Technical SEO, paid media funnels, Reels video, and field activations.
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento Card 4 — Connected Partner Impact Orbit */}
              <div className="expertise_card swiper-slide">
                <div className="visual">
                  <div className="visual_wrap-fouth">
                    <div data-anim="orbit-reveal" className="ocard">
                      <div className="ocard_ring">
                        <div className="ocard_ring">
                          <div className="ocard_ring is-inner">
                            <div data-anim="fade-up" className="ocard_center">
                              <div className="ocard_logo-wrap">
                                <span
                                  className="text-white font-bold tracking-tight text-sm"
                                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                                >
                                  FUERA
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div data-anim="pill-float" className="ocard_pill is-pos-1">
                        <div className="ocard_pill-inner">
                          <div className="ocard_pill-user">
                            <div className="ocard_pill-avatar">01</div>
                            <p className="ocard_pill-name">Tech Solutions</p>
                          </div>
                          <div className="gcard_badge">
                            <p>9 Divisions</p>
                          </div>
                        </div>
                      </div>

                      <div data-anim="pill-float" className="ocard_pill is-pos-2">
                        <div className="ocard_pill-inner">
                          <div className="ocard_pill-user">
                            <div className="ocard_pill-avatar">02</div>
                            <p className="ocard_pill-name">Digital Marketing</p>
                          </div>
                          <div className="gcard_badge">
                            <p>14 Divisions</p>
                          </div>
                        </div>
                      </div>

                      <div data-anim="pill-float" className="ocard_pill is-pos-3">
                        <div className="ocard_pill-inner">
                          <div className="ocard_pill-user">
                            <div className="ocard_pill-avatar">AK</div>
                            <p className="ocard_pill-name">AK GROUPS</p>
                          </div>
                          <div className="gcard_badge">
                            <p>50+ Partners</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-padding-medium">
                  <div className="vertical-center">
                    <h3 className="text-xl text-align-center">Measured brand & product impact</h3>
                    <div className="spacer-xsmall" />
                    <div className="text-base text-align-center text-color-secondary">
                      Every engineering deployment and marketing campaign ties directly to faster load speeds, qualified inquiries, and measurable ROI.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="arrows_wrap is-expertise">
            <button type="button" aria-label="Previous expertise card" className="arrow_container slide_prev border-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                <path d="M7.828 13.0007L20 13.0007L20 11.0007L7.828 11.0007L13.192 5.63666L11.778 4.22266L4 12.0007L11.778 19.7787L13.192 18.3647L7.828 13.0007Z" fill="currentColor" />
              </svg>
            </button>
            <button type="button" aria-label="Next expertise card" className="arrow_container slide_next border-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none" className="icon-1x1-medium">
                <path d="M16.172 13.0007L4 13.0007L4 11.0007L16.172 11.0007L10.808 5.63666L12.222 4.22266L20 12.0007L12.222 19.7787L10.808 18.3647L16.172 13.0007Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="padding-section-large" />
    </section>
  );
}
