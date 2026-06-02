"use client";

import Hero from "../components/Hero";
import Pillars from "../components/Pillars";
import Multiplier from "../components/Multiplier";
import Portfolio from "../components/Portfolio";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", position: "relative" }}>
      {/* Dynamic Ambient Background Grid Overlay */}
      <div className="bg-grid" />

      {/* Main UI Sections */}
      <Hero />
      <Pillars />
      <Multiplier />
      <Portfolio />
      <ContactForm />
      <Footer />
    </main>
  );
}
