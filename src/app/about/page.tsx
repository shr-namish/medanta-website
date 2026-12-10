import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Building2,
  CalendarCheck,
  CheckCircle2,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { OpdGuidelinesCard } from "@/components/shared/OpdGuidelinesCard";
import { CLINICAL_STANDARDS, CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "About Medanta Polyclinic & The Skin Care Centre",
  description:
    "Learn about Medanta Polyclinic and The Skin Care Centre in Maharajgunj, Kathmandu—combining multi-specialty polyclinic convenience with Kathmandu's comprehensive dermatology, laser, and dermatosurgery unit.",
};

const INFRASTRUCTURE_PILLARS = [
  {
    icon: Microscope,
    title: "Diagnostic Allergy & Histopathology Suite",
    description:
      "Dedicated setup for standardized 48–96 hour Patch Testing, immediate Skin Prick Testing, digital trichoscopy, dermoscopy, and sterile punch/incisional biopsies coordinated with formal Histopathology (HPE).",
  },
  {
    icon: Sparkles,
    title: "Fitzpatrick III–V Calibrated Laser Bay",
    description:
      "Equipped with photoacoustic Pico Laser, micro-ablative CO2 Fractional Laser, and contact-cooled Permanent Laser Hair Reduction systems configured specifically for Nepali melanin profiles.",
  },
  {
    icon: ShieldCheck,
    title: "Sterile Outpatient Dermatosurgery OT",
    description:
      "Aseptic minor operation theatre with autoclave sterilization, radiofrequency electrocautery, and surgical instrumentation for cyst/lipoma excision, vitiligo grafting, scar revision, and nail avulsion.",
  },
  {
    icon: Building2,
    title: "Polyclinic Convenience in Maharajgunj",
    description:
      "Located on Maharajgunj Sadak with extended 7-day OPD hours (Sun–Fri till 7:00 PM; Sat till 2:00 PM), making specialist follow-ups, wound dressings, and aesthetic maintenance seamless for busy families and professionals.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About Our Centre"
        title="Specialty Dermatology & Polyclinic Excellence in Maharajgunj"
        description="Medanta Polyclinic and The Skin Care Centre unites outpatient polyclinic accessibility with one of Kathmandu's most comprehensive medical dermatology, venereology, laser aesthetics, and dermatosurgery units."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />

      {/* Mission & Clinical Story */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E11D48]">
                <HeartHandshake className="w-4 h-4" />
                Our Clinical Mission
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                Replacing Cosmetic Guesswork with Evidence-Based Dermatology
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Across Kathmandu Valley, patients seeking care for melasma, deep acne scars, chronic eczema, or hair loss too often encounter two extremes: crowded hospital queues with brief consultations, or unregulated beauty parlors selling unprescribed steroid creams and uncalibrated laser packages.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Medanta Polyclinic and The Skin Care Centre</strong> was established in Maharajgunj to close that gap. By bringing together <strong>6 NMC-registered MD dermatologists, venereologists, cutaneous surgeons, and allergy specialists</strong> under one roof, we deliver hospital-grade diagnostic rigor inside a calm, accessible outpatient polyclinic setting.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Whether a patient needs formal Patch Testing for stubborn hand dermatitis, HPE biopsy confirmation of a changing mole, photoacoustic Pico Laser for Kathmandu sun-induced melasma, or sterile sebaceous cyst excision, every treatment plan follows peer-reviewed clinical guidelines and upfront NPR pricing.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-[#0891B2]" />
                <h3 className="text-lg font-bold text-[#0F172A]">
                  Medanta At a Glance
                </h3>
              </div>

              <ul className="space-y-3.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                  <span>
                    <strong>6 NMC-Certified Specialists:</strong> MD Dermatologists, Venereologists, Leprologists, Laser Surgeons &amp; Allergy Specialists.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                  <span>
                    <strong>25+ Specialized Procedures:</strong> Spanning clinical diagnostics, HydraFacial, Botox/Fillers, PRP/GFC/Exosomes, Pico &amp; CO2 lasers, and dermatosurgery.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                  <span>
                    <strong>Extended 7-Day OPD Hours:</strong> {CLINIC_INFO.opdHours.summary}.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                  <span>
                    <strong>Central Maharajgunj Access:</strong> Conveniently situated on Maharajgunj Sadak, Kathmandu 44616.
                  </span>
                </li>
              </ul>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/doctors"
                  className="inline-flex items-center justify-center bg-[#0891B2] hover:bg-[#0E7490] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
                >
                  Meet Our 6 Specialists
                </Link>
                <Link
                  href="/appointment"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book OPD</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure & Clinical Standards */}
      <section className="py-12 lg:py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Clinic Infrastructure &amp; Patient Safety Standards
            </h2>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Purpose-built clinical suites supporting accurate diagnostics, infection-free surgical care, and safe laser energy delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INFRASTRUCTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white border border-slate-200 rounded-2xl p-6 flex items-start gap-4 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-[#0891B2]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A]">{pillar.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4 Clinical Standards Recap */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLINICAL_STANDARDS.map((std) => (
              <div
                key={std.id}
                className="bg-white border border-slate-200 rounded-xl p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#E11D48]">
                  {std.metric} &bull; {std.metricLabel}
                </p>
                <h3 className="text-sm font-bold text-[#0F172A] mt-2">{std.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {std.description}
                </p>
              </div>
            ))}
          </div>

          {/* OPD Patient Guidelines */}
          <OpdGuidelinesCard />
        </div>
      </section>
    </>
  );
}
