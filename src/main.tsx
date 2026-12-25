import { Suspense, lazy, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router";
import App from "./app/App.tsx";
import { FueraToastProvider } from "./app/components/ui/FueraToastStack.tsx";
import "./styles/index.css";

const ClientsPage = lazy(() => import("./app/pages/ClientsPage.tsx"));
const CaseStudiesPage = lazy(() => import("./app/pages/CaseStudiesPage.tsx"));
const CareersPage = lazy(() => import("./app/pages/CareersPage.tsx"));
const ServicePage = lazy(() => import("./app/pages/ServicePage.tsx"));
const ContactPage = lazy(() => import("./app/pages/ContactPage.tsx"));
const LeadershipPage = lazy(() => import("./app/pages/LeadershipPage.tsx"));
const PrivacyPage = lazy(() => import("./app/pages/PrivacyPage.tsx"));
const TermsPage = lazy(() => import("./app/pages/TermsPage.tsx"));

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, "");
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return (
    <div
      className="min-h-screen bg-[#070709] text-white flex items-center justify-center text-xs uppercase tracking-[0.18em]"
      style={{ fontFamily: "'Geist Mono', monospace" }}
      role="status"
      aria-live="polite"
    >
      Loading FUERA...
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <FueraToastProvider>
      <RouteScrollManager />
      <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/case-studies" element={<CaseStudiesPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
        <Route path="/about" element={<LeadershipPage />} />
        <Route path="/digital-marketing" element={<Navigate to="/" replace />} />
        <Route path="/tech-solutions" element={<Navigate to="/" replace />} />
        <Route path="/fuera-tech-solutions" element={<Navigate to="/" replace />} />
        <Route path="/furatech" element={<Navigate to="/" replace />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/services/:serviceId" element={<ServicePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
    </FueraToastProvider>
  </BrowserRouter>
);
