import { useEffect, useState } from "react";
import Navbar from "../components/Navbar.tsx";


const CODE_LINES = [
  { tokens: [{ t: "kw", v: "import" }, { t: "op", v: " { " }, { t: "cls", v: "Router" }, { t: "op", v: " } " }, { t: "kw", v: "from" }, { t: "str", v: " '@devforge/core'" }] },
  { tokens: [{ t: "kw", v: "import" }, { t: "op", v: " { " }, { t: "fn", v: "authenticate" }, { t: "op", v: ", " }, { t: "fn", v: "rateLimit" }, { t: "op", v: " } " }, { t: "kw", v: "from" }, { t: "str", v: " './middleware'" }] },
  { tokens: [] },
  { tokens: [{ t: "cmt", v: "// 🔥 Initialize API router with middleware" }] },
  { tokens: [{ t: "kw", v: "const" }, { t: "var", v: " router " }, { t: "op", v: "= " }, { t: "kw", v: "new" }, { t: "cls", v: " Router" }, { t: "op", v: "({" }] },
  { tokens: [{ t: "plain", v: "  " }, { t: "prop", v: "prefix" }, { t: "op", v: ": " }, { t: "str", v: "'/api/v2'" }, { t: "op", v: "," }] },
  { tokens: [{ t: "plain", v: "  " }, { t: "prop", v: "middleware" }, { t: "op", v: ": [" }, { t: "fn", v: "authenticate" }, { t: "op", v: ", " }, { t: "fn", v: "rateLimit" }, { t: "op", v: "]," }] },
  { tokens: [{ t: "op", v: "})" }] },
  { tokens: [] },
  { tokens: [{ t: "cmt", v: "// Fetch user profile endpoint" }] },
  { tokens: [{ t: "var", v: "router" }, { t: "op", v: "." }, { t: "fn", v: "get" }, { t: "op", v: "(" }, { t: "str", v: "'/users/:id'" }, { t: "op", v: ", " }, { t: "kw", v: "async" }, { t: "op", v: " (ctx) => {" }] },
  { tokens: [{ t: "plain", v: "  " }, { t: "kw", v: "const" }, { t: "var", v: " user " }, { t: "op", v: "= " }, { t: "kw", v: "await" }, { t: "cls", v: " User" }, { t: "op", v: "." }, { t: "fn", v: "findById" }, { t: "op", v: "(ctx." }, { t: "prop", v: "params" }, { t: "op", v: "." }, { t: "prop", v: "id" }, { t: "op", v: ")" }] },
  { tokens: [{ t: "plain", v: "  " }, { t: "kw", v: "if" }, { t: "op", v: " (!" }, { t: "var", v: "user" }, { t: "op", v: ") " }, { t: "kw", v: "throw" }, { t: "kw", v: " new" }, { t: "cls", v: " NotFoundError" }, { t: "op", v: "()" }] },
  { tokens: [{ t: "plain", v: "  " }, { t: "kw", v: "return" }, { t: "var", v: " ctx" }, { t: "op", v: "." }, { t: "fn", v: "json" }, { t: "op", v: "(user." }, { t: "fn", v: "serialize" }, { t: "op", v: "())" }] },
  { tokens: [{ t: "op", v: "})" }] },
  { tokens: [] },
  { tokens: [{ t: "kw", v: "export" }, { t: "kw", v: " default" }, { t: "var", v: " router" }] },
  { tokens: [] },
  { tokens: [{ t: "cmt", v: "// ✓ 0 errors  ⚡ 12ms  Coverage: 98.4%" }] },
];

const COLOR: Record<string, string> = {
  kw:    "#c084fc",
  fn:    "#60a5fa",
  str:   "#fbbf24",
  cmt:   "#4b5563",
  num:   "#fb923c",
  op:    "#64748b",
  cls:   "#4ade80",
  var:   "#e2e8f0",
  prop:  "#f87171",
  plain: "#e2e8f0",
};

const TABS = ["api.ts", "config.json", "deploy.yml"];

