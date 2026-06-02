import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chantos X | Premium Studio, Creative, & Development Collective",
  description: "Chantos X × Client = Success > Expectations. Professional cinematography, creative branding, promo designs, and bespoke software development.",
  keywords: [
    "Chantos X",
    "Studio production",
    "Creative designs",
    "Web development",
    "Mobile app development",
    "Cinematography",
    "Poster production",
    "Logo branding",
    "Next.js portfolio",
    "Firebase Firestore"
  ],
  authors: [{ name: "Chantos X Team" }],
  openGraph: {
    title: "Chantos X | Compounding Vision Into Reality",
    description: "Operating at the intersection of Studio Production, Creative Identity, and Advanced Software Development. Chantos X × You = Extraordinary outcomes.",
    url: "https://chantos-x.web.app",
    siteName: "Chantos X Collective",
    type: "website",
    locale: "en_US"
  }
};

export const viewport: Viewport = {
  themeColor: "#050506",
  width: "device-width",
  initialScale: 1.0,
  maximumScale: 1.0,
  userScalable: false
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        {children}
      </body>
    </html>
  );
}
