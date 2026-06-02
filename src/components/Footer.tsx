import { Sparkles, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      background: "var(--bg-primary)",
      borderTop: "1px solid var(--border-color)",
      padding: "5rem 0 3rem 0",
      position: "relative",
      overflow: "hidden"
    }}>
      <div className="container">
        {/* Footer Top Grid */}
        <div className="footer-grid" style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
          gap: "4rem",
          marginBottom: "4rem"
        }}>
          {/* Brand Info */}
          <div>
            <h4 style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.3rem",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              marginBottom: "1.2rem",
              color: "var(--text-primary)"
            }}>
              CHANTOS <span style={{ fontWeight: 300 }}>X</span>
            </h4>
            <p style={{
              color: "var(--text-secondary)",
              fontSize: "0.88rem",
              lineHeight: "1.6",
              maxWidth: "280px",
              marginBottom: "1.5rem"
            }}>
              Integrated collective operating in Studio production, Creative branding, and high-performance Development.
            </p>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              padding: "0.3rem 0.8rem",
              borderRadius: "6px",
              fontSize: "0.75rem",
              fontWeight: 500,
              color: "var(--text-secondary)"
            }}>
              <Sparkles size={10} /> Powered by Firebase
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-tertiary)", marginBottom: "1.2rem" }}>
              Navigation
            </h5>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem", fontSize: "0.88rem" }}>
              <li><a href="#" style={{ color: "var(--text-secondary)", transition: "var(--transition-fast)" }} className="footer-link">Back to Top</a></li>
              <li><a href="#services" style={{ color: "var(--text-secondary)", transition: "var(--transition-fast)" }} className="footer-link">Divisions</a></li>
              <li><a href="#multiplier" style={{ color: "var(--text-secondary)", transition: "var(--transition-fast)" }} className="footer-link">X-Multiplier</a></li>
              <li><a href="#portfolio" style={{ color: "var(--text-secondary)", transition: "var(--transition-fast)" }} className="footer-link">Showcase</a></li>
            </ul>
          </div>

          {/* Divisions Subservices */}
          <div>
            <h5 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-tertiary)", marginBottom: "1.2rem" }}>
              Divisions
            </h5>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem", fontSize: "0.88rem" }}>
              <li><span style={{ color: "var(--text-secondary)" }}>Studio Film &amp; Live</span></li>
              <li><span style={{ color: "var(--text-secondary)" }}>Creative Identity &amp; Promos</span></li>
              <li><span style={{ color: "var(--text-secondary)" }}>SaaS &amp; Native Clients</span></li>
              <li><span style={{ color: "var(--text-secondary)" }}>Interactive Web Apps</span></li>
            </ul>
          </div>

          {/* Contact / Socials */}
          <div>
            <h5 style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-tertiary)", marginBottom: "1.2rem" }}>
              Social mockups
            </h5>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem", fontSize: "0.88rem" }}>
              <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", transition: "var(--transition-fast)" }} className="footer-link">Instagram</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", transition: "var(--transition-fast)" }} className="footer-link">YouTube</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", transition: "var(--transition-fast)" }} className="footer-link">LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", transition: "var(--transition-fast)" }} className="footer-link">GitHub</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div style={{
          borderTop: "1px solid var(--border-color)",
          paddingTop: "2.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
          fontSize: "0.8rem",
          color: "var(--text-tertiary)"
        }}>
          <div>
            © 2026 Chantos X. Built with Next.js &amp; Firebase.
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
            <span>Chantos X × You = Extraordinary Results</span>
            <Heart size={10} style={{ color: "var(--text-secondary)" }} />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .footer-link:hover {
          color: var(--text-primary) !important;
          transform: translateX(2px);
        }
        @media (max-width: 968px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .footer-grid > div:first-child {
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 2rem;
          }
        }
      `}</style>
    </footer>
  );
}
