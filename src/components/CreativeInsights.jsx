import { useState } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, AreaChart, Area } from "recharts";
import { Lightbulb } from "lucide-react";

const RETENTION = [
  { t: "0s", v: 88 }, { t: "5s", v: 76 }, { t: "10s", v: 68 }, { t: "15s", v: 72 },
  { t: "20s", v: 55 }, { t: "25s", v: 62 }, { t: "30s", v: 58 }, { t: "35s", v: 71 },
  { t: "40s", v: 65 }, { t: "45s", v: 80 }, { t: "50s", v: 74 }, { t: "55s", v: 69 },
];

const RHYTHM = [
  { t: "0s", cuts: 2, motion: 40 }, { t: "5s", cuts: 5, motion: 68 },
  { t: "10s", cuts: 3, motion: 55 }, { t: "15s", cuts: 8, motion: 82 },
  { t: "20s", cuts: 4, motion: 61 }, { t: "25s", cuts: 6, motion: 75 },
  { t: "30s", cuts: 7, motion: 88 }, { t: "35s", cuts: 3, motion: 52 },
];

const SCENES = [
  { num: "S01", pacing: "Fast", intensity: 78, motion: "High", width: "22%" },
  { num: "S02", pacing: "Slow", intensity: 42, motion: "Low", width: "30%" },
  { num: "S03", pacing: "Med", intensity: 65, motion: "Med", width: "18%" },
  { num: "S04", pacing: "Fast", intensity: 90, motion: "High", width: "30%" },
];

const PALETTE = ["#1A1A2E", "#16213E", "#4A90D9", "#A8D8EA", "#F7EAC0", "#E8B4B8"];

const RECOMMENDATIONS = [
  { tag: "Pacing", text: "Your pacing drops at 0:20 — consider a tighter cut to maintain energy." },
  { tag: "Hook", text: "The hook is weak — try a stronger visual opener in the first 2 seconds." },
  { tag: "Color", text: "Color palette is flat — add contrast or neon accents to pop on mobile." },
  { tag: "Motion", text: "Motion is low between 0:10–0:15 — add a dynamic shot for energy." },
  { tag: "Retention", text: "Viewers likely drop at 0:20 — place a re-engagement moment here." },
];

const HOOK_SCORE = 62;

function HookMeter({ score }) {
  const pct = Math.min(100, Math.max(0, score));
  const label = pct < 40 ? "Weak" : pct < 70 ? "Medium" : "Strong";
  const color = pct < 40 ? "#EF4444" : pct < 70 ? "#F59E0B" : "#22C55E";
  return (
    <div style={{ marginTop: 4 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 11, color: "#9CA3AF" }}>Weak</span>
        <span style={{ fontSize: 11, fontWeight: 700, color }}>{label} ({pct}%)</span>
        <span style={{ fontSize: 11, color: "#9CA3AF" }}>Strong</span>
      </div>
      <div style={{ height: 8, background: "#F3F4F6", borderRadius: 99, overflow: "hidden" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ height: "100%", background: `linear-gradient(90deg, #EF4444, #F59E0B, #22C55E)`, borderRadius: 99 }}
        />
      </div>
    </div>
  );
}

