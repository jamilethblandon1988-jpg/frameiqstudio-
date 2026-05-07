import GlobalFooter from "../components/GlobalFooter";

export default function Privacy() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F7F9FC", fontFamily: "'Inter', sans-serif" }}>
      <div style={{ flex: 1, maxWidth: 720, margin: "0 auto", padding: "80px 24px 60px", width: "100%" }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: "#0F1A2E", marginBottom: 12 }}>Privacy Policy</h1>
        <p style={{ fontSize: 15, color: "#7A8BA6", lineHeight: 1.7 }}>Content coming soon.</p>
      </div>
      <GlobalFooter />
    </div>
  );
}