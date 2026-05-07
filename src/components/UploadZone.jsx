import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Film } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "../lib/i18n";

function ProcessingScreen({ t }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col items-center justify-center py-9 px-6 text-center"
    >
      <div style={{ position: "relative", width: 72, height: 72, marginBottom: 20 }}>
        <svg width="72" height="72" viewBox="0 0 72 72" style={{ position: "absolute", top: 0, left: 0 }}>
          <circle cx="36" cy="36" r="30" fill="none" stroke="#E3E7EE" strokeWidth="4" />
        </svg>
        <motion.svg
          width="72" height="72" viewBox="0 0 72 72"
          style={{ position: "absolute", top: 0, left: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="36" cy="36" r="30" fill="none" stroke="#1A6CFF" strokeWidth="4" strokeLinecap="round" strokeDasharray="52 140" />
        </motion.svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Film style={{ width: 24, height: 24, color: "#1A6CFF" }} />
        </div>
      </div>
      <h2 style={{ fontSize: 16, fontWeight: 600, color: "#111827", marginBottom: 4, fontFamily: "'Inter', sans-serif" }}>{t("uploadZone.analyzing")}</h2>
      <p style={{ fontSize: 14, color: "#6B7280", marginBottom: 18, fontWeight: 400 }}>{t("uploadZone.analyzeDesc")}</p>
      <div style={{ width: "100%", maxWidth: 240, height: 3, background: "#E3E7EE", borderRadius: 99, overflow: "hidden", marginBottom: 14 }}>
        <motion.div
          style={{ height: "100%", background: "linear-gradient(90deg, #1A6CFF, #4DA3FF)", borderRadius: 99 }}
          initial={{ width: "0%" }}
          animate={{ width: "75%" }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
      </div>
      <p style={{ fontSize: 10, color: "#A0AEBF", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 600 }}>{t("uploadZone.poweredBy")}</p>
    </motion.div>
  );
}

export default function UploadZone() {
  const { t } = useI18n();
  const [state, setState] = useState("idle");
  const [dragging, setDragging] = useState(false);

  const handleDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);
  const handleDrop = (e) => { e.preventDefault(); setDragging(false); setState("processing"); };
  const handleSelect = () => setState("processing");

  return (
    <AnimatePresence mode="wait">
      {state === "processing" ? (
        <ProcessingScreen key="processing" t={t} />
      ) : (
        <motion.div
          key="upload"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center px-6 py-5"
        >
          <h2 style={{ fontSize: 16, fontWeight: 600, color: "#111827", marginBottom: 3, textAlign: "center", fontFamily: "'Inter', sans-serif" }}>{t("uploadZone.title")}</h2>
          <p style={{ fontSize: 14, color: "#6B7280", marginBottom: 16, textAlign: "center", lineHeight: 1.6, fontWeight: 400 }}>
            {t("uploadZone.formats")} &nbsp;·&nbsp;
            <span style={{ color: "#A0AEBF" }}>{t("uploadZone.maxDuration")}</span>
          </p>
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className="w-full flex flex-col items-center gap-2.5 cursor-pointer transition-all duration-200"
            style={{ border: dragging ? "1.5px solid #4F46E5" : "1px dashed #D1D5DB", borderRadius: 14, background: dragging ? "rgba(79,70,229,0.04)" : "#FFFFFF", padding: "28px 20px", marginBottom: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
          >
            <div className="flex items-center justify-center" style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(26,108,255,0.09)" }}>
              <Upload style={{ width: 20, height: 20, color: "#1A6CFF" }} />
            </div>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#0F1A2E", margin: 0 }}>{t("uploadZone.dropHere")}</p>
            <p style={{ fontSize: 12, color: "#A0AEBF", margin: 0 }}>{t("uploadZone.orClick")}</p>
          </div>
          <Button
            onClick={handleSelect}
            className="w-full text-white hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(90deg, #4F46E5, #6366F1)", borderRadius: 12, height: 46, fontSize: 14, fontWeight: 600 }}
          >
            {t("uploadZone.selectBtn")}
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}