const STATS = [
  { value: "48K+", label: "Developers" },
  { value: "1.2M", label: "Repos Built" },
  { value: "99%",  label: "Uptime SLA"  },
];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [mounted, setMounted] = useState(false);



  useEffect(() => {
    setMounted(true);
    const blink = setInterval(() => setCursorVisible(v => !v), 600);
    return () => clearInterval(blink);
  }, []);
  
  
  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;700;800&family=Syne:wght@400;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0a0a0f;
          --surface: #111118;
          --border: #1e1e2e;
          --accent: #00ff88;
          --accent2: #7c3aed;
          --text: #e2e8f0;
          --muted: #64748b;
        }

        body { background: var(--bg); color: var(--text); font-family: 'Syne', sans-serif; }

        .hero-grid-bg {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(0,255,136,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,136,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          animation: gridDrift 20s linear infinite;
        }
        @keyframes gridDrift {
          0%   { transform: translate(0, 0); }
          100% { transform: translate(48px, 48px); }
        }

        .fade-left  { animation: fadeLeft  0.8s ease both; }
        .fade-right { animation: fadeRight 0.8s ease 0.2s both; }
        @keyframes fadeLeft  { from { opacity:0; transform:translateX(-40px); } to { opacity:1; transform:none; } }
        @keyframes fadeRight { from { opacity:0; transform:translateX( 40px); } to { opacity:1; transform:none; } }

        .badge-pulse {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent);
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%,100% { opacity:1; transform:scale(1);   }
          50%      { opacity:.5; transform:scale(.8); }
        }

        .float-badge { animation: floatBadge 4s ease-in-out infinite; }
        @keyframes floatBadge {
          0%,100% { transform: translateY(0);   }
          50%      { transform: translateY(-6px); }
        }

        .btn-primary-shine::after {
          content:''; position:absolute; inset:0;
          background:rgba(255,255,255,.15);
          transform:translateX(-100%);
          transition:transform .3s ease;
          border-radius:8px;
        }
        .btn-primary-shine:hover::after { transform:translateX(0); }

        .code-line:hover { background: rgba(255,255,255,0.025); border-radius: 4px; }
        .tab-btn { transition: all .2s; }
        .tab-btn:hover { background: rgba(255,255,255,.05) !important; color: var(--text) !important; }

        @media (max-width: 900px) { .editor-col { display: none !important; } }
      `}</style>

      {/* NAV */}
     <Navbar />

      {/* HERO */}
      <section style={{
        minHeight: "100vh", position: "relative",
        display: "flex", alignItems: "center", overflow: "hidden",
        background: "var(--bg)",
      }}>
        {/* grid bg */}
        <div className="hero-grid-bg" />

        {/* orbs */}
        <div style={{
          position: "absolute", top: -100, right: -100,
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)",
          filter: "blur(80px)", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: -50, left: -50,
          width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,255,136,0.15) 0%, transparent 70%)",
          filter: "blur(80px)", pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", top: "40%", left: "30%",
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,158,11,0.2) 0%, transparent 70%)",
          filter: "blur(80px)", pointerEvents: "none",
        }} />

        {/* Content grid */}
        <div style={{
          maxWidth: 1300, margin: "0 auto", padding: "100px 40px 80px",
          width: "100%", position: "relative", zIndex: 1,
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: 80, alignItems: "center",
        }}>

          {/* ─── LEFT ─── */}
          <div className={mounted ? "fade-left" : ""}>
            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.25)",
              borderRadius: 100, padding: "6px 16px", marginBottom: 28,
              fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
              color: "var(--accent)", letterSpacing: "0.05em",
            }}>
              <div className="badge-pulse" />
              v2.4.0 stable — now with AI autocomplete
            </div>

            {/* Headline */}
            <h1 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "clamp(48px, 5vw, 76px)", lineHeight: 1.0,
              letterSpacing: "-0.03em", marginBottom: 24,
            }}>
              <span style={{ display: "block", color: "var(--text)" }}>Build faster.</span>
              <span style={{
                display: "block",
                background: "linear-gradient(135deg, #00ff88, #7c3aed)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>Ship cleaner.</span>
              <span style={{ display: "block", color: "var(--text)" }}>Code better.</span>
            </h1>

            {/* Desc */}
            <p style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 15,
              color: "var(--muted)", lineHeight: 1.7, marginBottom: 40, maxWidth: 460,
            }}>
              The developer toolkit for teams who care about{" "}
              <span style={{ color: "#60a5fa" }}>craft</span>. Write expressive code,
              collaborate in real-time, and deploy with confidence.
            </p>

            {/* CTAs */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button className="btn-primary-shine" style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                background: "var(--accent)", color: "var(--bg)",
                fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15,
                padding: "14px 28px", borderRadius: 8, border: "none", cursor: "pointer",
                position: "relative", overflow: "hidden", letterSpacing: "-0.01em",
              }}
                onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "none")}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                Start Building
              </button>

              <button style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                background: "transparent", color: "var(--text)",
                fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15,
                padding: "14px 28px", borderRadius: 8,
                border: "1px solid var(--border)", cursor: "pointer", transition: "all .2s",
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M6 5.5l4 2.5-4 2.5V5.5z" fill="currentColor" />
                </svg>
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div style={{
              display: "flex", gap: 36, marginTop: 52,
              paddingTop: 40, borderTop: "1px solid var(--border)",
            }}>
              {STATS.map(s => (
                <div key={s.label}>
                  <div style={{
                    fontFamily: "'Syne', sans-serif", fontWeight: 800,
                    fontSize: 28, color: "var(--text)", letterSpacing: "-0.03em",
                  }}>
                    {s.value.replace(/[K+M%]/g, "")}
                    <span style={{ color: "var(--accent)" }}>
                      {s.value.match(/[K+M%]+/)?.[0] ?? ""}
                    </span>
                  </div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
                    color: "var(--muted)", textTransform: "uppercase",
                    letterSpacing: "0.08em", marginTop: 2,
                  }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ─── RIGHT: Editor ─── */}
          <div className={`editor-col ${mounted ? "fade-right" : ""}`} style={{ position: "relative", paddingBottom: 20 }}>
            <div style={{
              background: "var(--surface)", border: "1px solid var(--border)",
              borderRadius: 16, overflow: "hidden",
              boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05) inset",
              position: "relative",
            }}>
              {/* top shine */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 1,
                background: "linear-gradient(90deg, transparent, #7c3aed, #00ff88, transparent)",
                opacity: 0.6,
              }} />

              {/* Title bar */}
              <div style={{
                background: "rgba(255,255,255,0.03)", borderBottom: "1px solid var(--border)",
                padding: "14px 20px", display: "flex", alignItems: "center", gap: 12,
              }}>
                <div style={{ display: "flex", gap: 7 }}>
                  {["#ff5f57","#ffbd2e","#28c840"].map(c => (
                    <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />
                  ))}
                </div>
                <div style={{ display: "flex", gap: 4, marginLeft: 12 }}>
                  {TABS.map((tab, i) => (
                    <button
                      key={tab}
                      className="tab-btn"
                      onClick={() => setActiveTab(i)}
                      style={{
                        fontFamily: "'JetBrains Mono', monospace", fontSize: 12,
                        padding: "5px 14px", borderRadius: 6, cursor: "pointer", border: "none",
                        background: activeTab === i ? "rgba(0,255,136,0.1)" : "transparent",
                        color: activeTab === i ? "var(--accent)" : "var(--muted)",
                        outline: activeTab === i ? "1px solid rgba(0,255,136,0.2)" : "none",
                      }}
                    >{tab}</button>
                  ))}
                </div>
              </div>

              {/* Code body */}
              <div style={{ display: "flex" }}>
                {/* line numbers */}
                <div style={{
                  padding: "24px 0", background: "rgba(0,0,0,0.2)",
                  minWidth: 48, textAlign: "right",
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 13,
                  color: "#374151", lineHeight: 1.9,
                  borderRight: "1px solid var(--border)", userSelect: "none",
                }}>
                  {CODE_LINES.map((_, i) => (
                    <div key={i} style={{ paddingRight: 16 }}>{i + 1}</div>
                  ))}
                </div>

                {/* code */}
                <div style={{
                  padding: "24px", fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 13, lineHeight: 1.9, flex: 1, overflowX: "auto",
                }}>
                  {CODE_LINES.map((line, li) => (
                    <div key={li} className="code-line" style={{ whiteSpace: "pre", display: "block" }}>
                      {line.tokens.map((tok, ti) => (
                        <span key={ti} style={{
                          color: COLOR[tok.t] ?? "#e2e8f0",
                          fontStyle: tok.t === "cmt" ? "italic" : "normal",
                        }}>{tok.v}</span>
                      ))}
                      {li === CODE_LINES.length - 1 && (
                        <span style={{
                          display: "inline-block", width: 2, height: 14,
                          background: "var(--accent)", verticalAlign: "middle",
                          marginLeft: 1, opacity: cursorVisible ? 1 : 0,
                          transition: "opacity 0.1s",
                        }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Status bar */}
              <div style={{
                background: "#7c3aed", padding: "5px 20px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
                fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
                color: "rgba(255,255,255,0.8)",
              }}>
                <div style={{ display: "flex", gap: 20 }}>
                  <span>⎇ main</span>
                  <span>✓ TypeScript</span>
                  <span>Ln 20, Col 1</span>
                </div>
                <div style={{ display: "flex", gap: 20 }}>
                  <span>UTF-8</span>
                  <span>Spaces: 2</span>
                </div>
              </div>
            </div>

            {/* Floating deploy badge */}
            <div className="float-badge" style={{
              position: "absolute", bottom: -16, right: 32,
              background: "var(--surface)", border: "1px solid var(--border)",
              borderRadius: 12, padding: "12px 20px",
              display: "flex", alignItems: "center", gap: 12,
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}>
              <div style={{
                width: 32, height: 32,
                background: "rgba(0,255,136,0.1)", border: "1px solid rgba(0,255,136,0.2)",
                borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16,
              }}>🚀</div>
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700, color: "var(--text)" }}>
                  Deploy complete
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--accent)" }}>
                  prod.api.devforge.io — 2s ago
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}