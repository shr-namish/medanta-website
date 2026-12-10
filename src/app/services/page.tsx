import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { ServicesCatalog } from "@/components/services/ServicesCatalog";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Services, Procedures & Transparent NPR Pricing",
  description:
    "Explore transparent NPR pricing for clinical dermatology, allergy Patch/Prick testing, skin biopsy, HydraFacial, chemical peels, PRP/GFC/Exosomes, Botox, Pico Laser, CO2 Fractional Laser, Laser Hair Reduction, and dermatosurgery at Medanta Maharajgunj.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        badge="Transparent Procedure Catalog"
        title="Services, Procedures & Transparent NPR Pricing"
        description="Every medical consultation, diagnostic allergy test, regenerative hair/skin therapy, laser treatment, and dermatosurgery at Medanta Polyclinic is performed by NMC-certified specialists with upfront NPR tariffs."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services & Pricing" },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Suspense
            fallback={
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-600">
                Loading Medanta services &amp; transparent NPR tariff catalog...
              </div>
            }
          >
            <ServicesCatalog />
          </Suspense>

          {/* Pricing Transparency Note */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#0891B2]" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Clinical Pricing Transparency &amp; Pre-Procedure Assessment
                </h2>
                <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                  Published NPR ranges account for differences in surface area, lesion count, or clinical complexity. Your dermatologist confirms the exact fee and recommended session plan before any procedure starts. Call{" "}
                  <a href={CLINIC_INFO.landlineHref} className="font-bold text-[#0891B2] hover:underline">
                    {CLINIC_INFO.landlineDisplay}
                  </a>{" "}
                  for specific inquiries.
                </p>
              </div>
            </div>
            <Link
              href="/appointment"
              className="inline-flex items-center justify-center bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm px-6 py-3 rounded-xl shrink-0 transition-colors"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
