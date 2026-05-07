import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";

const LOGO = "https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/726b49192_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle33.png";

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(async () => {
      const authed = await base44.auth.isAuthenticated();
      if (authed) {
        navigate("/dashboard");
        return;
      }
      const lang = localStorage.getItem("appLanguage");
      navigate(lang ? "/landing" : "/language");
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ background: "#FFFFFF" }} className="min-h-screen flex flex-col items-center justify-center font-inter">
      <motion.div
        initial={{ opacity: 0, scale: 1.0 }}
        animate={{ opacity: 1, scale: 1.06 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <img
          src={LOGO}
          alt="FrameIQ Studio — AI Video Analysis Platform"
          loading="eager"
          style={{ width: "clamp(260px, 48vw, 560px)", height: "auto" }}
        />
      </motion.div>
    </div>
  );
}