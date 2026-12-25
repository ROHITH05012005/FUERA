import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useSearchParams } from "react-router";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Globe, Layers, Users } from "lucide-react";
import PageLayout from "../components/PageLayout";
import { useSEO } from "../hooks/useSEO";
import { SUCCESSFUL_CLIENTS } from "../data/fueraAgencyV2Data";

type ClientFilter = "all" | "partner" | "tech" | "marketing";

export default function ClientsPage() {
  useSEO({
    title: "Our Successful Clients | FUERA",
    description:
      "Explore all 13 successful FUERA clients across hospitality, 3D printing, fintech, events, fashion, real estate, healthcare, e-commerce, and education.",
    path: "/clients",
  });

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedSlug = searchParams.get("client");
  const [filter, setFilter] = useState<ClientFilter>("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(selectedSlug);

  useEffect(() => {
    if (!selectedSlug) return;
    setFilter("all");
    setExpandedSlug(selectedSlug);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`client-card-${selectedSlug}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [selectedSlug]);

  const counts = useMemo(
    () => ({
      all: SUCCESSFUL_CLIENTS.length,
      partner: SUCCESSFUL_CLIENTS.filter((c) => c.deptKey === "partner").length,
      tech: SUCCESSFUL_CLIENTS.filter((c) => c.deptKey === "tech").length,
      marketing: SUCCESSFUL_CLIENTS.filter((c) => c.deptKey === "marketing").length,
    }),
    []
  );

  const visibleClients = useMemo(
    () =>
      filter === "all"
        ? SUCCESSFUL_CLIENTS
        : SUCCESSFUL_CLIENTS.filter((c) => c.deptKey === filter),
    [filter]
  );

  return (
    <PageLayout>
      {/* Hero */}
      <section className="relative py-24 bg-[#070709] overflow-hidden border-b border-white/5">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 60% 0%, rgba(230,0,42,0.12) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors cursor-pointer bg-transparent border-0 p-0"
          >
            <ArrowLeft size={16} /> Back to Home
          </button>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-[#ff3b5c] text-xs font-mono font-bold uppercase tracking-[0.28em] mb-3">
              Our Most Successful
            </p>
            <h1 className="text-white font-bold mb-5 leading-tight text-3xl sm:text-5xl">
              Our Successful Clients
            </h1>
            <p className="text-white/70 max-w-2xl text-base leading-relaxed">
              Every brand and business partnering with FUERA across technology engineering, custom platforms, branding, and performance marketing.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-8 mt-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <Users size={20} className="text-[#e6002a]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">10+ Clients</div>
                <div className="text-xs text-white/60 uppercase tracking-widest">
                  {SUCCESSFUL_CLIENTS.length} Listed Below
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <Layers size={20} className="text-[#e6002a]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">2 Branches</div>
                <div className="text-xs text-white/60 uppercase tracking-widest">
                  Tech Solutions &amp; Digital Marketing
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <Globe size={20} className="text-[#e6002a]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">3 Cities</div>
                <div className="text-xs text-white/60 uppercase tracking-widest">
                  Cities Across India • Bangalore HQ
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Client Directory Grid */}
      <section className="py-16 sm:py-20 bg-[#0d0d0f]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          {/* Filter Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div
              className="inline-flex flex-wrap items-center gap-2 rounded-2xl bg-[#15151a] border border-white/10 p-1.5"
              role="tablist"
              aria-label="Filter FUERA clients"
            >
              {[
                { id: "all" as const, label: `All Clients (${counts.all})` },
                { id: "partner" as const, label: `Featured Clients (${counts.partner})` },
                { id: "tech" as const, label: `01 Tech Solutions (${counts.tech})` },
                { id: "marketing" as const, label: `02 Digital Marketing (${counts.marketing})` },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-mono uppercase tracking-[0.08em] transition-colors cursor-pointer border-0 ${
                      active
                        ? "bg-[#e6002a] text-white"
                        : "bg-transparent text-white/65 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono text-white/55 uppercase tracking-[0.12em]">
              Showing {visibleClients.length} of {SUCCESSFUL_CLIENTS.length} Clients
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleClients.map((c, i) => {
              const isExpanded = expandedSlug === c.slug;
              return (
                <motion.div
                  key={c.slug}
                  id={`client-card-${c.slug}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 3) * 0.06 }}
                  className={`border rounded-2xl bg-[#111115] transition-[border-color,background-color] duration-300 p-6 flex flex-col justify-between gap-5 ${
                    isExpanded
                      ? "border-[#e6002a]/70 bg-[#16161c]"
                      : "border-white/10 hover:border-[#e6002a]/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-full bg-[#e6002a]/15 border border-[#e6002a]/40 flex items-center justify-center shrink-0">
                        <span className="text-sm font-bold text-[#ff3b5c] font-mono">
                          {c.name.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-white/80 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                        {c.badge}
                      </span>
                    </div>

                    <h2 className="text-white font-semibold text-xl tracking-tight mb-1">
                      {c.name}
                    </h2>
                    <p className="text-[#ff3b5c] text-xs font-mono uppercase tracking-[0.1em] mb-3">
                      {c.sector}
                    </p>
                    <p className="text-white/75 text-sm leading-relaxed mb-4">
                      {c.engagement}
                    </p>

                    {c.result && (
                      <div className="inline-block rounded-full bg-[#e6002a]/15 border border-[#e6002a]/40 px-3 py-1 text-xs font-semibold text-[#ff5c78] font-mono">
                        {c.result}
                      </div>
                    )}

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                        <p className="text-white/80 text-xs leading-relaxed">
                          {c.summary}
                        </p>
                        {c.metrics && c.metrics.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {c.metrics.map((metric) => (
                              <span
                                key={metric}
                                className="rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-[11px] text-white/85"
                              >
                                {metric}
                              </span>
                            ))}
                          </div>
                        )}
                        {c.quote && (
                          <blockquote className="rounded-xl bg-black/40 border border-white/10 p-3 text-xs text-white/75 italic leading-relaxed">
                            “{c.quote}”
                            {c.author && (
                              <footer className="mt-1.5 not-italic text-[11px] text-[#ff3b5c] font-medium">
                                — {c.author}
                              </footer>
                            )}
                          </blockquote>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedSlug(isExpanded ? null : c.slug)}
                      className="inline-flex items-center gap-1 text-white/65 hover:text-white transition-colors font-medium cursor-pointer bg-transparent border-0 p-0"
                    >
                      <span>{isExpanded ? "Hide Details" : "View Details"}</span>
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/contact")}
                      className="text-[#ff3b5c] hover:text-white transition-colors font-medium cursor-pointer bg-transparent border-0 p-0"
                    >
                      Enquire Similar →
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#111111] border-t border-white/5">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h2 className="text-white font-bold mb-4 text-2xl sm:text-3xl">
            Ready to partner with FUERA?
          </h2>
          <p className="text-white/70 mb-8">
            Work directly with our in-house engineering and marketing specialists in Bangalore.
          </p>
          <button
            type="button"
            onClick={() => navigate("/#contact")}
            className="inline-flex items-center gap-2 bg-[#e6002a] hover:bg-[#c40024] text-white font-semibold px-8 py-4 rounded-full transition-all cursor-pointer"
          >
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </PageLayout>
  );
}
