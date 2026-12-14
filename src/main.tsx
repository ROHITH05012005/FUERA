import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import App from "./app/App.tsx";
import ClientsPage from "./app/pages/ClientsPage.tsx";
import CaseStudiesPage from "./app/pages/CaseStudiesPage.tsx";
import CareersPage from "./app/pages/CareersPage.tsx";
import ServicePage from "./app/pages/ServicePage.tsx";
import ContactPage from "./app/pages/ContactPage.tsx";
import LeadershipPage from "./app/pages/LeadershipPage.tsx";
import PrivacyPage from "./app/pages/PrivacyPage.tsx";
import TermsPage from "./app/pages/TermsPage.tsx";
import "./styles/index.css";

// Enforce luxury dark aesthetic
document.documentElement.classList.add("dark");
localStorage.setItem("theme", "dark");

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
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
    </Routes>
  </BrowserRouter>
);