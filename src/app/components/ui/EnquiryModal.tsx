import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight } from "lucide-react";
import { WEB3FORMS_ACCESS_KEY } from "../../helpers";
import { CheckmarkDraw } from "./FueraMotionPrimitives";
import { useFueraToast } from "./FueraToastStack";

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  initialScope?: string;
}

export default function EnquiryModal({ open, onClose, initialScope }: EnquiryModalProps) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    scope: initialScope || "Enterprise Web Engineering",
    message: "",
    privacy: false,
  });
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const { pushToast } = useFueraToast();

  useEffect(() => {
    if (open && initialScope) {
      setForm((v) => ({ ...v, scope: initialScope }));
    }
  }, [open, initialScope]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setErrorMsg(null);
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const target = e.target;
    const val = target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
    setForm((v) => ({ ...v, [k]: val }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          scope: form.scope,
          message: form.message.trim(),
          subject: `FUERA Tech Inquiry - ${form.scope}`,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setDone(true);
        pushToast({
          tag: "PROPOSAL LOGGED",
          title: "Request received by FUERA Bangalore",
          detail: form.scope,
        });
        setForm({
          name: "",
          company: "",
          email: "",
          phone: "",
          scope: "Enterprise Web Engineering",
          message: "",
          privacy: false,
        });
        setTimeout(() => {
          setDone(false);
          onClose();
        }, 3000);
      } else {
        setErrorMsg("Unable to send right now. Please try again or email contact@fuera.in.net directly.");
      }
    } catch {
      setErrorMsg("Network error while sending request. Please verify your connection and retry.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full border border-white/15 bg-[#1b1b1b] text-sm text-white px-4 py-2.5 rounded-xl focus:outline-none focus:border-[#e6002a] focus-visible:ring-2 focus-visible:ring-[#e6002a]/40 transition-colors placeholder:text-white/45";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-[1050] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="bg-[#131313] border border-white/15 rounded-3xl p-6 sm:p-8 w-full max-w-lg overflow-y-auto overscroll-contain max-h-[95vh] shadow-[0_30px_70px_rgba(0,0,0,0.85)] text-white"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
          >
            <div className="flex justify-between items-start mb-6 border-b border-white/10 pb-4">
              <div>
                <span className="text-[#ff3b5c] text-[10px] font-mono font-bold uppercase tracking-widest block mb-1">
                  FUERA STRATEGY &amp; PROPOSAL
                </span>
                <h2 id="enquiry-modal-title" className="text-white text-xl font-bold">
                  Request Project Proposal
                </h2>
              </div>
              <button
                onClick={onClose}
                className="text-white/70 hover:text-white focus-visible:outline-2 focus-visible:outline-[#e6002a] rounded-lg transition-colors p-2 min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
                type="button"
                aria-label="Close proposal modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-semibold text-white/80 mb-1.5 uppercase tracking-wide">
                    Full Name *
                  </label>
                  <input
                    id="modal-name"
                    ref={nameInputRef}
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={set("name")}
                    className={inputCls}
                    placeholder="Your Full Name"
                  />
                </div>
                <div>
                  <label htmlFor="modal-company" className="block text-xs font-semibold text-white/80 mb-1.5 uppercase tracking-wide">
                    Company / Entity
                  </label>
                  <input
                    id="modal-company"
                    autoComplete="organization"
                    value={form.company}
                    onChange={set("company")}
                    className={inputCls}
                    placeholder="Your Business / Brand Name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-phone" className="block text-xs font-semibold text-white/80 mb-1.5 uppercase tracking-wide">
                    Phone Number *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    className={inputCls}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="modal-email" className="block text-xs font-semibold text-white/80 mb-1.5 uppercase tracking-wide">
                    Corporate Email *
                  </label>
                  <input
                    id="modal-email"
                    required
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={set("email")}
                    className={inputCls}
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="modal-scope" className="block text-xs font-semibold text-white/80 mb-1.5 uppercase tracking-wide">
                  Project Scope / Capability Needed
                </label>
                <select
                  id="modal-scope"
                  value={form.scope}
                  onChange={set("scope")}
                  className={`${inputCls} cursor-pointer`}
                >
                  <option value="Enterprise Web Engineering" className="bg-[#0b0b10] text-white">Enterprise Web Engineering</option>
                  <option value="Both Departments (Full Spectrum Integration)" className="bg-[#0b0b10] text-white">Both Departments (Full Spectrum Integration)</option>
                  <option value="Department 01 — FUERA Tech Solutions" className="bg-[#0b0b10] text-white">Department 01 — FUERA Tech Solutions</option>
                  <option value="Department 02 — FUERA Digital Marketing" className="bg-[#0b0b10] text-white">Department 02 — FUERA Digital Marketing</option>
                  <optgroup label="01 // FUERA Tech Solutions" className="bg-[#0b0b10] text-[#A0A0A0]">
                    <option value="AI & Intelligent Automation" className="bg-[#0b0b10] text-white">01. AI &amp; Intelligent Automation</option>
                    <option value="ERP & CRM Solutions" className="bg-[#0b0b10] text-white">02. ERP &amp; CRM Solutions</option>
                    <option value="Software & Application Development" className="bg-[#0b0b10] text-white">03. Software &amp; Application Development</option>
                    <option value="Cloud & IT Solutions" className="bg-[#0b0b10] text-white">04. Cloud &amp; IT Solutions</option>
                    <option value="Cybersecurity & IT Support" className="bg-[#0b0b10] text-white">05. Cybersecurity &amp; IT Support</option>
                    <option value="Business Intelligence & Analytics" className="bg-[#0b0b10] text-white">06. Business Intelligence &amp; Analytics</option>
                    <option value="Engineering & Industrial Solutions" className="bg-[#0b0b10] text-white">07. Engineering &amp; Industrial Solutions</option>
                    <option value="Pinterest & Platform Solutions" className="bg-[#0b0b10] text-white">08. Pinterest &amp; Platform Solutions</option>
                    <option value="Internship & Professional Training" className="bg-[#0b0b10] text-white">09. Internship &amp; Professional Training</option>
                  </optgroup>
                  <optgroup label="02 // FUERA Digital Marketing" className="bg-[#0b0b10] text-[#A0A0A0]">
                    <option value="Website & E-commerce Development" className="bg-[#0b0b10] text-white">01. Website &amp; E-commerce Development</option>
                    <option value="SEO & Search Marketing" className="bg-[#0b0b10] text-white">02. SEO &amp; Search Marketing</option>
                    <option value="Google Business Profile Management" className="bg-[#0b0b10] text-white">03. Google Business Profile Management</option>
                    <option value="Social Media Management" className="bg-[#0b0b10] text-white">04. Social Media Management</option>
                    <option value="Content Creation & Video Production" className="bg-[#0b0b10] text-white">05. Content Creation &amp; Video Production</option>
                    <option value="Performance Marketing & Paid Advertising" className="bg-[#0b0b10] text-white">06. Performance Marketing &amp; Paid Advertising</option>
                    <option value="Influencer & Creator Marketing" className="bg-[#0b0b10] text-white">07. Influencer &amp; Creator Marketing</option>
                    <option value="Branding & Corporate Identity" className="bg-[#0b0b10] text-white">08. Branding &amp; Corporate Identity</option>
                    <option value="WhatsApp & Email Marketing" className="bg-[#0b0b10] text-white">09. WhatsApp &amp; Email Marketing</option>
                    <option value="E-commerce Marketing" className="bg-[#0b0b10] text-white">10. E-commerce Marketing</option>
                    <option value="Field & Offline Marketing" className="bg-[#0b0b10] text-white">11. Field &amp; Offline Marketing</option>
                    <option value="Event & Exhibition Marketing" className="bg-[#0b0b10] text-white">12. Event &amp; Exhibition Marketing</option>
                    <option value="Lead Generation & Business Development" className="bg-[#0b0b10] text-white">13. Lead Generation &amp; Business Development</option>
                    <option value="Online Reputation Management" className="bg-[#0b0b10] text-white">14. Online Reputation Management</option>
                  </optgroup>
                  <optgroup label="General & Enterprise Scopes" className="bg-[#0b0b10] text-[#A0A0A0]">
                    <option value="Website Development" className="bg-[#0b0b10] text-white">Website Development</option>
                    <option value="Performance Growth Systems" className="bg-[#0b0b10] text-white">Performance Growth Systems</option>
                    <option value="Brand Identity & Experience Design" className="bg-[#0b0b10] text-white">Brand Identity &amp; Experience Design</option>
                    <option value="Custom Enterprise Transformation" className="bg-[#0b0b10] text-white">Custom Enterprise Transformation</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label htmlFor="modal-message" className="block text-xs font-semibold text-white/80 mb-1.5 uppercase tracking-wide">
                  Technical Requirements &amp; Objectives
                </label>
                <textarea
                  id="modal-message"
                  rows={3}
                  value={form.message}
                  onChange={set("message")}
                  className={`${inputCls} resize-none`}
                  placeholder="Describe your platform goals, current tech stack, or scaling target..."
                />
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="modal-privacy"
                  checked={form.privacy}
                  onChange={set("privacy")}
                  required
                  className="mt-0.5 w-4 h-4 accent-[#e6002a] cursor-pointer"
                />
                <label htmlFor="modal-privacy" className="text-xs text-white/75 leading-tight cursor-pointer">
                  I agree to FUERA&apos;s privacy policy and consent to technical follow-up regarding this proposal request.
                </label>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#e6002a]/15 border border-[#e6002a]/40 px-3.5 py-2.5 text-xs text-white"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-3.5 font-bold text-sm transition-all rounded-full cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6002a] ${
                  done
                    ? "bg-[#131313] border border-[#e6002a] text-white"
                    : "bg-[#e6002a] hover:bg-[#c40024] text-white shadow-[0_4px_20px_rgba(230,0,42,0.35)]"
                }`}
              >
                {done ? (
                  <span role="status" aria-live="polite" className="flex items-center justify-center gap-2">
                    <CheckmarkDraw size={18} /> Request Received! We&apos;ll reply within 24h.
                  </span>
                ) : submitting ? (
                  "Submitting Architecture Inquiry..."
                ) : (
                  <>
                    <span>Submit Proposal Request</span> <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
