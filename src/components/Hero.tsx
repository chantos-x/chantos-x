"use client";

import { useState } from "react";
import { ChevronRight, ArrowRight, Sparkles, Code, Film, Heart } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface ClientType {
  id: string;
  name: string;
  emoji: string;
  description: string;
  metric1: string;
  metric1Val: string;
  metric2: string;
  metric2Val: string;
  outcomeText: string;
}

const CLIENT_TYPES: ClientType[] = [
  {
    id: "startup",
    name: "Emerging Startup",
    emoji: "🚀",
    description: "Looking to disrupt the market with a fresh digital identity and standard-setting web app.",
    metric1: "Development Speed",
    metric1Val: "10x Faster",
    metric2: "Conversion Rate",
    metric2Val: "+180% Lift",
    outcomeText: "Sleek SaaS product ready to raise Seed/Series A with stellar branding."
  },
  {
    id: "creator",
    name: "Creative Visionary",
    emoji: "🎨",
    description: "An artist, creator, or brand wanting premium cinematic promo video and breathtaking posters.",
    metric1: "Production Quality",
    metric1Val: "Cinema-Grade",
    metric2: "Audience Retention",
    metric2Val: "+320% High",
    outcomeText: "Breathtaking promotional campaign that anchors authority and captures views."
  },
  {
    id: "enterprise",
    name: "Established Enterprise",
    emoji: "🏢",
    description: "In need of high-performance custom desktop clients, scale architecture, and flawless event coverage.",
    metric1: "System Scalability",
    metric1Val: "99.99% Uptime",
    metric2: "Event Broadcast Reach",
    metric2Val: "1.2M+ Views",
    outcomeText: "Flawlessly covered product releases backed by high-capacity software systems."
  },
  {
    id: "local",
    name: "Passionate Founder",
    emoji: "🔥",
    description: "A local business upgrading their customer experience with custom web solutions and modern design.",
    metric1: "Brand Authority",
    metric1Val: "Market Leader",
    metric2: "Customer Engagement",
    metric2Val: "3x More",
    outcomeText: "Complete digital migration with stunning logos, posters, and beautiful UX."
  }
];

