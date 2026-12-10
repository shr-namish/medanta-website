import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { BlogHubClient } from "@/components/blog/BlogHubClient";

export const metadata: Metadata = {
  title: "Dermatology & Skincare Blog",
  description:
    "In-depth patient guides authored by Medanta Polyclinic's MD dermatologists on melasma, acne scars, PRP/GFC/Exosomes hair restoration, clinical facials, allergy patch testing, and safe dermatosurgery in Nepal.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        badge="Medanta Clinical Journal"
        title="Dermatology, Hair & Laser Education Hub"
        description="Evidence-based medical guides written by our NMC-certified dermatology team to help Kathmandu patients make informed decisions about skin, hair, allergy, and laser care."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogHubClient />
        </div>
      </section>
    </>
  );
}
