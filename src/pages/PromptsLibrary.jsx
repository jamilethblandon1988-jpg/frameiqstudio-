import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, BookOpen, Zap, ShoppingBag, ChevronRight, ArrowLeft, Wand2, Plus, LogOut, Copy, CheckCircle2, Megaphone, Mic } from "lucide-react";
import AIPromptBuilder from "../components/AIPromptBuilder";
import { Button } from "@/components/ui/button";
import { base44 } from "@/api/base44Client";
import LanguageSwitcher from "../components/LanguageSwitcher";

const LOGO = "https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/726b49192_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle33.png";

const CATEGORIES = [
  {
    id: "cinematic",
    name: "Cinematic",
    icon: BookOpen,
    color: "#7C3AED",
    bg: "rgba(124,58,237,0.08)",
    border: "rgba(124,58,237,0.15)",
    desc: "Dramatic, film-inspired video creation prompts for storytellers and directors.",
    template: "Cinematic shot of [subject] in [location], using [lighting] lighting and [camera_movement] movement, framed with [composition] composition, captured on [camera_type] with a [color_palette] color palette, evoking [emotion] and emphasizing [visual_focus], edited with [editing_style] pacing.",
  },
  {
    id: "tiktok-viral",
    name: "TikTok Viral",
    icon: Zap,
    color: "#EC4899",
    bg: "rgba(236,72,153,0.08)",
    border: "rgba(236,72,153,0.15)",
    desc: "High-energy, scroll-stopping prompts optimized for short-form social media.",
    template: `Create a fast-paced TikTok-style video featuring [subject] in [context], starting with a strong hook: "[hook]". Use [camera_style] shots, [transition_type] transitions, and a [tone] tone. Emphasize [focus_point] and keep pacing [pacing_style] to maximize retention.`,
  },
  {
    id: "product-videos",
    name: "Product Videos",
    icon: ShoppingBag,
    color: "#2563EB",
    bg: "rgba(37,99,235,0.08)",
    border: "rgba(37,99,235,0.15)",
    desc: "Professional product showcase prompts for e-commerce and brand campaigns.",
    template: "Create a clean product-focused video showcasing [product] in [environment], using [lighting] lighting and [camera_angle] angles. Highlight [feature] with [movement_style] shots, paired with a [tone] tone and [background_style] background.",
  },
  {
    id: "marketing-ugc",
    name: "Marketing / UGC",
    icon: Megaphone,
    color: "#D97706",
    bg: "rgba(217,119,6,0.08)",
    border: "rgba(217,119,6,0.15)",
    desc: "Authentic user-generated content and marketing video prompts for brands.",
    template: "Create a UGC-style marketing video where [creator_type] talks about [product_or_service] in [setting]. Use [tone] delivery, [camera_style] framing, and highlight key points: [benefit_1], [benefit_2], [benefit_3].",
  },
  {
    id: "storytelling-hooks",
    name: "Storytelling / Hooks",
    icon: Mic,
    color: "#16A34A",
    bg: "rgba(22,163,74,0.08)",
    border: "rgba(22,163,74,0.15)",
    desc: "Narrative-driven prompts built to hook viewers and drive emotional engagement.",
    template: `Create a storytelling video where [character] experiences [situation] in [location]. Start with the hook: "[hook]". Use [narrative_tone] narration, [visual_style] visuals, and [camera_movement] movement to build emotion.`,
  },
];

const subjects = ["person", "product", "creator", "athlete", "object"];
const locations = ["studio", "street", "forest", "kitchen", "rooftop"];
const lighting = ["natural", "neon", "soft", "dramatic", "golden hour"];
const movements = ["slow pan", "handheld", "dolly in", "static", "gimbal glide"];
const tones = ["dramatic", "fun", "casual", "premium", "energetic"];
const hooks = ["Stop scrolling", "You need to see this", "Watch this", "Try this", "Nobody talks about this"];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function generateFromTemplate(template) {
  return template
    .replace(/\[subject\]/g, pick(subjects))
    .replace(/\[location\]/g, pick(locations))
    .replace(/\[context\]/g, pick(locations))
    .replace(/\[setting\]/g, pick(locations))
    .replace(/\[environment\]/g, pick(locations))
    .replace(/\[lighting\]/g, pick(lighting))
    .replace(/\[camera_movement\]/g, pick(movements))
    .replace(/\[camera_style\]/g, "handheld")
    .replace(/\[camera_angle\]/g, "close-up")
    .replace(/\[composition\]/g, "rule of thirds")
    .replace(/\[camera_type\]/g, "cinema camera")
    .replace(/\[color_palette\]/g, "cool tones")
    .replace(/\[emotion\]/g, "tension")
    .replace(/\[visual_focus\]/g, "movement")
    .replace(/\[editing_style\]/g, "fast-cut")
    .replace(/\[transition_type\]/g, "jump cut")
    .replace(/\[tone\]/g, pick(tones))
    .replace(/\[focus_point\]/g, "the main subject")
    .replace(/\[pacing_style\]/g, "rapid")
    .replace(/\[hook\]/g, pick(hooks))
    .replace(/\[product\]/g, "the product")
    .replace(/\[feature\]/g, "the key feature")
    .replace(/\[movement_style\]/g, pick(movements))
    .replace(/\[background_style\]/g, "clean white")
    .replace(/\[creator_type\]/g, "a real user")
    .replace(/\[product_or_service\]/g, "the product")
    .replace(/\[benefit_1\]/g, "ease of use")
    .replace(/\[benefit_2\]/g, "great results")
    .replace(/\[benefit_3\]/g, "saves time")
    .replace(/\[character\]/g, pick(subjects))
    .replace(/\[situation\]/g, "an unexpected challenge")
    .replace(/\[narrative_tone\]/g, pick(tones))
    .replace(/\[visual_style\]/g, "cinematic")
    .replace(/\[\w+\]/g, "[custom]");
}