function LogoWrapper() {
  const [logoError, setLogoError] = useState(false);

  if (logoError) {
    return (
      <span style={{
        fontFamily: "var(--font-display)",
        fontSize: "1.6rem",
        fontWeight: 800,
        letterSpacing: "-0.04em",
        color: "var(--text-primary)"
      }}>
        CHANTOS <span style={{ fontWeight: 300 }}>X</span>
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/chantos_x.svg"
      alt="Chantos X"
      onError={() => setLogoError(true)}
      style={{
        height: "36px",
        width: "auto",
        display: "block",
        objectFit: "contain",
        // Dark mode: crush to black then invert → pure white. Light mode: keep dark grey.
        filter: "var(--svg-icon-filter, brightness(0) invert(1))",
      }}
    />
  );
}

export default function Hero() {
  const [selectedClient, setSelectedClient] = useState<ClientType>(CLIENT_TYPES[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleClientChange = (client: ClientType) => {
    if (client.id === selectedClient.id) return;
    setIsAnimating(true);
    setTimeout(() => {
      setSelectedClient(client);
      setIsAnimating(false);
    }, 250);
  };

  return (
    <header style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Dynamic Background Glows */}
      <div className="glow-ambient" style={{ width: "35vw", height: "35vw", top: "10vh", left: "10vw", opacity: 0.1 }} />
      <div className="glow-ambient" style={{ width: "30vw", height: "30vw", bottom: "10vh", right: "10vw", opacity: 0.08 }} />

      {/* Top Navbar */}
      <nav style={{
        borderBottom: "1px solid var(--border-color)",
        backdropFilter: "blur(12px)",
        background: "rgba(var(--accent-rgb), 0.01)",
        position: "sticky",
        top: 0,
        zIndex: 50,
        transition: "var(--transition-smooth)"
      }}>
        <div className="container" style={{
          height: "80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}>
          {/* Logo */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            {/* Try loading chantos_x.svg, fallback to styled text logo on error */}
            <LogoWrapper />
          </a>

          {/* Navigation Links */}
          <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
            <a href="#services" className="nav-link">Divisions</a>
            <a href="#multiplier" className="nav-link">X-Multiplier</a>
            <a href="#portfolio" className="nav-link">Showcase</a>
            <a href="#contact" className="nav-link">Initiate Project</a>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      {/* Hero Body */}
      <div className="container" style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "4rem",
        paddingBottom: "5rem"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "4rem",
          alignItems: "center"
        }}>
          {/* Headline Text */}
          <div className="animate-fade-in">
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "var(--border-color)",
              padding: "0.4rem 1rem",
              borderRadius: "999px",
              fontSize: "0.85rem",
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              color: "var(--text-secondary)",
              marginBottom: "1.5rem"
            }}>
              <Sparkles size={14} /> Multiplying Visions Daily
            </div>
            
            <h1 className="accent-gradient-text" style={{
              fontSize: "3.8rem",
              lineHeight: "1.1",
              marginBottom: "1.5rem",
              letterSpacing: "-0.04em"
            }}>
              Chantos X × You <br />
              = Result &gt; Expectation
            </h1>

            <p style={{
              color: "var(--text-secondary)",
              fontSize: "1.15rem",
              lineHeight: "1.6",
              maxWidth: "540px",
              marginBottom: "2.5rem"
            }}>
              We operate at the intersection of **Studio Artistry**, **Creative Branding**, and **Advanced Software Development**. We don&apos;t just deliver services; we compound your potential to achieve extraordinary outcomes.
            </p>

            <div style={{ display: "flex", gap: "1rem" }}>
              <a href="#contact" className="btn-primary">
                Co-Create With Us <ArrowRight size={16} />
              </a>
              <a href="#portfolio" className="btn-secondary">
                View Works
              </a>
            </div>
          </div>

          {/* Interactive Multiplication Visualizer */}
          <div className="glass-panel" style={{
            padding: "2.5rem",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            transform: "translateY(0px)"
          }}>
            {/* Grid Overlay inside card */}
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "radial-gradient(circle at 100% 0%, var(--glow-color) 0%, transparent 60%)",
              pointerEvents: "none"
            }} />

            <div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 600, marginBottom: "0.5rem" }}>Formula Simulator</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Select a client profile to visualize the Chantos X compounding effect.</p>
            </div>

            {/* Selectors */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              {CLIENT_TYPES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleClientChange(c)}
                  style={{
                    padding: "0.75rem 1rem",
                    background: selectedClient.id === c.id ? "var(--text-primary)" : "var(--bg-tertiary)",
                    color: selectedClient.id === c.id ? "var(--bg-primary)" : "var(--text-primary)",
                    border: "1px solid",
                    borderColor: selectedClient.id === c.id ? "var(--text-primary)" : "var(--border-color)",
                    borderRadius: "8px",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: "0.85rem",
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    transition: "var(--transition-fast)"
                  }}
                >
                  <span>{c.emoji}</span>
                  <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</span>
                </button>
              ))}
            </div>

            {/* Visual Formula Display */}
            <div style={{
              background: "var(--bg-primary)",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem"
            }}>
              {/* Formula */}
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-display)",
                fontSize: "1.2rem",
                fontWeight: 700,
                borderBottom: "1px solid var(--border-color)",
                paddingBottom: "1rem"
              }}>
                <span style={{ color: "var(--text-secondary)" }}>Chantos X</span>
                <span className="math-symbol" style={{ color: "var(--text-tertiary)" }}>✕</span>
                <span style={{ color: "var(--text-primary)" }}>{selectedClient.emoji} Client</span>
                <span className="math-symbol" style={{ color: "var(--text-tertiary)" }}>=</span>
                <span style={{ background: "linear-gradient(90deg, #A8A8B3, #FFFFFF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Result &gt; Expected</span>
              </div>

              {/* Dynamic content with transition fade */}
              <div style={{
                transition: "opacity 0.25s ease",
                opacity: isAnimating ? 0 : 1,
                display: "flex",
                flexDirection: "column",
                gap: "0.8rem"
              }}>
                <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", minHeight: "2.7rem" }}>
                  {selectedClient.description}
                </p>

                {/* Grid metrics */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div style={{ background: "var(--bg-tertiary)", padding: "0.8rem", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.2rem" }}>
                      {selectedClient.metric1}
                    </div>
                    <div style={{ fontSize: "1.1rem", fontWeight: 700, fontFamily: "var(--font-display)" }}>
                      {selectedClient.metric1Val}
                    </div>
                  </div>
                  <div style={{ background: "var(--bg-tertiary)", padding: "0.8rem", borderRadius: "8px", border: "1px solid var(--border-color)" }}>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.2rem" }}>
                      {selectedClient.metric2}
                    </div>
                    <div style={{ fontSize: "1.1rem", fontWeight: 700, fontFamily: "var(--font-display)", color: "var(--text-primary)" }}>
                      {selectedClient.metric2Val}
                    </div>
                  </div>
                </div>

                <div style={{
                  borderLeft: "2px solid var(--text-primary)",
                  paddingLeft: "0.8rem",
                  fontSize: "0.85rem",
                  color: "var(--text-primary)",
                  fontWeight: 500,
                  marginTop: "0.2rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem"
                }}>
                  <ChevronRight size={14} style={{ color: "var(--text-secondary)" }} />
                  <span>{selectedClient.outcomeText}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Styled JSX for custom component handling responsive layout */}
      <style jsx global>{`
        @media (max-width: 968px) {
          header {
            min-height: auto;
          }
          header nav .container {
            height: 70px;
          }
          header .container {
            padding-top: 2rem;
            padding-bottom: 3rem;
          }
          header .container > div {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          header h1 {
            font-size: 2.8rem !important;
          }
        }
      `}</style>
    </header>
  );
}
