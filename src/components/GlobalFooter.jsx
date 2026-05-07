import { Link } from "react-router-dom";

const LOGO = "https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/726b49192_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle33.png";

const LINKS = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Support", to: "/support" },
  { label: "Contact", to: "/contact" },
];

export default function GlobalFooter() {
  return (
    <footer style={{
      background: "rgba(247,249,252,0.92)",
      backdropFilter: "blur(12px)",
      borderTop: "1px solid rgba(0,0,0,0.07)",
      padding: "36px 48px",
    }}>
      <div style={{
        maxWidth: 1200,
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 16,
      }}>
        {/* Left: logo + copyright */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img
            src={LOGO}
            alt="FrameIQ Studio"
            style={{ height: 22, width: "auto", objectFit: "contain" }}
          />
          <span style={{ fontSize: 13, color: "#9CA3AF", fontFamily: "'Inter', sans-serif" }}>
            © 2026
          </span>
        </div>

        {/* Right: links */}
        <nav style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {LINKS.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              style={{
                fontSize: 13,
                color: "#6B7280",
                textDecoration: "none",
                fontWeight: 500,
                fontFamily: "'Inter', sans-serif",
                transition: "color 0.15s, opacity 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "#0F1A2E"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#6B7280"; }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}