import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Film, Scissors, Palette, Brain, Wand2, Layers, Clock, List, Zap, MessageSquare, Send, LogOut } from "lucide-react";
import UploadZone from "../components/UploadZone";
import ContentIntelligencePanel from "../components/ContentIntelligencePanel";

import GlobalFooter from "../components/GlobalFooter";
import { useI18n } from "../lib/i18n";

const LOGO = "https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/726b49192_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle33.png";

export default function Dashboard() {
  const [chatInput, setChatInput] = useState("");
  const navigate = useNavigate();
  const { t } = useI18n();

  const QUICK_ACTIONS = [
    { icon: Zap, title: t("dashboard.actions.fullAnalysis"), desc: t("dashboard.actions.fullAnalysisDesc") },
    { icon: List, title: t("dashboard.actions.shotList"), desc: t("dashboard.actions.shotListDesc") },
    { icon: Layers, title: t("dashboard.actions.objectDetection"), desc: t("dashboard.actions.objectDetectionDesc") },
    { icon: Clock, title: t("dashboard.actions.timestamps"), desc: t("dashboard.actions.timestampsDesc") },
    { icon: Brain, title: t("dashboard.actions.narrative"), desc: t("dashboard.actions.narrativeDesc") },
    { icon: Palette, title: t("dashboard.actions.visualStyle"), desc: t("dashboard.actions.visualStyleDesc") },
  ];

  return (
    <div style={{ background: "#F3F4F6", fontFamily: "'Inter', sans-serif", fontSize: 15 }} className="min-h-screen flex flex-col">

      {/* Header */}
      <header style={{ background: "#FFFFFF", borderBottom: "1px solid #E5E7EB", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
        <div className="max-w-7xl mx-auto px-8 h-[72px] flex items-center justify-between">
          <img src={LOGO} alt="FrameIQ Studio" style={{ width: 260, height: "auto", objectFit: "contain", display: "block" }} />
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/prompts-library")}
              style={{ fontSize: 13, fontWeight: 500, color: "#6B7280", background: "none", border: "none", cursor: "pointer", letterSpacing: "0.01em" }}
              className="hover:text-gray-900 transition-colors hidden sm:block">
              Prompts Library
            </button>
            <button
              onClick={() => base44.auth.logout()}
              style={{ fontSize: 13, fontWeight: 500, color: "#6B7280", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}
              className="hover:text-gray-900 transition-colors">
              <LogOut style={{ width: 14, height: 14 }} /> {t("nav.logout")}
            </button>
            <div
              style={{ background: "rgba(26,108,255,0.06)", borderRadius: 20, padding: "5px 12px", border: "1px solid rgba(26,108,255,0.12)" }}
              className="hidden sm:flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#1A6CFF] animate-pulse" />
              <span style={{ fontSize: 11, color: "#1A6CFF", fontWeight: 600, letterSpacing: "0.04em" }}>{t("dashboard.engineStatus")}</span>
            </div>
          </div>
        </div>
        <div style={{ height: 1, background: "#E5E7EB" }} />
      </header>

      {/* Two-column layout */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-10 py-8 grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* LEFT — Upload + Chat */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ background: "#F7F8FA", boxShadow: "0 4px 14px rgba(0,0,0,0.06)", borderRadius: 18, border: "1px solid #E5E7EB" }}
          className="flex flex-col overflow-hidden">

          {/* Panel header */}
          <div style={{ padding: "24px 32px", borderBottom: "1px solid #E5E7EB", background: "transparent", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: "rgba(79,70,229,0.08)", borderRadius: 10, minWidth: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(79,70,229,0.12)" }}>
              <MessageSquare style={{ width: 15, height: 15, color: "#4F46E5" }} />
            </div>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 600, color: "#111827", fontFamily: "'Inter', sans-serif" }}>{t("dashboard.leftPanel.title")}</h2>
              <p style={{ fontSize: 14, color: "#6B7280", marginTop: 2, fontWeight: 400 }}>{t("dashboard.leftPanel.subtitle")}</p>
            </div>
          </div>

          {/* Upload Zone */}
          <div style={{ padding: "0 32px", marginTop: 4 }}>
            <UploadZone />
          </div>

          {/* Quick Actions */}
          <div style={{ padding: "24px 32px 16px" }}>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#111827", marginBottom: 4, fontFamily: "'Inter', sans-serif" }}>{t("dashboard.actions.sectionTitle")}</p>
            <p style={{ fontSize: 14, color: "#6B7280", marginBottom: 16, fontWeight: 400 }}>{t("dashboard.actions.sectionSubtitle")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
              {QUICK_ACTIONS.map((action, i) => {
                const Icon = action.icon;
                return (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setChatInput(action.title)}
                    style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: 12, padding: "12px 14px", textAlign: "left", cursor: "pointer", transition: "border-color 0.18s, box-shadow 0.18s" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#4F46E5"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(79,70,229,0.07)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#E5E7EB"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(79,70,229,0.08)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 7 }}>
                      <Icon style={{ width: 13, height: 13, color: "#4F46E5" }} />
                    </div>
                    <p style={{ fontSize: 13, fontWeight: 500, color: "#111827", marginBottom: 2 }}>{action.title}</p>
                    <p style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5, fontWeight: 400 }}>{action.desc}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Chat input */}
          <div style={{ padding: "20px 32px 24px", marginTop: "auto" }}>
            <div style={{ border: "1px solid #E5E7EB", borderRadius: 12, background: "#F8F9FB", boxShadow: "inset 0 1px 2px rgba(0,0,0,0.03)" }} className="flex items-center gap-2 px-4 py-3">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={t("dashboard.chat.placeholder")}
                className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none" />
              <button
                style={{ background: "linear-gradient(90deg, #4F46E5, #6366F1)", borderRadius: 8, width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center" }}
                className="hover:opacity-90 transition-opacity shrink-0">
                <Send style={{ width: 12, height: 12, color: "#fff" }} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — Tabbed Results */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.08 }}
          style={{ background: "#FFFFFF", boxShadow: "0 6px 18px rgba(0,0,0,0.08)", borderRadius: 18, border: "1px solid #E5E7EB", minHeight: 420 }}
          className="flex flex-col overflow-hidden">

          <div style={{ padding: "22px 28px", borderBottom: "1px solid #E5E7EB" }}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: "#0F1A2E", letterSpacing: "-0.01em" }}>{t("dashboard.rightPanel.title")}</h2>
          </div>
          <div className="flex-1 overflow-hidden flex flex-col">
            <ContentIntelligencePanel />
          </div>
        </motion.div>

      </div>

      <GlobalFooter />
    </div>
  );
}