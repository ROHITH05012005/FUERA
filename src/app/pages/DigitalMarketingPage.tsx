import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import ShutterRollTemplate from "../components/ui/shutter-roll-template";
import EnquiryModal from "../components/ui/EnquiryModal";
import { useSEO } from "../hooks/useSEO";

export default function DigitalMarketingPage() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [scope, setScope] = useState("Department 02 — FUERA Digital Marketing");

  useSEO({
    title: "FUERA Digital Marketing — 14 Growth Divisions | FUERA",
    description:
      "Department 02 of FUERA: Website & E-commerce, SEO & Search, Google Business Profile, Social Media, Reels & Video Production, Meta/Google/YouTube Ads, Influencer Marketing, Branding, WhatsApp/Email, E-commerce Growth, Field & Event Marketing, Lead Generation & ORM.",
    path: "/digital-marketing",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleStartCampaign = (selectedScope?: string) => {
    setScope(selectedScope || "Department 02 — FUERA Digital Marketing");
    setModalOpen(true);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#2c2d1e]">
      {/* Return to FUERA Home Quick Nav Button */}
      <div className="fixed bottom-4 left-4 z-[999] pointer-events-auto sm:hidden">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#121214]/90 hover:bg-[#E6002A] text-white text-xs font-semibold backdrop-blur-md transition-all shadow-xl border border-white/15 group"
          title="Return to FUERA Home"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>FUERA Home</span>
        </Link>
      </div>

      <ShutterRollTemplate
        height="100vh"
        preloader={true}
        onStartCampaign={handleStartCampaign}
        onOpenService={(path) => navigate(path)}
      />

      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialScope={scope}
      />
    </div>
  );
}
