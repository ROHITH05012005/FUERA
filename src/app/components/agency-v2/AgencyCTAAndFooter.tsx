import { useState } from "react";
import { useNavigate } from "react-router";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { WEB3FORMS_ACCESS_KEY } from "../../helpers";
import { CheckmarkDraw, TextDecode } from "../ui/FueraMotionPrimitives";
import { useFueraToast } from "../ui/FueraToastStack";
import {
  FUERA_BRAND_ASSETS,
  FUERA_CONTACT,
  MARKETING_LEADERSHIP,
  TECH_LEADERSHIP,
} from "../../data/fueraAgencyV2Data";

interface AgencyCTAAndFooterProps {
  onEnquire: (scope?: string) => void;
  onScrollTo: (id: string) => void;
}

export default function AgencyCTAAndFooter({ onEnquire, onScrollTo }: AgencyCTAAndFooterProps) {
  const navigate = useNavigate();
  const { pushToast } = useFueraToast();
  const [callbackEmail, setCallbackEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [callbackError, setCallbackError] = useState<string | null>(null);

  const ctaAvatars = [...TECH_LEADERSHIP.slice(0, 2), ...MARKETING_LEADERSHIP.slice(0, 1)];

  const handleQuickEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!callbackEmail.trim()) return;
    const submittedAddress = callbackEmail.trim();
    setSubmitting(true);
    setCallbackError(null);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          email: submittedAddress,
          subject: "FUERA Quick Callback / Strategy Updates",
          message: `Quick contact request submitted via FUERA homepage footer from ${submittedAddress}.`,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setSubmitted(true);
        setCallbackEmail("");
        pushToast({
          tag: "CALLBACK SCHEDULED",
          title: "Email registered with Bangalore HQ",
          detail: submittedAddress,
        });
      } else {
        setCallbackError("Could not send right now. Please email contact@fuera.in.net.");
      }
    } catch {
      setCallbackError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Section 09 — Atmospheric Closing CTA (100% FUERA Brand Backdrop) */}
      <section className="section_cta">
        <div className="padding-global is-cta">
          <div className="cta-wrap">
            <img
              src={FUERA_BRAND_ASSETS.darkGradient}
              loading="lazy"
              decoding="async"
              alt="FUERA Tech Solutions & Digital Marketing"
              className="img opacity-80"
            />
            <div data-reveal="scale" className="container-large">
              <div className="cta_top">
                <div className="cta_text">
                  <div className="text-color-on-primary text-sm sm:text-base font-medium">
                    <TextDecode text="FUERA GROUP. BANGALORE HQ" durationMs={480} />
                  </div>
                </div>
                <div className="avatars-wrap" data-avatar-fan="">
                  {ctaAvatars.map((member, idx) => (
                    <div key={member.name} title={`${member.name} — ${member.role}`} className={`avatar-item is-${idx + 1}`}>
                      <img loading="lazy" decoding="async" src={member.image} alt={member.name} className="img object-top" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="spacer-huge" />
              <h2 className="text-color-on-primary">
                Ready to build the future <br />
                of your business with FUERA?
              </h2>
              <div className="spacer-medium" />
              <div className="max-width-medium is-33rem">
                <div className="text-color-on-primary text-base opacity-90">
                  Partner with our in-house Bangalore engineering and digital marketing specialists for custom software, AI automation, SEO, and performance growth.
                </div>
              </div>
              <div className="spacer-huge" />
              <div className="button_wrapper">
                <button
                  type="button"
                  onClick={() => onEnquire("Both Departments (Full Spectrum Integration)")}
                  className="button-arrow"
                >
                  <div className="button-arrow_wrap">
                    <div className="button-arrow_text">
                      <div className="text_button">Start Project</div>
                    </div>
                    <div className="button_container-arrow">
                      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 20 20" fill="none" className="icon-1x1-main">
                        <path d="M13.0457 8.13128L5.8733 15.3037L4.69479 14.1252L11.8672 6.95277L5.54568 6.95277L5.54568 5.28636H14.7121V14.4528L13.0457 14.4528V8.13128Z" fill="currentColor" />
                      </svg>
                    </div>
                    <div className="button-arrow_bg" />
                  </div>
                </button>
              </div>
            </div>
            <div className="overlay" />
          </div>
        </div>
      </section>

      {/* Section 10 — Dark Obsidian Rounded Footer */}
      <footer id="contact" className="footer">
        <div className="padding-global is-footer">
          <div className="container-full">
            <div className="footer_wrap">
              <div className="footer_top">
                <div className="footer_content">
                  <div className="footer_content-wrap">
                    <div className="flex flex-col items-start gap-2">
                      <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        aria-label="FUERA home"
                        className="inline-flex items-center gap-2 bg-transparent border-0 p-0 cursor-pointer"
                      >
                        <img
                          src={FUERA_BRAND_ASSETS.brandLogo}
                          alt="FUERA"
                          className="h-9 w-auto object-contain"
                        />
                      </button>
                      <span
                        className="text-[11px] uppercase tracking-[0.14em] text-[#ff3b5c]"
                        style={{ fontFamily: "'Geist Mono', monospace" }}
                      >
                        {FUERA_BRAND_ASSETS.parentCredit}
                      </span>
                    </div>

                    <div className="text-sm sm:text-base text-white/75 leading-relaxed">
                      {FUERA_CONTACT.tagline} {FUERA_CONTACT.subBrand} Built in-house from {FUERA_CONTACT.hqFull}.
                    </div>
                  </div>

                  <div className="footer_content-wrap">
                    <div className="text-sm font-medium text-white/90">
                      Request a callback or proposal deck from FUERA
                    </div>
                    <div className="form-block w-full">
                      {submitted ? (
                        <div role="status" aria-live="polite" className="inline-flex items-center gap-2 rounded-full bg-[#e6002a] text-white px-5 py-3 text-sm font-medium">
                          <CheckmarkDraw size={18} /> Thank you! Our Bangalore team will reach out shortly.
                        </div>
                      ) : (
                        <form onSubmit={handleQuickEmail} className="space-y-2 w-full">
                          <div className="footer-form">
                            <label htmlFor="footer-callback-email" className="sr-only">
                              Work email address
                            </label>
                            <input
                              id="footer-callback-email"
                              className="text-field"
                              maxLength={256}
                              placeholder="Enter your work email"
                              type="email"
                              autoComplete="email"
                              required
                              value={callbackEmail}
                              onChange={(e) => {
                                setCallbackEmail(e.target.value);
                                if (callbackError) setCallbackError(null);
                              }}
                            />
                            <button
                              type="submit"
                              disabled={submitting}
                              className="button-arrow shrink-0"
                              aria-label="Submit callback email"
                            >
                              <div className="button-arrow_wrap">
                                <div className="button-arrow_text hide-mobile-portrait">
                                  <div className="text_button">
                                    {submitting ? "Sending" : "Submit"}
                                  </div>
                                </div>
                                <div className="button_container-arrow">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 20 20" fill="none" className="icon-1x1-main">
                                    <path d="M13.0457 8.13128L5.8733 15.3037L4.69479 14.1252L11.8672 6.95277L5.54568 6.95277L5.54568 5.28636H14.7121V14.4528L13.0457 14.4528V8.13128Z" fill="currentColor" />
                                  </svg>
                                </div>
                                <div className="button-arrow_bg" />
                              </div>
                            </button>
                          </div>
                          {callbackError && (
                            <p role="alert" className="text-xs text-[#ff6b85] pl-4">
                              {callbackError}
                            </p>
                          )}
                        </form>
                      )}
                    </div>
                  </div>
                </div>

                <div className="footer_right">
                  <div className="footer_links">
                    <span
                      className="text-[11px] uppercase tracking-[0.14em] text-white/75 mb-1"
                      style={{ fontFamily: "'Geist Mono', monospace" }}
                    >
                      Navigate
                    </span>
                    <button type="button" onClick={() => onScrollTo("top")} className="footer_link text-left bg-transparent border-0">
                      Home
                    </button>
                    <button type="button" onClick={() => onScrollTo("services")} className="footer_link text-left bg-transparent border-0">
                      Services
                    </button>
                    <button type="button" onClick={() => onScrollTo("divisions")} className="footer_link text-left bg-transparent border-0">
                      23 Divisions
                    </button>
                    <button type="button" onClick={() => onScrollTo("about")} className="footer_link text-left bg-transparent border-0">
                      About &amp; Leadership
                    </button>
                  </div>

                  <div className="footer_links">
                    <span
                      className="text-[11px] uppercase tracking-[0.14em] text-white/75 mb-1"
                      style={{ fontFamily: "'Geist Mono', monospace" }}
                    >
                      Work &amp; Scopes
                    </span>
                    <button type="button" onClick={() => onScrollTo("expertise")} className="footer_link text-left bg-transparent border-0">
                      Expertise
                    </button>
                    <button type="button" onClick={() => navigate("/case-studies")} className="footer_link text-left bg-transparent border-0">
                      Case Studies
                    </button>
                    <button type="button" onClick={() => navigate("/clients")} className="footer_link text-left bg-transparent border-0">
                      Successful Clients
                    </button>
                    <button type="button" onClick={() => onEnquire("Both Departments (Full Spectrum Integration)")} className="footer_link text-left bg-transparent border-0">
                      Request Proposal
                    </button>
                  </div>

                  <div className="footer_links">
                    <span
                      className="text-[11px] uppercase tracking-[0.14em] text-white/75 mb-1"
                      style={{ fontFamily: "'Geist Mono', monospace" }}
                    >
                      Bangalore HQ
                    </span>
                    <a href={`tel:${FUERA_CONTACT.primaryPhone.replace(/\s+/g, "")}`} className="footer_link inline-flex items-center gap-2">
                      <Phone size={14} className="text-[#e6002a]" /> {FUERA_CONTACT.primaryPhone}
                    </a>
                    <a href={`tel:${FUERA_CONTACT.secondaryPhone.replace(/\s+/g, "")}`} className="footer_link inline-flex items-center gap-2">
                      <Phone size={14} className="text-[#e6002a]" /> {FUERA_CONTACT.secondaryPhone}
                    </a>
                    <a href={`mailto:${FUERA_CONTACT.primaryEmail}`} className="footer_link inline-flex items-center gap-2">
                      <Mail size={14} className="text-[#e6002a]" /> {FUERA_CONTACT.primaryEmail}
                    </a>
                    <a
                      href={FUERA_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer_link inline-flex items-center gap-2"
                    >
                      <Instagram size={14} className="text-[#e6002a]" /> {FUERA_CONTACT.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="footer_bottom">
                <div className="footer_bottom-links">
                  <button
                    type="button"
                    onClick={() => navigate("/privacy")}
                    className="footer_bottom-link bg-transparent border-0 cursor-pointer p-0 text-sm"
                  >
                    Privacy Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/terms")}
                    className="footer_bottom-link bg-transparent border-0 cursor-pointer p-0 text-sm"
                  >
                    Terms of Service
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-sm text-white/75">
                    <MapPin size={13} className="text-[#e6002a]" /> {FUERA_CONTACT.hqShort}
                  </span>
                </div>
                <div className="text-color-on-secondary text-sm">
                  © 2026 FUERA Tech Solutions &amp; Digital Marketing · Powered by AK GROUPS.
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
