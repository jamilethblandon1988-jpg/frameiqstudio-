import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, RefreshCw, Wand2, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import VideoAwareVariations from "./VideoAwareVariations";
import CreativeInsights from "./CreativeInsights";
import { Button } from "@/components/ui/button";
import { useI18n } from "../lib/i18n";

function CopyButton({ text }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={handleCopy} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: copied ? "#22C55E" : "#94A3B8", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
      {copied ? <CheckCircle2 style={{ width: 11, height: 11 }} /> : <Copy style={{ width: 11, height: 11 }} />}
      {copied ? t("intelligence.buttons.copyDone") : t("intelligence.buttons.copy")}
    </button>
  );
}

function SceneCard({ scene }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: "1px solid #EAF0F8", borderRadius: 12, background: "#FFFFFF", overflow: "hidden" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px", background: "none", border: "none", cursor: "pointer" }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#0F1A2E" }}>{scene.title}</span>
        {open ? <ChevronUp style={{ width: 14, height: 14, color: "#94A3B8" }} /> : <ChevronDown style={{ width: 14, height: 14, color: "#94A3B8" }} />}
      </button>
      {open && (
        <div style={{ padding: "0 14px 14px", borderTop: "1px solid #F1F5F9" }}>
          {Object.entries(scene.fields).map(([k, v]) => (
            <div key={k} style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: "#7C3AED", minWidth: 120, paddingTop: 1 }}>{k}</span>
              <span style={{ fontSize: 11, color: "#4A5568", lineHeight: 1.6 }}>{v}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ContentIntelligencePanel() {
  const { t, locale } = useI18n();
  const [activeTab, setActiveTab] = useState("style");
  const [copied, setCopied] = useState(false);

  // Data pulled from locale so it switches on language change
  const GLOBAL_STYLE = locale.intelligence?.globalStyle ||
    `Cinematic documentary style, shot indoors with diffuse artificial light. The image features intentional motion blur that creates a sense of energy and controlled chaos. Handheld or softly stabilized camera. Medium-fast pacing. Cold color palette with bluish and gray tones. Urban-nocturnal atmosphere with diffuse human presence.`;

  const SCENES = locale.intelligence?.scenes || [
    { id: 1, title: "Scene 01 — Indoor environment with movement", fields: { "Visual Style": "Urban documentary, visible digital grain, intentional blur.", "Camera": "Handheld, organic movement, soft unstable axis.", "Lighting": "Diffuse artificial, multiple sources, no dominant direction.", "Atmosphere": "Crowded interior, undefined space, sense of crowd.", "Movement": "People in constant motion, medium-high speed.", "Technique": "Motion blur, medium exposure.", "Composition": "Medium-open framing, no defined focal subject, visual chaos.", "Implicit Narrative": "Human transience, anonymity, urban life in flow." } },
    { id: 2, title: "Scene 02 — Diffuse human flow", fields: { "Visual Style": "Abstract-documentary, blurry silhouettes, soft textures.", "Camera": "Fixed or slight horizontal pan, low shutter speed.", "Lighting": "Artificial backlight, light halos around figures.", "Atmosphere": "Corridor or passage space, sense of anonymity.", "Movement": "Figures continuously crossing the frame.", "Technique": "Simulated long exposure, extreme motion blur.", "Composition": "Intentionally broken rule of thirds, minimal depth of field.", "Implicit Narrative": "The individual dissolved in the crowd, loneliness in the collective." } },
  ];

  const SHOT_LIST = locale.intelligence?.shotList || [
    { num: "SH-01", type: "Wide / Establishing", cam: "Handheld", dur: "3–5s", desc: "Full interior, blurred figures in motion." },
    { num: "SH-02", type: "Medium", cam: "Fixed", dur: "2–3s", desc: "Group in motion, foreground blur." },
    { num: "SH-03", type: "Close / Abstract", cam: "Handheld", dur: "1–2s", desc: "Movement detail, identity suppressed." },
    { num: "SH-04", type: "Wide / Cutaway", cam: "Slight pan", dur: "2–4s", desc: "Transition between spaces, flow continuity." },
    { num: "SH-05", type: "Medium / Exit", cam: "Fixed", dur: "3s", desc: "Main subject exits frame, natural motion fade." },
  ];

  const RECREATION_GUIDE = locale.intelligence?.recreationGuide ||
    `1. SETUP\n   — Location: indoor space with constant human traffic (station, hallway, event venue).\n   — Camera: any DSLR/mirrorless with video mode. Shutter 1/50s for natural motion blur.\n   — Lens: 24–50mm, aperture f/2.8 or wider for bokeh.\n\n2. LIGHTING\n   — Use existing ambient light. Avoid adding directional artificial lighting.\n   — If needed, supplement with a diffuse cold-temperature LED panel (5600K).\n\n3. SHOOTING (sequence)\n   — Shot 1 (0:00–0:05): wide establishing, handheld, capture the general flow.\n   — Shot 2 (0:05–0:10): fixed medium shot, let subjects cross the frame.\n   — Shot 3 (0:10–0:13): zoom into abstract movement detail.\n   — Shot 4 (0:13–0:17): soft panoramic cutaway.\n   — Shot 5 (0:17–0:20): close with figure exiting frame.\n\n4. EDITING\n   — Pacing: cuts every 3–5s per shot. No elaborate transitions.\n   — Color: slight desaturation +10%, cold temperature, medium contrast.\n   — Sound: clean diegetic ambience, no imposing music.\n\n5. DELIVERY\n   — Resolution: 1080p / 25fps. Format: MP4 H.264.`;

  const IMPROVEMENTS = locale.intelligence?.improvements || [
    { tag: "Retention", text: "Add an impact cut in the first 2 seconds to anchor attention before the blur kicks in." },
    { tag: "Visual Energy", text: "Alternate fast shots (0.5s) with long shots (4–5s) to create rhythmic tension." },
    { tag: "Narrative Hook", text: "Introduce a semi-visible focal subject that appears and disappears — creates intrigue without revealing." },
    { tag: "Audio", text: "Use minimalist sound design: a heartbeat, a breath, or a soft tone amplifies the visual drama." },
    { tag: "Color", text: "Push teal into shadows and lift orange in highlights for an instant cinematic contrast." },
  ];

  const VARIATIONS = locale.intelligence?.variations || [
    { num: "V1", title: "Urban Hyperlapse", desc: "Same location but with an 8x accelerated timelapse. Human figures as light trails. Minimalist electronic music. More commercial and dynamic feel." },
    { num: "V2", title: "Freeze + Motion Contrast", desc: "Alternate frozen frames with bursts of movement. The contrast between stillness and chaos creates immediate narrative impact. Ideal for social media." },
    { num: "V3", title: "Documentary Double Exposure", desc: "Overlay two shots of the same space at different moments. Rich visual texture, sense of memory and time. Nearly monochromatic desaturated palette." },
  ];

  const TABS = [
    { id: "style", label: t("intelligence.tabs.style") },
    { id: "scenes", label: t("intelligence.tabs.scenes") },
    { id: "shots", label: t("intelligence.tabs.shots") },
    { id: "guide", label: t("intelligence.tabs.guide") },
    { id: "improve", label: t("intelligence.tabs.improve") },
    { id: "variations", label: t("intelligence.tabs.variations") },
    { id: "insights", label: "Creative Insights" },
  ];

  const copyAll = () => {
    const all = `${t("intelligence.sections.globalStyle")}\n${GLOBAL_STYLE}\n\n${t("intelligence.sections.guide")}\n${RECREATION_GUIDE}`;
    navigator.clipboard.writeText(all);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Action buttons */}
      <div style={{ padding: "12px 16px", borderBottom: "1px solid #EAF0F8", display: "flex", gap: 6, flexWrap: "wrap" }}>
        <Button onClick={copyAll} size="sm" variant="outline" style={{ fontSize: 12, height: 42, borderRadius: 10, gap: 5, fontWeight: 600, background: "#F3F4F6", border: "1px solid #E5E7EB", color: "#374151" }} className="hover:bg-[#E5E7EB] transition-colors">
          {copied ? <CheckCircle2 style={{ width: 13, height: 13, color: "#22C55E" }} /> : <Copy style={{ width: 13, height: 13 }} />}
          {copied ? t("intelligence.buttons.copied") : t("intelligence.buttons.copyAll")}
        </Button>
        <Button size="sm" variant="outline" style={{ fontSize: 12, height: 42, borderRadius: 10, gap: 5, fontWeight: 600, background: "#F3F4F6", border: "1px solid #E5E7EB", color: "#374151" }} className="hover:bg-[#E5E7EB] transition-colors">
          <RefreshCw style={{ width: 13, height: 13 }} /> {t("intelligence.buttons.recreate")}
        </Button>
        <Button size="sm" style={{ fontSize: 12, height: 42, borderRadius: 10, gap: 5, fontWeight: 600, background: "linear-gradient(90deg, #4F46E5, #6366F1)" }} className="text-white hover:opacity-90">
          <Wand2 style={{ width: 12, height: 12 }} /> {t("intelligence.buttons.variations")}
        </Button>
      </div>

      {/* Tab bar */}
      <div style={{ display: "flex", gap: 0, overflowX: "auto", padding: "0 20px", borderBottom: "1px solid #E5E7EB", scrollbarWidth: "none" }}>
        {TABS.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            padding: "7px 14px", borderRadius: 0, border: "none",
            borderBottom: activeTab === tab.id ? "2px solid #4F46E5" : "2px solid transparent",
            background: "transparent", color: activeTab === tab.id ? "#111827" : "#6B7280",
            fontSize: 13, fontWeight: activeTab === tab.id ? 600 : 400, whiteSpace: "nowrap", cursor: "pointer", flexShrink: 0, transition: "color 0.15s"
          }}
          onMouseEnter={e => { if (activeTab !== tab.id) e.currentTarget.style.color = "#374151"; }}
          onMouseLeave={e => { if (activeTab !== tab.id) e.currentTarget.style.color = "#6B7280"; }}
          >{tab.label}</button>
        ))}
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>

            {activeTab === "style" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 800, color: "#0F1A2E" }}>{t("intelligence.sections.globalStyle")}</h3>
                  <CopyButton text={GLOBAL_STYLE} />
                </div>
                <div style={{ background: "#F8F6FF", border: "1px solid #E5DEFF", borderRadius: 12, padding: "14px 16px" }}>
                  <p style={{ fontSize: 12, color: "#4A5568", lineHeight: 1.75, margin: 0 }}>{GLOBAL_STYLE}</p>
                </div>
              </div>
            )}

            {activeTab === "scenes" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <h3 style={{ fontSize: 13, fontWeight: 800, color: "#0F1A2E", marginBottom: 4 }}>{t("intelligence.sections.scenes")}</h3>
                {SCENES.map(s => <SceneCard key={s.id} scene={s} />)}
              </div>
            )}

            {activeTab === "shots" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 800, color: "#0F1A2E" }}>{t("intelligence.sections.shots")}</h3>
                  <CopyButton text={SHOT_LIST.map(s => `${s.num} | ${s.type} | ${s.cam} | ${s.dur} | ${s.desc}`).join("\n")} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {SHOT_LIST.map(s => (
                    <div key={s.num} style={{ border: "1px solid #EAF0F8", borderRadius: 10, padding: "10px 12px", background: "#FFFFFF" }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontSize: 10, fontWeight: 800, color: "#7C3AED", background: "#F3EEFF", padding: "2px 8px", borderRadius: 20 }}>{s.num}</span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: "#0F1A2E" }}>{s.type}</span>
                        <span style={{ fontSize: 10, color: "#94A3B8", marginLeft: "auto" }}>{s.dur}</span>
                      </div>
                      <div style={{ display: "flex", gap: 6 }}>
                        <span style={{ fontSize: 10, color: "#7A8BA6" }}>📷 {s.cam}</span>
                        <span style={{ fontSize: 10, color: "#4A5568" }}>— {s.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "guide" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 800, color: "#0F1A2E" }}>{t("intelligence.sections.guide")}</h3>
                  <CopyButton text={RECREATION_GUIDE} />
                </div>
                <pre style={{ fontSize: 11, color: "#4A5568", lineHeight: 1.8, background: "#F8FAFC", border: "1px solid #EAF0F8", borderRadius: 12, padding: "14px 16px", whiteSpace: "pre-wrap", fontFamily: "monospace", margin: 0 }}>
                  {RECREATION_GUIDE}
                </pre>
              </div>
            )}

            {activeTab === "improve" && (
              <div>
                <h3 style={{ fontSize: 13, fontWeight: 800, color: "#0F1A2E", marginBottom: 10 }}>{t("intelligence.sections.improve")}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {IMPROVEMENTS.map((item, i) => (
                    <div key={i} style={{ border: "1px solid #EAF0F8", borderRadius: 10, padding: "10px 14px", background: "#FFFFFF", display: "flex", gap: 10 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: "#2563EB", background: "#EEF4FF", padding: "2px 8px", borderRadius: 20, flexShrink: 0, alignSelf: "flex-start", marginTop: 1 }}>{item.tag}</span>
                      <p style={{ fontSize: 12, color: "#4A5568", lineHeight: 1.65, margin: 0 }}>{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "variations" && (
              <div>
                <h3 style={{ fontSize: 13, fontWeight: 800, color: "#0F1A2E", marginBottom: 10 }}>{t("intelligence.sections.variations")}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                  {VARIATIONS.map(v => (
                    <div key={v.num} style={{ border: "1px solid #EAF0F8", borderRadius: 12, padding: "14px 16px", background: "#FFFFFF" }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                        <span style={{ fontSize: 10, fontWeight: 800, color: "#7C3AED", background: "#F3EEFF", padding: "2px 10px", borderRadius: 20 }}>{v.num}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#0F1A2E" }}>{v.title}</span>
                      </div>
                      <p style={{ fontSize: 11, color: "#4A5568", lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
                      <div style={{ marginTop: 10 }}>
                        <CopyButton text={`${v.title}\n${v.desc}`} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI Video-Aware Variations */}
                <VideoAwareVariations />
              </div>
            )}

            {activeTab === "insights" && <CreativeInsights />}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}