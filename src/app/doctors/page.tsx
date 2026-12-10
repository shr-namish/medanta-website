import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { DOCTORS } from "@/data/doctors";

export const metadata: Metadata = {
  title: "Our Specialist Doctors (NMC Registered)",
  description:
    "Meet Medanta Polyclinic's 6 NMC-certified MD Dermatologists, Venereologists, Dermatosurgeons, Laser Surgeons, and Allergy Specialists in Maharajgunj, Kathmandu.",
};

export default function DoctorsPage() {
  return (
    <>
      <PageHeader
        badge="6 NMC-Certified Specialists"
        title="Our Specialist Dermatology & Laser Faculty"
        description="Every consultation, diagnostic biopsy, laser session, and dermatosurgical procedure at Medanta Polyclinic is led by Nepal Medical Council (NMC) registered physicians."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Doctors" },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* NMC Verification Banner */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#E11D48]" />
              </div>
              <div>
                <h2 className="font-bold text-[#0F172A] text-base">
                  100% Physician-Led Clinical &amp; Aesthetic Care
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  All 6 specialists hold verified Nepal Medical Council (NMC) registrations and MD/DD postgraduate training. Click &ldquo;Book with Doctor&rdquo; on any card to pre-select that specialist.
                </p>
              </div>
            </div>
            <Link
              href="/appointment"
              className="inline-flex items-center justify-center bg-[#0891B2] hover:bg-[#0E7490] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shrink-0 transition-colors"
            >
              Book First Available Specialist
            </Link>
          </div>

          {/* 6 Specialist Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {DOCTORS.map((doc) => (
              <DoctorCard key={doc.slug} doctor={doc} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
