import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { FuratechDragonExperience } from "../components/furatech/FuratechDragonExperience";
import EnquiryModal from "../components/ui/EnquiryModal";
import { useSEO } from "../hooks/useSEO";

export default function TechSolutionsPage() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedScope, setSelectedScope] = useState("Enterprise Web Engineering");

  useSEO({
    title: "FUERA Tech Solutions — Build the Future of Your Business | FUERA",
    description:
      "FUERA Tech Solutions (Department 01 — FUERA): AI & Intelligent Automation, ERP & CRM Solutions, Software & Android App Development, Cloud & IT, Cybersecurity & AMC, Business Intelligence (Power BI), Engineering & IoT, Pinterest Platform Solutions, and Technical Internships.",
    path: "/tech-solutions",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleStartProject = (scope?: string) => {
    setSelectedScope(scope || "Enterprise Web Engineering");
    setModalOpen(true);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#080808] text-[#F5F5F5]">
      <FuratechDragonExperience
        onStartProject={handleStartProject}
        onContact={() => navigate("/contact")}
      />

      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialScope={selectedScope}
      />
    </div>
  );
}
