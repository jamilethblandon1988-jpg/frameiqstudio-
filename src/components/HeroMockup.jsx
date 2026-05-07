import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity } from "lucide-react";

const RESULTS = [
  { time: "00:01", label: "Personas borrosas detectadas", type: "Objeto", color: "#7C3AED", confidence: 92 },
  { time: "00:02", label: "Movimiento humano", type: "Acción", color: "#16A34A", confidence: 88 },
  { time: "00:03", label: "Ambiente interior", type: "Escena", color: "#2563EB", confidence: 95 },
  { time: "00:04", label: "Iluminación artificial", type: "Estilo visual", color: "#D97706", confidence: 90 },
  { time: "00:05", label: "Desenfoque de movimiento", type: "Técnica", color: "#DB2777", confidence: 87 },
];

const WAVE_BARS = [3, 8, 14, 22, 30, 38, 42, 38, 30, 22, 14, 8, 3, 6, 18, 32, 42, 36, 24, 12, 5, 10, 26, 40, 42, 34, 20, 9, 4, 7];

export default function HeroMockup() {
  const [scanY, setScanY] = useState(0);
  const [phase, setPhase] = useState("scanning"); // "scanning" | "done"
  const [visibleResults, setVisibleResults] = useState([]);
  const [progressPct, setProgressPct] = useState(0);

  // Scan line
  useEffect(() => {
    let y = 0;
    let dir = 1;
    const si = setInterval(() => {
      y += dir * 2;
      if (y >= 100) dir = -1;
      if (y <= 0) dir = 1;
      setScanY(y);
    }, 25);
    return () => clearInterval(si);
  }, []);

  // Progress bar
  useEffect(() => {
    const pi = setInterval(() => {
      setProgressPct(p => p >= 100 ? 100 : p + 1.2);
    }, 100);
    return () => clearInterval(pi);
  }, []);

  // Cycle: scan → show results → reset
  useEffect(() => {
    let resultInterval;
    let resetTimeout;

    const cycle = () => {
      setPhase("scanning");
      setVisibleResults([]);
      setProgressPct(0);

      const doneTimeout = setTimeout(() => {
        setPhase("done");
        let i = 0;
        resultInterval = setInterval(() => {
          if (i < RESULTS.length) {
            setVisibleResults(prev => [...prev, RESULTS[i]]);
            i++;
          } else {
            clearInterval(resultInterval);
            resetTimeout = setTimeout(cycle, 5000);
          }
        }, 700);
      }, 9000);

      return doneTimeout;
    };

    const dt = cycle();
    return () => {
      clearTimeout(dt);
      clearInterval(resultInterval);
      clearTimeout(resetTimeout);
    };
  }, []);

  return (
    <div style={{
      borderRadius: 20,
      border: "1px solid #EAF0F8",
      background: "#FFFFFF",
      overflow: "hidden",
      boxShadow: "0 20px 60px rgba(0,0,0,0.1), 0 4px 16px rgba(124,58,237,0.08)",
      maxWidth: 820,
      margin: "0 auto"
    }}>
      {/* Window bar */}
      <div style={{ background: "#F8FAFC", padding: "12px 18px", borderBottom: "1px solid #EAF0F8", display: "flex", alignItems: "center", gap: 8 }}>
        {["#FF5F57", "#FFBD2E", "#28C840"].map(c => (
          <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
        ))}
        <div style={{ flex: 1, textAlign: "center", fontSize: 11, color: "#94A3B8" }}>FrameIQ Studio — análisis en curso</div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Activity style={{ width: 10, height: 10, color: "#7C3AED" }} />
          <span style={{ fontSize: 10, color: "#7C3AED", fontWeight: 700 }}>LIVE</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>

        {/* LEFT: fixed video panel */}
        <div style={{
          borderRight: "1px solid #EAF0F8",
          background: "#08080f",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          gap: 14
        }}>
          {/* Video — fixed, never resizes */}
          <div style={{
            width: "100%",
            height: 160,
            borderRadius: 12,
            overflow: "hidden",
            position: "relative",
            flexShrink: 0
          }}>
            <img
              src="https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/3c95c707e_Screenshot2026-05-06112521.png"
              alt="video preview"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
            />
            {/* Vignette */}
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,0.45) 100%)" }} />

            {/* Scanning line — only during scan */}
            {phase === "scanning" && (
              <div style={{
                position: "absolute",
                left: 0, right: 0,
                height: 1.5,
                top: `${scanY}%`,
                background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.9), rgba(196,181,253,1), rgba(167,139,250,0.9), transparent)",
                boxShadow: "0 0 10px rgba(167,139,250,0.7), 0 0 24px rgba(167,139,250,0.3)",
                transition: "top 0.025s linear"
              }} />
            )}

            {/* Time */}
            <div style={{ position: "absolute", bottom: 8, left: 10, fontSize: 9, color: "rgba(255,255,255,0.4)", fontFamily: "monospace", letterSpacing: "0.06em" }}>
              00:{String(Math.min(59, Math.floor(progressPct / 2))).padStart(2, "0")} / 01:32
            </div>

            {/* Status dot */}
            {phase === "scanning" && (
              <div style={{ position: "absolute", top: 8, right: 10, display: "flex", alignItems: "center", gap: 4 }}>
                <motion.div animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }}
                  style={{ width: 5, height: 5, borderRadius: "50%", background: "#A78BFA" }} />
                <span style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", letterSpacing: "0.08em" }}>ANALYZE</span>
              </div>
            )}
            {phase === "done" && (
              <div style={{ position: "absolute", top: 8, right: 10, display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#22C55E" }} />
                <span style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", letterSpacing: "0.08em" }}>DONE</span>
              </div>
            )}
          </div>

          {/* Progress bar */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>
                {phase === "scanning" ? "Procesando…" : "Análisis completo"}
              </span>
              <span style={{ fontSize: 9, color: "#A78BFA", fontFamily: "monospace", fontWeight: 700 }}>
                {phase === "done" ? "100" : Math.min(99, Math.round(progressPct))}%
              </span>
            </div>
            <div style={{ height: 2, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
              <motion.div
                animate={{ width: phase === "done" ? "100%" : `${Math.min(99, progressPct)}%` }}
                transition={{ duration: 0.4 }}
                style={{ height: "100%", background: "linear-gradient(90deg, #7C3AED, #A78BFA)", borderRadius: 99 }}
              />
            </div>
          </div>

          {/* Waveform — only during scan */}
          <div style={{ height: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {phase === "scanning" ? (
              <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                {WAVE_BARS.map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{ scaleY: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.04, ease: "easeInOut" }}
                    style={{ width: 3, height: h, borderRadius: 99, background: `rgba(167,139,250,${0.3 + (h / 42) * 0.7})`, transformOrigin: "center" }}
                  />
                ))}
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E" }} />
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: "monospace", letterSpacing: "0.07em" }}>Análisis completo</span>
              </div>
            )}
          </div>

          {phase === "scanning" && (
            <p style={{ textAlign: "center", fontSize: 10, color: "rgba(255,255,255,0.25)", fontFamily: "monospace", letterSpacing: "0.08em", marginTop: -6 }}>
              Analizando video con IA…
            </p>
          )}
        </div>

        {/* RIGHT: results panel */}
        <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 6, background: "#FAFBFD", minHeight: 320 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <p style={{ fontSize: 10, color: "#94A3B8", fontFamily: "monospace", letterSpacing: "0.07em" }}>RESULTADOS DETECTADOS</p>
            {phase === "scanning" && (
              <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }}
                style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#A78BFA" }} />
                <span style={{ fontSize: 9, color: "#A78BFA", fontFamily: "monospace" }}>procesando</span>
              </motion.div>
            )}
          </div>

          <AnimatePresence>
            {phase === "done" && visibleResults.filter(Boolean).map((r) => (
              <motion.div
                key={r.time}
                initial={{ opacity: 0, x: 14, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 10, background: "#FFFFFF", border: "1px solid #EAF0F8", boxShadow: "0 1px 4px rgba(0,0,0,0.03)" }}
              >
                <span style={{ fontSize: 9, fontFamily: "monospace", color: "#94A3B8", minWidth: 34 }}>{r.time}</span>
                <span style={{ fontSize: 11, color: "#2D3A4D", flex: 1 }}>{r.label}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ fontSize: 9, color: "#94A3B8" }}>{r.confidence}%</span>
                  <span style={{ fontSize: 9, fontWeight: 700, color: r.color, background: `${r.color}15`, padding: "2px 7px", borderRadius: 20, whiteSpace: "nowrap" }}>{r.type}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {phase === "scanning" && (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 28 }}>
                {[0.5, 0.8, 1, 0.7, 0.9, 0.6, 1].map((s, i) => (
                  <motion.div
                    key={i}
                    animate={{ scaleY: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.0, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
                    style={{ width: 3, height: 28 * s, borderRadius: 99, background: "#E2D9F3", transformOrigin: "bottom" }}
                  />
                ))}
              </div>
              <span style={{ fontSize: 10, color: "#C4B5D9", fontFamily: "monospace", letterSpacing: "0.06em" }}>Esperando resultados…</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}