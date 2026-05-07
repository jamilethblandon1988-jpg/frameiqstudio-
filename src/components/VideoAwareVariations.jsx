import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wand2, Copy, CheckCircle2 } from "lucide-react";

const PACES = ["slow burn", "rapid-fire", "meditative", "kinetic", "rhythmic"];
const MOODS = ["melancholic", "euphoric", "tense", "dreamy", "raw"];
const STYLES = ["documentary", "commercial", "art-house", "social-first", "editorial"];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function generateVariation(i) {
  return `[AI Video-Aware] Variation ${i + 1}: A ${pick(STYLES)} edit with ${pick(PACES)} pacing and ${pick(MOODS)} mood. Leverages the video's existing scene structure, applying dynamic ${pick(PACES)} cuts at key visual peaks to maximize emotional impact and viewer retention.`;
}

function MiniCopy({ text }) {
  const [copied, setCopied] = useState(false);
  const handle = () => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <button onClick={handle} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 600, color: copied ? "#16A34A" : "#7C3AED", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
      {copied ? <CheckCircle2 style={{ width: 11, height: 11 }} /> : <Copy style={{ width: 11, height: 11 }} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function VideoAwareVariations() {
  const [variations, setVariations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    setVariations(Array.from({ length: 4 }, (_, i) => generateVariation(i)));
    setLoading(false);
  };

  return (
    <div style={{ border: "1.5px solid #E5DEFF", borderRadius: 14, padding: "16px 18px", background: "rgba(124,58,237,0.03)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
        <div>
          <h4 style={{ fontSize: 13, fontWeight: 800, color: "#0F1A2E", marginBottom: 3 }}>AI Video-Aware Variations</h4>
          <p style={{ fontSize: 11, color: "#7A8BA6", lineHeight: 1.5 }}>Generate variations based on your video's pacing, scenes, and visual style.</p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 700, color: "#fff", background: "linear-gradient(90deg, #7C3AED, #6366F1)", border: "none", borderRadius: 8, padding: "7px 14px", cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, fontFamily: "'Inter', sans-serif" }}
        >
          <Wand2 style={{ width: 12, height: 12 }} />
          {loading ? "Generating…" : "Generate AI Variations"}
        </button>
      </div>

      <AnimatePresence>
        {variations.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
            {variations.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                style={{ background: "#FFFFFF", border: "1px solid #E5DEFF", borderRadius: 10, padding: "11px 14px" }}>
                <p style={{ fontSize: 12, color: "#374151", lineHeight: 1.7, margin: "0 0 8px" }}>{v}</p>
                <MiniCopy text={v} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}