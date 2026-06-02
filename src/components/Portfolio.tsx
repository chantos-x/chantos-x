"use client";

import { useState } from "react";
import { ArrowUpRight, Film, Sparkles, Code, Grid } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: "studio" | "creative" | "development";
  categoryLabel: string;
  description: string;
  image: string;
  tags: string[];
  metric: string;
}

const PROJECTS: Project[] = [
  {
    id: "studio-doc",
    title: "The Silent Symphony",
    category: "studio",
    categoryLabel: "Studio Production",
    description: "Cinema-grade promotional campaign and behind-the-scenes documentary coverage capturing raw emotional storytelling.",
    image: "/showcase/studio_cinematic.png",
    tags: ["RED Cine Cam", "HDR Color grading", "Direction", "Soundscapes"],
    metric: "1.5M+ Campaign Impressions"
  },
  {
    id: "creative-aura",
    title: "Aura Minimalist Identity",
    category: "creative",
    categoryLabel: "Creative Design",
    description: "Complete visual ecosystem rebranding, integrating sleek vector logos, high-fashion promo print layouts, and digital guidelines.",
    image: "/showcase/creative_branding.png",
    tags: ["Brand Book", "Vector Logos", "Poster Layouts", "Motion Banners"],
    metric: "+240% Brand Engagement"
  },
  {
    id: "dev-chronos",
    title: "Chronos SaaS Platform",
    category: "development",
    categoryLabel: "Development",
    description: "High-capacity responsive web application panel and cloud database. Features real-time charts and highly-optimized microservices.",
    image: "/showcase/dev_dashboard.png",
    tags: ["Next.js App", "TypeScript", "Firestore DB", "Glass UI"],
    metric: "99.99% Node Uptime"
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState<"all" | "studio" | "creative" | "development">("all");

  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="portfolio" style={{ padding: "6rem 0", position: "relative" }}>
      {/* Visual horizontal separator */}
      <div style={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "80%",
        height: "1px",
        background: "linear-gradient(to right, transparent, var(--border-color), transparent)"
      }} />

      <div className="container">
        {/* Section Header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "4rem",
          flexWrap: "wrap",
          gap: "2rem"
        }}>
          <div>
            <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem", letterSpacing: "-0.03em" }}>
              Showcase Gallery
            </h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: "480px", fontSize: "1rem", lineHeight: "1.6" }}>
              A selection of our best work across our three pillars. Standard-setting visual aesthetics combined with bulletproof code.
            </p>
          </div>

          {/* Filters List */}
          <div style={{
            display: "flex",
            background: "var(--bg-secondary)",
            border: "1px solid var(--border-color)",
            padding: "0.4rem",
            borderRadius: "999px",
            gap: "0.2rem"
          }}>
            <button
              onClick={() => setFilter("all")}
              style={{
                background: filter === "all" ? "var(--text-primary)" : "transparent",
                color: filter === "all" ? "var(--bg-primary)" : "var(--text-secondary)",
                border: "none",
                padding: "0.5rem 1.2rem",
                borderRadius: "999px",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "0.85rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                transition: "var(--transition-fast)"
              }}
            >
              <Grid size={14} /> All
            </button>
            <button
              onClick={() => setFilter("studio")}
              style={{
                background: filter === "studio" ? "var(--text-primary)" : "transparent",
                color: filter === "studio" ? "var(--bg-primary)" : "var(--text-secondary)",
                border: "none",
                padding: "0.5rem 1.2rem",
                borderRadius: "999px",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "0.85rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                transition: "var(--transition-fast)"
              }}
            >
              <Film size={14} /> Studio
            </button>
            <button
              onClick={() => setFilter("creative")}
              style={{
                background: filter === "creative" ? "var(--text-primary)" : "transparent",
                color: filter === "creative" ? "var(--bg-primary)" : "var(--text-secondary)",
                border: "none",
                padding: "0.5rem 1.2rem",
                borderRadius: "999px",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "0.85rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                transition: "var(--transition-fast)"
              }}
            >
              <Sparkles size={14} /> Creative
            </button>
            <button
              onClick={() => setFilter("development")}
              style={{
                background: filter === "development" ? "var(--text-primary)" : "transparent",
                color: filter === "development" ? "var(--bg-primary)" : "var(--text-secondary)",
                border: "none",
                padding: "0.5rem 1.2rem",
                borderRadius: "999px",
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "0.85rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                transition: "var(--transition-fast)"
              }}
            >
              <Code size={14} /> Dev
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="portfolio-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "2.5rem"
        }}>
          {filtered.map((p) => (
            <div
              key={p.id}
              className="glass-panel portfolio-card"
              style={{
                position: "relative",
                overflow: "hidden",
                height: "460px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end"
              }}
            >
              {/* Background Image wrapper */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 0,
                overflow: "hidden"
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.image}
                  alt={p.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
                  }}
                  className="portfolio-image"
                />
                {/* Visual Dark gradient overlay */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.92) 20%, rgba(0,0,0,0.3) 60%, transparent 100%)",
                  zIndex: 1
                }} />
              </div>

              {/* Card Contents Panel */}
              <div style={{
                position: "relative",
                zIndex: 10,
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.2rem",
                color: "#FFFFFF" // Force white text for high legibility over dark image gradients
              }}>
                <div>
                  {/* Category Pill */}
                  <div style={{
                    display: "inline-block",
                    background: "rgba(255, 255, 255, 0.15)",
                    backdropFilter: "blur(6px)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    color: "#FFFFFF",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "999px",
                    fontSize: "0.72rem",
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "0.8rem"
                  }}>
                    {p.categoryLabel}
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.5rem"
                  }}>
                    {p.title}
                    <ArrowUpRight size={18} style={{ opacity: 0.6 }} />
                  </h3>
                </div>

                <p style={{
                  fontSize: "0.88rem",
                  color: "rgba(255, 255, 255, 0.75)",
                  lineHeight: "1.5",
                  margin: 0
                }}>
                  {p.description}
                </p>

                {/* Sub-tags list */}
                <div style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.4rem"
                }}>
                  {p.tags.map((t, idx) => (
                    <span key={idx} style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      color: "rgba(255, 255, 255, 0.8)",
                      padding: "0.2rem 0.5rem",
                      borderRadius: "4px",
                      fontSize: "0.7rem",
                      fontWeight: 500
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Compound success metric */}
                <div style={{
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                  paddingTop: "0.8rem",
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.9)",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem"
                }}>
                  <span style={{ color: "rgba(255,255,255,0.5)" }}>Compounded Result:</span>
                  <span>{p.metric}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .portfolio-card:hover .portfolio-image {
          transform: scale(1.06);
        }
        .portfolio-card:hover {
          transform: scale(1.01);
          border-color: var(--accent);
          box-shadow: 0 12px 35px rgba(0,0,0,0.15);
        }
        @media (max-width: 768px) {
          .portfolio-grid {
            grid-template-columns: 1fr !important;
          }
          .portfolio-card {
            height: 420px !important;
          }
        }
      `}</style>
    </section>
  );
}