function CopyButton({ text, label = "Copy" }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600, color: copied ? "#16A34A" : "#4F46E5", background: copied ? "rgba(22,163,74,0.08)" : "rgba(79,70,229,0.08)", border: `1px solid ${copied ? "rgba(22,163,74,0.2)" : "rgba(79,70,229,0.2)"}`, borderRadius: 8, padding: "6px 14px", cursor: "pointer", transition: "all 0.18s", fontFamily: "'Inter', sans-serif" }}
    >
      {copied ? <CheckCircle2 style={{ width: 13, height: 13 }} /> : <Copy style={{ width: 13, height: 13 }} />}
      {copied ? "Copied!" : label}
    </button>
  );
}

function CategoryDetail({ category, onBack }) {
  const Icon = category.icon;
  const [variations, setVariations] = useState([]);

  const handleGenerate = () => {
    const generated = Array.from({ length: 10 }, () => generateFromTemplate(category.template));
    setVariations(generated);
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-6 hover:text-gray-900 transition-colors"
        style={{ fontSize: 13, color: "#6B7280", background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif" }}
      >
        <ArrowLeft style={{ width: 14, height: 14 }} /> Back to Prompts Library
      </button>

      {/* Header */}
      <div style={{ background: "#FFFFFF", border: "1.5px solid #E5E7EB", borderRadius: 18, padding: "32px 36px", marginBottom: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
        <div className="flex items-center gap-4">
          <div style={{ width: 52, height: 52, borderRadius: 14, background: category.bg, border: `1px solid ${category.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon style={{ width: 24, height: 24, color: category.color }} />
          </div>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "#0F1A2E", marginBottom: 2 }}>{category.name}</h1>
            <p style={{ fontSize: 14, color: "#6B7280" }}>{category.desc}</p>
          </div>
        </div>
      </div>

      {/* Base Template */}
      <div style={{ background: "#FFFFFF", border: "1.5px solid #E5E7EB", borderRadius: 18, padding: "28px 32px", marginBottom: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
          <div>
            <h2 style={{ fontSize: 14, fontWeight: 800, color: "#0F1A2E", marginBottom: 2 }}>Base Template</h2>
            <p style={{ fontSize: 12, color: "#9CA3AF" }}>Copy and customize this template for your video.</p>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <CopyButton text={category.template} label="Copy Template" />
            <button
              onClick={handleGenerate}
              style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600, color: "#FFFFFF", background: "linear-gradient(90deg, #4F46E5, #6366F1)", border: "none", borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontFamily: "'Inter', sans-serif" }}
            >
              <Wand2 style={{ width: 13, height: 13 }} /> Generate Variations
            </button>
          </div>
        </div>
        <div style={{ background: "#F8F6FF", border: "1px solid #E5DEFF", borderRadius: 12, padding: "18px 20px" }}>
          <pre style={{ fontSize: 13, color: "#374151", lineHeight: 1.8, whiteSpace: "pre-wrap", fontFamily: "'Inter', sans-serif", margin: 0 }}>{category.template}</pre>
        </div>
      </div>

      {/* Generated Variations */}
      {variations.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: 14, fontWeight: 800, color: "#0F1A2E", marginBottom: 14 }}>Generated Variations</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {variations.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                style={{ background: "#FFFFFF", border: "1.5px solid #E5E7EB", borderRadius: 14, padding: "18px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: category.color, background: category.bg, border: `1px solid ${category.border}`, padding: "2px 10px", borderRadius: 20 }}>#{i + 1}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <CopyButton text={v} label="Copy" />
                    <button
                      disabled
                      style={{ fontSize: 12, fontWeight: 600, color: "#9CA3AF", background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: 8, padding: "6px 14px", cursor: "not-allowed", fontFamily: "'Inter', sans-serif" }}
                    >Use in FrameIQ</button>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.75, margin: 0 }}>{v}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Empty additional prompts */}
      <div style={{ background: "#FFFFFF", border: "1.5px solid #E5E7EB", borderRadius: 18, padding: "40px 36px", textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
          <BookOpen style={{ width: 24, height: 24, color: "#9CA3AF" }} />
        </div>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "#374151", marginBottom: 8 }}>No prompts added yet.</h3>
        <p style={{ fontSize: 13, color: "#9CA3AF", marginBottom: 28 }}>Additional prompts for this category will appear here once added.</p>
        <button
          disabled
          style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: "#9CA3AF", background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: 10, padding: "8px 18px", cursor: "not-allowed", margin: "0 auto", fontFamily: "'Inter', sans-serif" }}
        >
          <Plus style={{ width: 14, height: 14 }} /> Add Prompts (coming soon)
        </button>
      </div>
    </motion.div>
  );
}

export default function PromptsLibrary() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <div style={{ background: "#F3F4F6", fontFamily: "'Inter', sans-serif", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

      {/* Header */}
      <header style={{ background: "#FFFFFF", borderBottom: "1px solid #E5E7EB", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
        <div className="max-w-7xl mx-auto px-8 h-[72px] flex items-center justify-between">
          <img src={LOGO} alt="FrameIQ Studio" style={{ width: 260, height: "auto", objectFit: "contain" }} />
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button
              onClick={() => navigate("/dashboard")}
              style={{ fontSize: 13, fontWeight: 500, color: "#6B7280", background: "none", border: "none", cursor: "pointer" }}
              className="hover:text-gray-900 transition-colors hidden sm:flex items-center gap-1.5"
            >
              <ArrowLeft style={{ width: 14, height: 14 }} /> Dashboard
            </button>
            <button
              onClick={() => base44.auth.logout()}
              style={{ fontSize: 13, fontWeight: 500, color: "#6B7280", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}
              className="hover:text-gray-900 transition-colors"
            >
              <LogOut style={{ width: 14, height: 14 }} /> Logout
            </button>
          </div>
        </div>
        <div style={{ height: 1, background: "#E5E7EB" }} />
      </header>

      {/* Main */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 md:px-10 py-10">

        {activeCategory ? (
          <CategoryDetail
            category={activeCategory}
            onBack={() => setActiveCategory(null)}
          />
        ) : (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>

            {/* Page title */}
            <div style={{ marginBottom: 28 }}>
              <h1 style={{ fontSize: 28, fontWeight: 800, color: "#0F1A2E", marginBottom: 6 }}>Prompts Library</h1>
              <p style={{ fontSize: 15, color: "#6B7280" }}>Free video creation prompts organized by category.</p>
            </div>

            {/* AI Prompt Builder */}
            <AIPromptBuilder />

            {/* Search */}
            <div style={{ position: "relative", marginBottom: 32 }}>
              <Search style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "#9CA3AF" }} />
              <input
                type="text"
                placeholder="Search prompts, styles, hooks…"
                disabled
                style={{ width: "100%", height: 48, paddingLeft: 44, paddingRight: 16, border: "1.5px solid #E5E7EB", borderRadius: 12, background: "#FFFFFF", fontSize: 14, color: "#374151", fontFamily: "'Inter', sans-serif", outline: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.03)", cursor: "not-allowed", opacity: 0.7 }}
              />
              <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", fontSize: 11, color: "#9CA3AF", fontWeight: 500 }}>coming soon</span>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CATEGORIES.map((cat, i) => {
                const Icon = cat.icon;
                return (
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    style={{ background: "#FFFFFF", border: "1.5px solid #E5E7EB", borderRadius: 18, padding: "28px 26px", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column", gap: 0 }}
                    className="hover:border-gray-300 hover:shadow-md transition-all"
                  >
                    <div style={{ width: 48, height: 48, borderRadius: 13, background: cat.bg, border: `1px solid ${cat.border}`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                      <Icon style={{ width: 22, height: 22, color: cat.color }} />
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 700, color: "#0F1A2E", marginBottom: 8 }}>{cat.name}</h3>
                    <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.6, flex: 1, marginBottom: 20 }}>{cat.desc}</p>
                    <Button
                      onClick={() => setActiveCategory(cat)}
                      variant="outline"
                      style={{ borderRadius: 10, height: 38, fontSize: 13, fontWeight: 600, borderColor: "#E5E7EB", color: "#374151", display: "flex", alignItems: "center", gap: 6 }}
                      className="hover:border-gray-400 hover:bg-gray-50 transition-all w-full justify-center"
                    >
                      Open Category <ChevronRight style={{ width: 14, height: 14 }} />
                    </Button>
                  </motion.div>
                );
              })}
            </div>

          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer style={{ background: "#F9FAFB", borderTop: "1px solid #E5E7EB", padding: "28px 0" }}>
        <div className="max-w-7xl mx-auto px-8 flex flex-wrap items-center justify-between gap-3">
          <span style={{ fontSize: 13, fontWeight: 500, color: "#6B7280" }}>FrameIQ Studio — © 2026</span>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy", "Terms", "Support", "Contact"].map(l => (
              <span key={l} style={{ fontSize: 13, color: "#6B7280", cursor: "pointer" }} className="hover:text-gray-900 transition-colors">{l}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}