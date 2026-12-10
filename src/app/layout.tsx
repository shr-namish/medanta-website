import type { Metadata } from "next";
import "./globals.css";
import { TopUtilityBar } from "@/components/layout/TopUtilityBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

export const metadata: Metadata = {
  title: {
    default: "Medanta Polyclinic and The Skin Care Centre | Maharajgunj, Kathmandu",
    template: "%s | Medanta Polyclinic & Skin Care Centre",
  },
  description:
    "Comprehensive dermatology, venereology, laser aesthetics (Pico & CO2), hair restoration (PRP, GFC, Exosomes), allergy testing, and dermatosurgery in Maharajgunj, Kathmandu by 6 NMC-certified MD specialists.",
  keywords: [
    "Dermatologist Kathmandu",
    "Skin Hospital Maharajgunj",
    "Medanta Polyclinic Kathmandu",
    "Pico Laser Nepal",
    "CO2 Fractional Laser Kathmandu",
    "GFC Hair Treatment Nepal",
    "Allergy Patch Test Kathmandu",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#0F172A] antialiased">
        <TopUtilityBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
