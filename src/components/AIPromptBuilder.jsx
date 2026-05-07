import { useState } from "react";
import { Wand2, Copy, CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const subjects = ["person", "product", "creator", "athlete", "object"];
const locations = ["studio", "street", "forest", "kitchen", "rooftop"];
const lighting = ["natural", "neon", "soft", "dramatic", "golden hour"];
const movements = ["slow pan", "handheld", "dolly in", "static", "gimbal glide"];
const tones = ["dramatic", "fun", "casual", "premium", "energetic"];
const hooks = ["Stop scrolling", "You need to see this", "Watch this", "Try this", "Nobody talks about this"];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const STYLE_TEMPLATES = {
  Cinematic: "Cinematic shot of [subject] in [location], using [lighting] lighting and [camera_movement] movement, framed with [composition] composition, captured on [camera_type] with a [color_palette] color palette, evoking [emotion] and emphasizing [visual_focus], edited with [editing_style] pacing.",
  "TikTok Viral": `Create a fast-paced TikTok-style video featuring [subject] in [context], starting with a strong hook: "[hook]". Use [camera_style] shots, [transition_type] transitions, and a [tone] tone. Emphasize [focus_point] and keep pacing [pacing_style] to maximize retention.`,
  "Product Video": "Create a clean product-focused video showcasing [product] in [environment], using [lighting] lighting and [camera_angle] angles. Highlight [feature] with [movement_style] shots, paired with a [tone] tone and [background_style] background.",
  "Marketing / UGC": "Create a UGC-style marketing video where [creator_type] talks about [product_or_service] in [setting]. Use [tone] delivery, [camera_style] framing, and highlight key points: [benefit_1], [benefit_2], [benefit_3].",
  Storytelling: `Create a storytelling video where [character] experiences [situation] in [location]. Start with the hook: "[hook]". Use [narrative_tone] narration, [visual_style] visuals, and [camera_movement] movement to build emotion.`,
};

// Detect hints from user input
function extractFromInput(input) {
  const lower = input.toLowerCase();
  const subjectHints = { person: "person", people: "person", man: "person", woman: "person", athlete: "athlete", creator: "creator", product: "product", object: "object" };
  const locationHints = { studio: "studio", street: "street", forest: "forest", kitchen: "kitchen", rooftop: "rooftop", city: "street", outdoor: "street", nature: "forest", home: "kitchen" };
  const toneHints = { cinematic: "dramatic", dramatic: "dramatic", fun: "fun", casual: "casual", premium: "premium", energetic: "energetic", fast: "energetic", slow: "dramatic" };

  let subject = null, location = null, tone = null;
  for (const [k, v] of Object.entries(subjectHints)) { if (lower.includes(k)) { subject = v; break; } }
  for (const [k, v] of Object.entries(locationHints)) { if (lower.includes(k)) { location = v; break; } }
  for (const [k, v] of Object.entries(toneHints)) { if (lower.includes(k)) { tone = v; break; } }

  return { subject: subject || pick(subjects), location: location || pick(locations), tone: tone || pick(tones) };
}

function buildPrompt(template, hints) {
  return template
    .replace(/\[subject\]/g, hints.subject)
    .replace(/\[location\]/g, hints.location)
    .replace(/\[context\]/g, hints.location)
    .replace(/\[setting\]/g, hints.location)
    .replace(/\[environment\]/g, hints.location)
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
    .replace(/\[tone\]/g, hints.tone)
    .replace(/\[focus_point\]/g, "the main subject")
    .replace(/\[pacing_style\]/g, "rapid")
    .replace(/\[hook\]/g, pick(hooks))
    .replace(/\[product\]/g, hints.subject)
    .replace(/\[feature\]/g, "the key feature")
    .replace(/\[movement_style\]/g, pick(movements))
    .replace(/\[background_style\]/g, "clean white")
    .replace(/\[creator_type\]/g, "a real user")
    .replace(/\[product_or_service\]/g, hints.subject)
    .replace(/\[benefit_1\]/g, "ease of use")
    .replace(/\[benefit_2\]/g, "great results")
    .replace(/\[benefit_3\]/g, "saves time")
    .replace(/\[character\]/g, hints.subject)
    .replace(/\[situation\]/g, "an unexpected challenge")
    .replace(/\[narrative_tone\]/g, hints.tone)
    .replace(/\[visual_style\]/g, "cinematic")
    .replace(/\[\w+\]/g, "[custom]");
}

function MiniCopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const handle = () => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <button onClick={handle} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: copied ? "#16A34A" : "#4F46E5", background: copied ? "rgba(22,163,74,0.08)" : "rgba(79,70,229,0.08)", border: `1px solid ${copied ? "rgba(22,163,74,0.2)" : "rgba(79,70,229,0.2)"}`, borderRadius: 8, padding: "5px 12px", cursor: "pointer", fontFamily: "'Inter', sans-serif", transition: "all 0.15s" }}>
      {copied ? <CheckCircle2 style={{ width: 12, height: 12 }} /> : <Copy style={{ width: 12, height: 12 }} />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

const AI_ADJECTIVES = ["ultra-cinematic", "visually stunning", "high-contrast", "emotionally charged", "fast-paced", "hypnotic"];
const AI_HOOKS = ["In a world where nothing is ordinary", "You've never seen anything like this", "This changes everything", "The moment that changes it all"];

function simulateAIPrompt(base, style) {
  const adj = AI_ADJECTIVES[Math.floor(Math.random() * AI_ADJECTIVES.length)];
  const hook = AI_HOOKS[Math.floor(Math.random() * AI_HOOKS.length)];
  return `[AI Enhanced] ${hook} — ${adj} ${style.toLowerCase()} video: ${base.replace(/\[custom\]/g, "[refined]")}`;
}

export default function AIPromptBuilder() {
  const [input, setInput] = useState("");
  const [style, setStyle] = useState("Cinematic");
  const [results, setResults] = useState([]);
  const [aiMode, setAiMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    const template = STYLE_TEMPLATES[style];
    const hints = extractFromInput(input);
    const base = Array.from({ length: 3 }, () => buildPrompt(template, hints));
    if (aiMode) {
      setLoading(true);
      await new Promise(r => setTimeout(r, 600));
      setResults(base.map(b => simulateAIPrompt(b, style)));
      setLoading(false);
    } else {
      setResults(base);
    }
  };

  return (
    <div style={{ background: "#FFFFFF", border: "1.5px solid #E5E7EB", borderRadius: 18, padding: "28px 32px", marginBottom: 32, boxShadow: "0 2px 14px rgba(0,0,0,0.05)" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 6, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: aiMode ? "rgba(124,58,237,0.15)" : "rgba(124,58,237,0.08)", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${aiMode ? "rgba(124,58,237,0.3)" : "rgba(124,58,237,0.15)"}`, flexShrink: 0, transition: "all 0.2s" }}>
            <Wand2 style={{ width: 17, height: 17, color: "#7C3AED" }} />
          </div>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 800, color: "#0F1A2E", marginBottom: 1 }}>AI Prompt Builder</h2>
            <p style={{ fontSize: 13, color: "#6B7280" }}>Describe the video you want to create.</p>
          </div>
        </div>
        {/* AI Mode Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: aiMode ? "rgba(124,58,237,0.06)" : "#F9FAFB", border: `1px solid ${aiMode ? "rgba(124,58,237,0.2)" : "#E5E7EB"}`, borderRadius: 12, padding: "8px 14px", transition: "all 0.2s" }}>
          <Zap style={{ width: 13, height: 13, color: aiMode ? "#7C3AED" : "#9CA3AF" }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: aiMode ? "#7C3AED" : "#6B7280", fontFamily: "'Inter', sans-serif" }}>AI Mode: {aiMode ? "ON" : "OFF"}</span>
          <button
            onClick={() => setAiMode(v => !v)}
            style={{ width: 36, height: 20, borderRadius: 99, background: aiMode ? "#7C3AED" : "#D1D5DB", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}
          >
            <div style={{ position: "absolute", top: 2, left: aiMode ? 18 : 2, width: 16, height: 16, borderRadius: "50%", background: "#FFFFFF", transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
          </button>
        </div>
      </div>
      {aiMode && (
        <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.15)", borderRadius: 8, padding: "6px 12px", marginBottom: 10 }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#7C3AED" }} />
          <span style={{ fontSize: 11, color: "#7C3AED", fontWeight: 500, fontFamily: "'Inter', sans-serif" }}>AI Mode is currently running in simulation mode.</span>
        </div>
      )}

      {/* Inputs */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18 }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Example: a cinematic video of a person walking in the rain"
          rows={3}
          style={{ width: "100%", border: "1.5px solid #E5E7EB", borderRadius: 12, padding: "12px 14px", fontSize: 14, color: "#111827", fontFamily: "'Inter', sans-serif", resize: "vertical", outline: "none", background: "#F9FAFB", lineHeight: 1.6, boxSizing: "border-box" }}
          onFocus={e => e.target.style.borderColor = "#7C3AED"}
          onBlur={e => e.target.style.borderColor = "#E5E7EB"}
        />
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            style={{ flex: 1, minWidth: 160, height: 42, border: "1.5px solid #E5E7EB", borderRadius: 10, padding: "0 12px", fontSize: 13, fontWeight: 500, color: "#374151", fontFamily: "'Inter', sans-serif", background: "#F9FAFB", outline: "none", cursor: "pointer" }}
          >
            {Object.keys(STYLE_TEMPLATES).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <Button
            onClick={handleGenerate}
            disabled={!input.trim()}
            style={{ height: 42, borderRadius: 10, fontSize: 13, fontWeight: 700, background: "linear-gradient(90deg, #7C3AED, #6366F1)", paddingLeft: 20, paddingRight: 20, flexShrink: 0 }}
            className="text-white hover:opacity-90 transition-opacity disabled:opacity-40"
          >
            <Wand2 style={{ width: 13, height: 13 }} /> Generate Prompt
          </Button>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: "#9CA3AF", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 4 }}>Generated Prompts</p>
          {results.map((r, i) => (
            <div key={i} style={{ background: "#F8F6FF", border: "1px solid #E5DEFF", borderRadius: 12, padding: "14px 16px" }}>
              <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.75, marginBottom: 12 }}>{r}</p>
              <div style={{ display: "flex", gap: 8 }}>
                <MiniCopyButton text={r} />
                <button disabled style={{ fontSize: 12, fontWeight: 600, color: "#9CA3AF", background: "#F3F4F6", border: "1px solid #E5E7EB", borderRadius: 8, padding: "5px 12px", cursor: "not-allowed", fontFamily: "'Inter', sans-serif" }}>Use in FrameIQ</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}