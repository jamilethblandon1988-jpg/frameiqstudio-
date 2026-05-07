import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { Headphones, User, Mail, Tag, Upload, CheckCircle2, ArrowLeft, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOGO = "https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/726b49192_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle33.png";

const CATEGORIES = [
  "Technical Issue",
  "Billing Question",
  "Feature Request",
  "Bug Report",
  "General Inquiry",
];

const INPUT_STYLE = {
  border: "1.5px solid #E3E7EE",
  borderRadius: 12,
  height: 48,
  fontSize: 14,
  background: "#FAFBFD",
  paddingLeft: 42,
  width: "100%",
  outline: "none",
  color: "#0F1A2E",
};

function FieldLabel({ children }) {
  return (
    <label style={{ fontSize: 13, fontWeight: 500, color: "#4A5568", display: "block", marginBottom: 6 }}>
      {children}
    </label>
  );
}

function FieldIcon({ icon: Icon }) {
  return (
    <Icon style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "#A0AEBF", pointerEvents: "none" }} />
  );
}

function FieldError({ msg }) {
  if (!msg) return null;
  return <p style={{ fontSize: 12, color: "#FF5757", marginTop: 4 }}>{msg}</p>;
}

function SuccessModal({ onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ position: "fixed", inset: 0, background: "rgba(15,26,46,0.55)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          style={{ background: "#FFFFFF", borderRadius: 20, boxShadow: "0px 24px 60px rgba(0,0,0,0.18)", border: "1px solid #EAF0F8", padding: "40px 36px", maxWidth: 440, width: "100%", textAlign: "center", position: "relative" }}
        >
          {/* Close button */}
          <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, width: 30, height: 30, borderRadius: 8, background: "#F7F9FC", border: "1px solid #EAF0F8", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X style={{ width: 14, height: 14, color: "#7A8BA6" }} />
          </button>

          {/* Logo */}
          <img src={LOGO} alt="FrameIQ Studio" style={{ width: 200, height: "auto", objectFit: "contain", marginBottom: 24 }} />

          {/* Checkmark */}
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(34,197,94,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <CheckCircle2 style={{ width: 30, height: 30, color: "#22C55E" }} />
          </div>

          <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0F1A2E", marginBottom: 10 }}>
            Your message has been sent!
          </h2>
          <p style={{ fontSize: 14, color: "#7A8BA6", lineHeight: 1.7, marginBottom: 28 }}>
            Our support team has been notified and will contact you shortly.
          </p>

          <Button
            onClick={onClose}
            style={{ background: "#1A6CFF", borderRadius: 12, height: 44, fontSize: 14, fontWeight: 700, width: "100%" }}
            className="text-white hover:opacity-90 transition-opacity"
          >
            Close
          </Button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Support() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const emptyForm = { name: "", email: "", category: "", message: "" };
  const [form, setForm] = useState(emptyForm);
  const [attachment, setAttachment] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [dragging, setDragging] = useState(false);

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Please enter a valid email address.";
    if (!form.category) e.category = "Please select a category.";
    if (!form.message.trim()) e.message = "Please describe your issue.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    setSubmitError("");
    try {
      const body = `Support Request — FrameIQ Studio\n\nName: ${form.name}\nEmail: ${form.email}\nCategory: ${form.category}\n\nMessage:\n${form.message}\n\n${attachment ? `Attachment: ${attachment.name}` : "No attachment."}`;

      await base44.integrations.Core.SendEmail({
        to: "support@frameiqstudio.com",
        subject: `[FrameIQ Support] ${form.category} — from ${form.name}`,
        body,
      });
      setShowModal(true);
    } catch (err) {
      setSubmitError("Something went wrong. Please try again or email us directly at support@frameiqstudio.com.");
    } finally {
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setForm(emptyForm);
    setAttachment(null);
    setErrors({});
  };

  const handleFile = (file) => {
    if (file && file.size <= 5 * 1024 * 1024) setAttachment(file);
  };

  return (
    <div style={{ background: "#F7F9FC", minHeight: "100vh" }} className="font-inter flex flex-col">

      {showModal && <SuccessModal onClose={handleModalClose} />}

      {/* Header */}
      <header style={{ background: "#FFFFFF", borderBottom: "1px solid #EAF0F8", boxShadow: "0px 1px 10px rgba(0,0,0,0.04)" }}>
        <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
          <img src={LOGO} alt="FrameIQ Studio" style={{ width: 280, height: "auto", objectFit: "contain" }} />
          <button onClick={() => navigate("/dashboard")} className="flex items-center gap-1.5 hover:opacity-70 transition-opacity" style={{ fontSize: 13, color: "#7A8BA6", fontWeight: 500 }}>
            <ArrowLeft style={{ width: 14, height: 14 }} /> Back to Dashboard
          </button>
        </div>
        <div style={{ height: 2, background: "linear-gradient(90deg, #1A6CFF 0%, #4DA3FF 100%)" }} />
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-4 py-12">
        <div style={{ width: "100%", maxWidth: 640 }}>

          {/* Top icon + title */}
          <div className="flex flex-col items-center text-center mb-8">
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(26,108,255,0.08)", border: "1.5px solid rgba(26,108,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <Headphones style={{ width: 24, height: 24, color: "#1A6CFF" }} />
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 800, color: "#0F1A2E", marginBottom: 8 }}>How can I help you today?</h1>
            <p style={{ fontSize: 14, color: "#7A8BA6" }}>Describe your issue and our team will get back to you.</p>
          </div>

          {/* Card */}
          <div style={{ background: "#FFFFFF", border: "1px solid #EAF0F8", borderRadius: 20, boxShadow: "0px 4px 32px rgba(0,0,0,0.07)", padding: "36px 32px" }}>

            {submitError && (
              <div style={{ background: "rgba(255,87,87,0.07)", border: "1.5px solid rgba(255,87,87,0.25)", borderRadius: 12, padding: "12px 16px", fontSize: 13, color: "#FF5757", marginBottom: 20 }}>
                {submitError}
                <button onClick={() => setSubmitError("")} style={{ marginLeft: 8, fontWeight: 700, background: "none", border: "none", cursor: "pointer", color: "#FF5757" }}>Retry</button>
              </div>
            )}

            <div className="space-y-5">

              {/* Full Name */}
              <div>
                <FieldLabel>Full Name</FieldLabel>
                <div style={{ position: "relative" }}>
                  <FieldIcon icon={User} />
                  <input type="text" placeholder="Your full name" value={form.name} onChange={set("name")} style={INPUT_STYLE} />
                </div>
                <FieldError msg={errors.name} />
              </div>

              {/* Email */}
              <div>
                <FieldLabel>Email Address</FieldLabel>
                <div style={{ position: "relative" }}>
                  <FieldIcon icon={Mail} />
                  <input type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} style={INPUT_STYLE} />
                </div>
                <FieldError msg={errors.email} />
              </div>

              {/* Category */}
              <div>
                <FieldLabel>Category</FieldLabel>
                <div style={{ position: "relative" }}>
                  <FieldIcon icon={Tag} />
                  <select value={form.category} onChange={set("category")} style={{ ...INPUT_STYLE, appearance: "none", cursor: "pointer" }}>
                    <option value="">Select a category</option>
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <FieldError msg={errors.category} />
              </div>

              {/* Message */}
              <div>
                <FieldLabel>Message</FieldLabel>
                <textarea
                  placeholder="Describe your issue in detail…"
                  value={form.message}
                  onChange={set("message")}
                  rows={5}
                  style={{ ...INPUT_STYLE, height: "auto", paddingLeft: 16, paddingTop: 12, paddingBottom: 12, resize: "vertical", lineHeight: 1.7 }}
                />
                <FieldError msg={errors.message} />
              </div>

              {/* Attachment */}
              <div>
                <FieldLabel>
                  Attachment <span style={{ color: "#A0AEBF", fontWeight: 400 }}>(optional)</span>
                </FieldLabel>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
                  style={{
                    border: dragging ? "2px dashed #1A6CFF" : "2px dashed #C5D6FF",
                    borderRadius: 12,
                    background: dragging ? "rgba(26,108,255,0.04)" : "rgba(26,108,255,0.015)",
                    padding: "18px 16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    cursor: "pointer",
                    transition: "all 0.18s ease"
                  }}
                >
                  <Upload style={{ width: 18, height: 18, color: "#A0AEBF" }} />
                  <p style={{ fontSize: 12, color: "#A0AEBF", margin: 0 }}>
                    {attachment ? attachment.name : "Drop a file or click to browse"}
                  </p>
                </div>
                <p style={{ fontSize: 11, color: "#A0AEBF", marginTop: 5 }}>PNG, JPG, PDF · Max 5MB</p>
                <input ref={fileInputRef} type="file" accept=".png,.jpg,.jpeg,.pdf" style={{ display: "none" }} onChange={(e) => handleFile(e.target.files[0])} />
              </div>

              {/* Submit */}
              <Button
                onClick={handleSubmit}
                disabled={loading}
                style={{ background: "#1A6CFF", borderRadius: 12, height: 48, fontSize: 15, fontWeight: 700, width: "100%", letterSpacing: "0.01em" }}
                className="text-white hover:opacity-90 transition-opacity mt-1"
              >
                {loading ? "Sending…" : "Send to Support"}
              </Button>

            </div>
          </div>

          {/* Footer note */}
          <p style={{ textAlign: "center", fontSize: 12, color: "#94A3B8", marginTop: 20 }}>
            You can also reach us directly at{" "}
            <a href="mailto:support@frameiqstudio.com" style={{ color: "#1A6CFF", fontWeight: 600 }}>
              support@frameiqstudio.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}