"use client";

import { useState } from "react";
import { Calculator, ArrowRight, Zap, Target, Award, Sparkles } from "lucide-react";

export default function Multiplier() {
  const [vision, setVision] = useState(3);
  const [depth, setDepth] = useState(3);
  const [freedom, setFreedom] = useState(4);

  // Core compounding formula:
  // Baseline = 1.0
  // Vision provides up to 1.5x
  // Depth provides up to 2.0x
  // Freedom provides up to 2.5x
  // Max possible: 1.0 + 1.5 + 2.0 + 2.5 = 7.0x Multiplier!
  const calculateMultiplier = () => {
    const rate = 1.0 + (vision / 5) * 1.5 + (depth / 5) * 2.0 + (freedom / 5) * 2.5;
    return parseFloat(rate.toFixed(1));
  };

  const multiplierVal = calculateMultiplier();

  // Determine custom outcome text and tier level
  const getOutcomeDetails = (val: number) => {
    if (val < 3.0) {
      return {
        tier: "Standard Standard",
        rating: "Meets Basic Requirements",
        desc: "A solid, standard-issue industry delivery. Covers exact specifications but misses the exponential artistic spark.",
        color: "var(--text-tertiary)",
        polish: "+20%",
        scale: "1.5x",
        conversion: "+15%"
      };
    } else if (val < 5.0) {
      return {
        tier: "Premium Compounded",
        rating: "Exceeds Expectations",
        desc: "A highly collaborative, ultra-polished delivery. Incorporates advanced features, custom micro-interactions, and premium layouts.",
        color: "var(--text-secondary)",
        polish: "+140%",
        scale: "4.8x",
        conversion: "+95%"
      };
    } else if (val < 6.5) {
      return {
        tier: "Exponential Success",
        rating: "Disrupts the Industry",
        desc: "A standard-defining release. High architectural flexibility, advanced animations, deep storytelling integration, and striking brand vectors.",
        color: "var(--text-primary)",
        polish: "+320%",
        scale: "8.5x",
        conversion: "+240%"
      };
    } else {
      return {
        tier: "Legendary Autonomy",
        rating: "Artistic & Tech Masterpiece",
        desc: "The absolute pinnacle of Chantos X × You. Complete co-creation, total creative freedom, pixel-perfect engineering, and cinematic brilliance.",
        color: "var(--text-primary)",
        polish: "+500%",
        scale: "12x Peak",
        conversion: "+480%"
      };
    }
  };

  const outcome = getOutcomeDetails(multiplierVal);

  const handleInit = () => {
    const contactForm = document.getElementById("contact");
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: "smooth" });
    }
    
    // Dispatch selected telemetry data so ContactForm can pre-embed calculations
    setTimeout(() => {
      const event = new CustomEvent("set-telemetry", {
        detail: {
          vision,
          depth,
          freedom,
          multiplier: `${multiplierVal}x`
        }
      });
      window.dispatchEvent(event);
    }, 300);
  };

  return (
    <section id="multiplier" style={{ padding: "6rem 0", background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)", borderBottom: "1px solid var(--border-color)", position: "relative" }}>
      {/* Dynamic glow in background */}
      <div className="glow-ambient" style={{ width: "30vw", height: "30vw", top: "50%", left: "50%", transform: "translate(-50%, -50%)", opacity: 0.05 }} />

      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "0.75rem" }}>
            <Calculator size={14} /> Compounding Value Engine
          </div>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem", letterSpacing: "-0.03em" }}>
            The Chantos X Multiplier
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "580px", margin: "0 auto", fontSize: "1rem", lineHeight: "1.6" }}>
            Our mathematical guarantee. Slide the bars to configure your project parameters and see how the compounding effects translate into tangible results.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="calculator-layout" style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "4rem",
          alignItems: "stretch"
        }}>
          {/* Controls Panel */}
          <div className="glass-panel" style={{ padding: "3rem", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {/* Slider 1 */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                <span style={{ fontWeight: 600, fontSize: "1rem" }}>1. Client Vision Clarity</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem" }}>{vision}/5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={vision}
                onChange={(e) => setVision(parseInt(e.target.value))}
                className="custom-slider"
              />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem", fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                <span>Rough Idea</span>
                <span>Wireframes</span>
                <span>Exact Spec</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                <span style={{ fontWeight: 600, fontSize: "1rem" }}>2. Chantos X Involvement</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem" }}>{depth}/5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={depth}
                onChange={(e) => setDepth(parseInt(e.target.value))}
                className="custom-slider"
              />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem", fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                <span>Standard Delivery</span>
                <span>Co-Designers</span>
                <span>Full Studio Partners</span>
              </div>
            </div>

            {/* Slider 3 */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                <span style={{ fontWeight: 600, fontSize: "1rem" }}>3. Creative Autonomy</span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem" }}>{freedom}/5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={freedom}
                onChange={(e) => setFreedom(parseInt(e.target.value))}
                className="custom-slider"
              />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem", fontSize: "0.75rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                <span>Strict Guidelines</span>
                <span>Balanced Feedback</span>
                <span>Absolute Artistic Freedom</span>
              </div>
            </div>

            {/* Scientific explanation */}
            <div style={{
              display: "flex",
              gap: "0.8rem",
              background: "var(--bg-primary)",
              border: "1px solid var(--border-color)",
              padding: "1.2rem",
              borderRadius: "12px",
              fontSize: "0.82rem",
              lineHeight: "1.5",
              color: "var(--text-secondary)"
            }}>
              <Zap size={18} style={{ flexShrink: 0, color: "var(--text-primary)" }} />
              <span>
                <strong>Why the Sliders Matter:</strong> When you provide clear wireframes (Clarity), involve our engineers early (Involvement), and grant artistic license (Freedom), we don&apos;t just add value linearly. We multiply outcomes exponentially.
              </span>
            </div>
          </div>

          {/* Results Display Panel */}
          <div className="glass-panel" style={{
            padding: "3rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "var(--bg-primary)",
            borderColor: "var(--accent)"
          }}>
            {/* The Big Multiplier Output */}
            <div style={{ textAlign: "center", borderBottom: "1px solid var(--border-color)", paddingBottom: "2rem" }}>
              <div style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                Your Compounded Multiplier
              </div>
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: "5.5rem",
                fontWeight: 800,
                lineHeight: "1",
                letterSpacing: "-0.05em",
                display: "inline-flex",
                alignItems: "baseline",
                background: "linear-gradient(to bottom, #FFFFFF 60%, #8E8E93 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                {multiplierVal}
                <span style={{ fontSize: "2.5rem", fontWeight: 300, WebkitTextFillColor: "var(--text-primary)" }}>x</span>
              </div>

              <div style={{
                marginTop: "1rem",
                fontSize: "1.1rem",
                fontWeight: 700,
                fontFamily: "var(--font-display)",
                color: "var(--text-primary)"
              }}>
                {outcome.rating}
              </div>
            </div>

            {/* Performance metrics indicators */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", margin: "2rem 0" }}>
              {/* Metric 1 */}
              <div style={{ display: "flex", justifyItems: "center", justifyContent: "space-between", padding: "0.8rem 0", borderBottom: "1px dashed var(--border-color)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  <Sparkles size={14} /> Production Polish
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem" }}>{outcome.polish}</span>
              </div>
              {/* Metric 2 */}
              <div style={{ display: "flex", justifyItems: "center", justifyContent: "space-between", padding: "0.8rem 0", borderBottom: "1px dashed var(--border-color)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  <Target size={14} /> Market Scale Factor
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem" }}>{outcome.scale}</span>
              </div>
              {/* Metric 3 */}
              <div style={{ display: "flex", justifyItems: "center", justifyContent: "space-between", padding: "0.8rem 0" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  <Award size={14} /> Value-Add Ratio
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem" }}>{outcome.conversion}</span>
              </div>
            </div>

            <p style={{
              fontSize: "0.88rem",
              color: "var(--text-secondary)",
              lineHeight: "1.6",
              textAlign: "center",
              marginBottom: "2rem"
            }}>
              {outcome.desc}
            </p>

            <button onClick={handleInit} className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              Lock in Formula &amp; Build <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 968px) {
          .calculator-layout {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .calculator-layout .glass-panel {
            padding: 2.2rem 1.6rem !important;
          }
        }
      `}</style>
    </section>
  );
}