export default function CreativeInsights() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

      {/* Retention Energy */}
      <div style={{ background: "#FFFFFF", border: "1px solid #EAF0F8", borderRadius: 14, padding: "16px 18px" }}>
        <h4 style={{ fontSize: 12, fontWeight: 800, color: "#0F1A2E", marginBottom: 2 }}>Retention Energy Timeline</h4>
        <p style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 12 }}>Predicted viewer attention over the video duration.</p>
        <ResponsiveContainer width="100%" height={90}>
          <AreaChart data={RETENTION}>
            <defs>
              <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="t" tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #EAF0F8" }} formatter={(v) => [`${v}%`, "Energy"]} />
            <Area type="monotone" dataKey="v" stroke="#7C3AED" strokeWidth={2} fill="url(#retGrad)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Scene Breakdown */}
      <div style={{ background: "#FFFFFF", border: "1px solid #EAF0F8", borderRadius: 14, padding: "16px 18px" }}>
        <h4 style={{ fontSize: 12, fontWeight: 800, color: "#0F1A2E", marginBottom: 12 }}>Scene Breakdown</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {SCENES.map((s, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: "#7C3AED", minWidth: 28 }}>{s.num}</span>
              <div style={{ flex: 1, height: 22, background: "#F3F4F6", borderRadius: 6, overflow: "hidden" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: s.width }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  style={{ height: "100%", background: `rgba(124,58,237,${0.3 + (s.intensity / 100) * 0.6})`, borderRadius: 6, display: "flex", alignItems: "center", paddingLeft: 8 }}
                >
                  <span style={{ fontSize: 9, color: "#fff", fontWeight: 600, whiteSpace: "nowrap" }}>{s.pacing} · {s.motion} motion</span>
                </motion.div>
              </div>
              <span style={{ fontSize: 10, color: "#9CA3AF", minWidth: 24, textAlign: "right" }}>{s.intensity}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hook Strength */}
      <div style={{ background: "#FFFFFF", border: "1px solid #EAF0F8", borderRadius: 14, padding: "16px 18px" }}>
        <h4 style={{ fontSize: 12, fontWeight: 800, color: "#0F1A2E", marginBottom: 2 }}>Hook Strength Meter</h4>
        <p style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 10 }}>How effectively your video captures attention in the first 3 seconds.</p>
        <HookMeter score={HOOK_SCORE} />
      </div>

      {/* Visual Rhythm Curve */}
      <div style={{ background: "#FFFFFF", border: "1px solid #EAF0F8", borderRadius: 14, padding: "16px 18px" }}>
        <h4 style={{ fontSize: 12, fontWeight: 800, color: "#0F1A2E", marginBottom: 2 }}>Visual Rhythm Curve</h4>
        <p style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 12 }}>Cut frequency vs. motion intensity over time.</p>
        <ResponsiveContainer width="100%" height={80}>
          <LineChart data={RHYTHM}>
            <XAxis dataKey="t" tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, border: "1px solid #EAF0F8" }} />
            <Line type="monotone" dataKey="cuts" stroke="#4F46E5" strokeWidth={1.5} dot={false} name="Cuts/5s" />
            <Line type="monotone" dataKey="motion" stroke="#EC4899" strokeWidth={1.5} dot={false} name="Motion %" />
          </LineChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: 14, marginTop: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 12, height: 2, background: "#4F46E5", borderRadius: 99 }} /><span style={{ fontSize: 10, color: "#9CA3AF" }}>Cut Frequency</span></div>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}><div style={{ width: 12, height: 2, background: "#EC4899", borderRadius: 99 }} /><span style={{ fontSize: 10, color: "#9CA3AF" }}>Motion Intensity</span></div>
        </div>
      </div>

      {/* Color Mood Palette */}
      <div style={{ background: "#FFFFFF", border: "1px solid #EAF0F8", borderRadius: 14, padding: "16px 18px" }}>
        <h4 style={{ fontSize: 12, fontWeight: 800, color: "#0F1A2E", marginBottom: 10 }}>Color / Mood Palette</h4>
        <div style={{ display: "flex", gap: 8 }}>
          {PALETTE.map((c, i) => (
            <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.07 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: c, boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }} title={c} />
              <p style={{ fontSize: 9, color: "#9CA3AF", textAlign: "center", marginTop: 4 }}>{c}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI Creative Recommendations */}
      <div style={{ background: "rgba(124,58,237,0.03)", border: "1.5px solid #E5DEFF", borderRadius: 14, padding: "16px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <Lightbulb style={{ width: 15, height: 15, color: "#7C3AED" }} />
          <h4 style={{ fontSize: 12, fontWeight: 800, color: "#0F1A2E" }}>AI Creative Recommendations</h4>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {RECOMMENDATIONS.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
              style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <span style={{ fontSize: 9, fontWeight: 700, color: "#7C3AED", background: "rgba(124,58,237,0.1)", padding: "2px 8px", borderRadius: 20, flexShrink: 0, marginTop: 1 }}>{r.tag}</span>
              <p style={{ fontSize: 12, color: "#4A5568", lineHeight: 1.6, margin: 0 }}>{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}