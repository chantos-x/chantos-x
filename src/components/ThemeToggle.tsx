"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    // Check local storage or system preference
    const stored = localStorage.getItem("chantos_x_theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      document.documentElement.setAttribute("data-theme", stored);
    } else {
      // Default to dark mode (brand preference)
      setTheme("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("chantos_x_theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label={`Toggle to ${theme === "dark" ? "light" : "dark"} mode`}
      style={{
        background: "transparent",
        border: "1px solid var(--border-color)",
        color: "var(--text-primary)",
        padding: "0.6rem",
        borderRadius: "50%",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "var(--transition-fast)",
        position: "relative",
        width: "40px",
        height: "40px",
      }}
    >
      <div style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        {theme === "dark" ? (
          <Sun size={18} style={{ strokeWidth: 2, transition: "var(--transition-smooth)" }} />
        ) : (
          <Moon size={18} style={{ strokeWidth: 2, transition: "var(--transition-smooth)" }} />
        )}
      </div>

      <style jsx>{`
        button:hover {
          background: rgba(var(--accent-rgb), 0.05);
          border-color: var(--accent);
          transform: scale(1.05);
          box-shadow: 0 0 10px var(--glow-color);
        }
      `}</style>
    </button>
  );
}
