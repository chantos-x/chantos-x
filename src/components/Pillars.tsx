"use client";

import { useState } from "react";
import { Film, Sparkles, Code, Check, ArrowRight } from "lucide-react";

interface Pillar {
  id: "studio" | "creative" | "development";
  title: string;
  subtitle: string;
  description: string;
  svgPath: string;           // path in /public
  FallbackIcon: any;         // lucide icon used if svg fails to load
  items: string[];
  callToAction: string;
}

const PILLARS: Pillar[] = [
  {
    id: "studio",
    title: "Studio",
    subtitle: "Shoot • Live • Coverage",
    description: "Capturing, directing, and broadcasting stunning visual narratives with state-of-the-art camera systems, flawless audio rigs, and high-fidelity live streaming setups.",
    svgPath: "/chantos_studio.svg",
    FallbackIcon: Film,
    items: [
      "Cinema-Grade Cinematography",
      "Corporate Film & Brand Stories",
      "Flawless Event Live Streaming",
      "Drone Coverage & Aerial Shoots"
    ],
    callToAction: "Book Studio Production"
  },
  {
    id: "creative",
    title: "Creative",
    subtitle: "Posters • Logos • Promos",
    description: "Designing memorable brand ecosystems, striking modern event posters, high-fashion promotional campaigns, and responsive motion graphics that anchor industry authority.",
    svgPath: "/chantos_creative.svg",
    FallbackIcon: Sparkles,
    items: [
      "Logo & Unified Brand Identity",
      "High-Impact Poster & Graphic Design",
      "Promo Video & Post-Production",
      "Sleek Advertising Campaigns"
    ],
    callToAction: "Request Creative Design"
  },
  {
    id: "development",
    title: "Development",
    subtitle: "Web • Desktop • Custom",
    description: "Architecting high-performance, accessible, and premium web apps and desktop software. We engineer lightweight frontends and scale-ready distributed backends.",
    svgPath: "/chantos_dev.svg",
    FallbackIcon: Code,
    items: [
      "Responsive React/Next.js SaaS",
      "High-Performance Desktop Clients",
      "Secure Cloud Backend Architecture",
      "Custom REST/GraphQL APIs"
    ],
    callToAction: "Launch Software Project"
  }
];

// SVG icon box that falls back to a Lucide icon if the SVG file can't be loaded
function PillarIcon({ svgPath, FallbackIcon }: { svgPath: string; FallbackIcon: any }) {
  const [error, setError] = useState(false);

  return (
    <div
      style={{
        background: "var(--bg-primary)",
        border: "1px solid var(--border-color)",
        color: "var(--text-primary)",
        width: "56px",
        height: "56px",
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "2rem",
        transition: "var(--transition-smooth)",
        overflow: "hidden",
        flexShrink: 0,
      }}
      className="icon-container"
    >
      {error ? (
        <FallbackIcon size={24} style={{ strokeWidth: 1.5 }} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={svgPath}
          alt=""
          onError={() => setError(true)}
          style={{
            width: "28px",
            height: "28px",
            objectFit: "contain",
            // Invert svg in light mode so icons remain visible on white
            filter: "var(--svg-icon-filter, none)",
          }}
        />
      )}
    </div>
  );
}

export default function Pillars() {
  const handlePillarClick = (category: string) => {
    const formElement = document.getElementById("contact");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
    setTimeout(() => {
      const event = new CustomEvent("select-category", { detail: { category } });
      window.dispatchEvent(event);
    }, 300);
  };

  return (
    <section id="services" style={{ padding: "6rem 0", position: "relative" }}>
      {/* Decorative layout line */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "1px",
        height: "100px",
        background: "linear-gradient(to bottom, var(--border-color), transparent)"
      }} />

      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem", letterSpacing: "-0.03em" }}>
            The Three Divisions
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "580px", margin: "0 auto", fontSize: "1rem", lineHeight: "1.6" }}>
            We work as an integrated collective. Whether you need a cinematic campaign, a complete identity refresh, or standard-setting engineering, Chantos X has you covered.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="pillars-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "2rem"
        }}>
          {PILLARS.map((p) => (
            <div
              key={p.id}
              className="glass-panel pillar-card"
              onClick={() => handlePillarClick(p.id)}
              style={{
                padding: "3rem 2.2rem",
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden"
              }}
            >
              {/* Glowing hover dot in corner */}
              <div className="pillar-glow" style={{
                position: "absolute",
                top: "0",
                right: "0",
                width: "120px",
                height: "120px",
                background: "radial-gradient(circle, var(--glow-color) 0%, transparent 70%)",
                opacity: 0,
                transition: "var(--transition-smooth)"
              }} />

              {/* Division Icon — uses your custom SVG, falls back to Lucide */}
              <PillarIcon svgPath={p.svgPath} FallbackIcon={p.FallbackIcon} />

              {/* Titles */}
              <h3 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "0.2rem" }}>
                {p.title}
              </h3>
              <div style={{
                fontSize: "0.75rem",
                fontFamily: "var(--font-display)",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "var(--text-secondary)",
                fontWeight: 600,
                marginBottom: "1.5rem"
              }}>
                {p.subtitle}
              </div>

              {/* Description */}
              <p style={{
                color: "var(--text-secondary)",
                fontSize: "0.92rem",
                lineHeight: "1.6",
                marginBottom: "2rem",
                flexGrow: 1
              }}>
                {p.description}
              </p>

              {/* Bullets List */}
              <ul style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.8rem",
                marginBottom: "2.5rem",
                borderTop: "1px solid var(--border-color)",
                paddingTop: "1.5rem"
              }}>
                {p.items.map((item, idx) => (
                  <li key={idx} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.6rem",
                    fontSize: "0.85rem",
                    color: "var(--text-primary)",
                    fontWeight: 500
                  }}>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      background: "rgba(var(--accent-rgb), 0.05)",
                      border: "1px solid var(--border-color)",
                      flexShrink: 0,
                    }}>
                      <Check size={10} style={{ color: "var(--text-secondary)" }} />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Action */}
              <div style={{
                marginTop: "auto",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-display)",
                fontSize: "0.9rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                transition: "var(--transition-fast)"
              }} className="pillar-cta">
                <span>{p.callToAction}</span>
                <div className="arrow" style={{ transform: "translateX(0)", transition: "var(--transition-fast)" }}>
                  <ArrowRight size={14} style={{ opacity: 0.5 }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        :root {
          /* dark theme: crush to black then invert → pure white */
          --svg-icon-filter: brightness(0) invert(1);
        }
        [data-theme="light"] {
          /* light theme: keep original dark grey */
          --svg-icon-filter: none;
        }
        .pillar-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.12), 0 0 0 1px var(--accent);
        }
        .pillar-card:hover .pillar-glow {
          opacity: 1 !important;
        }
        .pillar-card:hover .icon-container {
          background: var(--text-primary) !important;
          color: var(--bg-primary) !important;
          transform: scale(1.05);
          box-shadow: 0 0 15px var(--glow-color);
        }
        .pillar-card:hover .icon-container img {
          filter: invert(1) !important;
        }
        .pillar-card:hover .pillar-cta {
          color: var(--text-secondary);
        }
        .pillar-card:hover .pillar-cta .arrow {
          transform: translateX(6px);
        }
        @media (max-width: 968px) {
          .pillars-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .pillar-card {
            padding: 2.5rem 1.8rem !important;
          }
        }
      `}</style>
    </section>
  );
}
