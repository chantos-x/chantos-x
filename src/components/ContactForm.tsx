"use client";

import React, { useState, useEffect } from "react";
import { submitInquiry, InquiryData } from "../lib/firebase";
import { Mail, User, MessageSquare, Send, Sparkles, CheckCircle, RefreshCw } from "lucide-react";

interface TelemetryData {
  vision: number;
  depth: number;
  freedom: number;
  multiplier: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<"studio" | "creative" | "development" | "multi">("multi");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [saveMode, setSaveMode] = useState<"firestore" | "local">("firestore");
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);

  useEffect(() => {
    // 1. Listen for category selections from the Pillars section
    const handleSelectCategory = (e: Event) => {
      const customEvent = e as CustomEvent<{ category: "studio" | "creative" | "development" | "multi" }>;
      if (customEvent.detail && customEvent.detail.category) {
        setCategory(customEvent.detail.category);
      }
    };

    // 2. Listen for telemetry selections from the Multiplier calculator
    const handleSetTelemetry = (e: Event) => {
      const customEvent = e as CustomEvent<TelemetryData>;
      if (customEvent.detail && customEvent.detail.multiplier) {
        setTelemetry(customEvent.detail);
      }
    };

    window.addEventListener("select-category", handleSelectCategory);
    window.addEventListener("set-telemetry", handleSetTelemetry);

    return () => {
      window.removeEventListener("select-category", handleSelectCategory);
      window.removeEventListener("set-telemetry", handleSetTelemetry);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus("submitting");

    const payload: InquiryData = {
      name,
      email,
      category,
      message,
    };

    // Embed slider configurations if calculator was used
    if (telemetry) {
      payload.multiplierResult = `Multiplier: ${telemetry.multiplier} (Vision: ${telemetry.vision}/5, Depth: ${telemetry.depth}/5, Autonomy: ${telemetry.freedom}/5)`;
    }

    try {
      const result = await submitInquiry(payload);
      if (result.success) {
        setSaveMode(result.mode);
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setStatus("error");
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setCategory("multi");
    setTelemetry(null);
    setStatus("idle");
  };

  return (
    <section id="contact" style={{ padding: "6rem 0", position: "relative", overflow: "hidden" }}>
      {/* Background radial highlight */}
      <div className="glow-ambient" style={{ width: "40vw", height: "40vw", bottom: "-10vh", left: "-10vw", opacity: 0.08 }} />

      <div className="container" style={{ maxWidth: "800px" }}>
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "2.5rem", marginBottom: "1rem", letterSpacing: "-0.03em" }}>
            Initiate Collaboration
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: "1.6" }}>
            Ready to multiply your vision? Tell us about your project, and lock in your Chantos X multiplier. Let&apos;s co-create.
          </p>
        </div>

        {/* State: Success Screen */}
        {status === "success" ? (
          <div className="glass-panel animate-fade-in" style={{
            padding: "4rem 3rem",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
            borderColor: "var(--accent)",
            background: "var(--bg-secondary)"
          }}>
            <div style={{
              background: "rgba(var(--accent-rgb), 0.05)",
              color: "var(--text-primary)",
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid var(--border-color)",
              boxShadow: "0 0 20px var(--glow-color)"
            }}>
              <CheckCircle size={36} style={{ strokeWidth: 1.5 }} />
            </div>

            <div>
              <h3 style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                Formula Compounded!
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.98rem", maxWidth: "480px", margin: "0 auto", lineHeight: "1.6" }}>
                Chantos X × <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{name}</span> = Success &gt; Expectations.
                <br />
                We have received your telemetry data and project inquiry. Our team will reach out within 24 hours.
              </p>
            </div>

            {/* Inquiry Summary Block */}
            <div style={{
              background: "var(--bg-primary)",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              padding: "1.5rem",
              width: "100%",
              maxWidth: "500px",
              textAlign: "left",
              fontSize: "0.85rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.6rem"
            }}>
              <div>
                <span style={{ color: "var(--text-tertiary)" }}>Division: </span>
                <span style={{ fontWeight: 600, textTransform: "capitalize" }}>{category === "multi" ? "Integrated (Mixed)" : category}</span>
              </div>
              {telemetry && (
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <span style={{ color: "var(--text-tertiary)" }}>Locked Multiplier: </span>
                  <span style={{
                    background: "var(--border-color)",
                    color: "var(--text-primary)",
                    padding: "0.15rem 0.5rem",
                    borderRadius: "4px",
                    fontWeight: 700,
                    fontSize: "0.78rem"
                  }}>
                    {telemetry.multiplier}
                  </span>
                </div>
              )}
              <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "0.6rem", marginTop: "0.4rem" }}>
                <span style={{ color: "var(--text-tertiary)" }}>Message Preview:</span>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.82rem", fontStyle: "italic", marginTop: "0.2rem" }}>
                  &ldquo;{message.length > 120 ? `${message.substring(0, 120)}...` : message}&rdquo;
                </p>
              </div>
            </div>

            <div style={{ fontSize: "0.75rem", color: "var(--text-tertiary)" }}>
              {saveMode === "firestore"
                ? "Saved securely to live Firebase Firestore."
                : "Mock mode active: Saved locally to client storage."}
            </div>

            <button onClick={resetForm} className="btn-secondary" style={{ fontSize: "0.85rem", marginTop: "1rem" }}>
              <RefreshCw size={12} /> Submit another inquiry
            </button>
          </div>
        ) : (
          /* State: Inquiry Form */
          <form onSubmit={handleSubmit} className="glass-panel" style={{
            padding: "3.5rem 3rem",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            background: "var(--bg-secondary)"
          }}>
            {/* Telemetry Badge indicator if calculator was run */}
            {telemetry && (
              <div className="animate-fade-in" style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                background: "rgba(var(--accent-rgb), 0.03)",
                border: "1px solid var(--border-color)",
                padding: "0.8rem 1.2rem",
                borderRadius: "10px"
              }}>
                <Sparkles size={16} style={{ color: "var(--text-primary)" }} />
                <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                  Dynamic Multiplier Active: <strong style={{ color: "var(--text-primary)" }}>{telemetry.multiplier}</strong> calculated from Vision ({telemetry.vision}/5), Depth ({telemetry.depth}/5), Freedom ({telemetry.freedom}/5).
                </div>
              </div>
            )}

            {/* Division Selectors */}
            <div>
              <label style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: "0.8rem" }}>
                Target Division
              </label>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "0.5rem"
              }}>
                {(["studio", "creative", "development", "multi"] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    style={{
                      padding: "0.75rem 0.5rem",
                      background: category === cat ? "var(--text-primary)" : "var(--bg-primary)",
                      color: category === cat ? "var(--bg-primary)" : "var(--text-primary)",
                      border: "1px solid",
                      borderColor: category === cat ? "var(--text-primary)" : "var(--border-color)",
                      borderRadius: "8px",
                      fontSize: "0.8rem",
                      fontFamily: "var(--font-display)",
                      fontWeight: 600,
                      textTransform: "capitalize",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "var(--transition-fast)"
                    }}
                  >
                    {cat === "multi" ? "Integrated" : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Form Fields Inputs Grid */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1.5rem"
            }} className="fields-grid">
              {/* Field: Name */}
              <div>
                <label htmlFor="form-name" style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: "0.6rem" }}>
                  Your Name
                </label>
                <div style={{ position: "relative" }}>
                  <User size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-tertiary)" }} />
                  <input
                    id="form-name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                    style={{ paddingLeft: "2.7rem" }}
                  />
                </div>
              </div>

              {/* Field: Email */}
              <div>
                <label htmlFor="form-email" style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: "0.6rem" }}>
                  Email Address
                </label>
                <div style={{ position: "relative" }}>
                  <Mail size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-tertiary)" }} />
                  <input
                    id="form-email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input"
                    style={{ paddingLeft: "2.7rem" }}
                  />
                </div>
              </div>
            </div>

            {/* Field: Message */}
            <div>
              <label htmlFor="form-message" style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, marginBottom: "0.6rem" }}>
                Outline your Vision
              </label>
              <div style={{ position: "relative" }}>
                <MessageSquare size={16} style={{ position: "absolute", left: "14px", top: "18px", color: "var(--text-tertiary)" }} />
                <textarea
                  id="form-message"
                  required
                  rows={5}
                  placeholder="Tell us about the project. If you have specific ideas for film coverages, logos, posters, or custom software requirements, list them here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="form-input"
                  style={{ paddingLeft: "2.7rem", resize: "vertical" }}
                />
              </div>
            </div>

            {/* Action Submit */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }}>
              <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", maxWidth: "340px", lineHeight: "1.4" }}>
                By submitting this form, you lock in your customized multiplier. Submissions are processed instantly.
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary"
                style={{
                  alignSelf: "flex-end",
                  opacity: status === "submitting" ? 0.7 : 1,
                  cursor: status === "submitting" ? "not-allowed" : "pointer"
                }}
              >
                {status === "submitting" ? (
                  <>Processing Inquiry...</>
                ) : (
                  <>
                    Compound &amp; Submit <Send size={14} />
                  </>
                )}
              </button>
            </div>

            {status === "error" && (
              <div style={{
                color: "#FF453A",
                fontSize: "0.85rem",
                textAlign: "center",
                background: "rgba(255, 69, 58, 0.05)",
                border: "1px solid rgba(255, 69, 58, 0.15)",
                padding: "0.75rem",
                borderRadius: "8px"
              }}>
                Something went wrong saving your inquiry. Please try again or email directly.
              </div>
            )}
          </form>
        )}
      </div>

      <style jsx global>{`
        @media (max-width: 600px) {
          .fields-grid {
            grid-template-columns: 1fr !important;
            gap: 1.2rem !important;
          }
          form {
            padding: 2.2rem 1.6rem !important;
          }
          form button[type="submit"] {
            width: 100% !important;
            justify-content: center !important;
          }
          form div[style*="repeat(4"] {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
