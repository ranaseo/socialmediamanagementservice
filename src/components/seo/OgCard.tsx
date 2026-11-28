export function OgCard({ title, kicker }: { title: string; kicker: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#2A3FBF", padding: 72, position: "relative", fontFamily: "sans-serif" }}>
      <div style={{ position: "absolute", top: -80, right: -80, width: 320, height: 320, borderRadius: 999, background: "#B88E76" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <svg width="84" height="84" viewBox="0 0 100 100">
          <path d="M22 16h56a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14H46L28 92V78h-6A14 14 0 0 1 8 64V30a14 14 0 0 1 14-14z" fill="#F0EEE9" />
          <path d="M14 58q8-8 16 0t16 0 16 0 16 0 16 0" fill="none" stroke="#2A3FBF" strokeWidth="6" strokeLinecap="round" />
          <circle cx="64" cy="38" r="9" fill="#B88E76" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", color: "#F0EEE9" }}>
          <span style={{ fontSize: 34, fontWeight: 800 }}>Social Media Management</span>
          <span style={{ fontSize: 24, opacity: 0.85 }}>service.com.au</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ display: "flex", fontSize: 26, color: "#F0EEE9", background: "#14182B", padding: "8px 20px", borderRadius: 999, alignSelf: "flex-start" }}>{kicker}</span>
        <span style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 800, color: "#FFFFFF", marginTop: 24, maxWidth: 980 }}>{title}</span>
      </div>
    </div>
  );
}

