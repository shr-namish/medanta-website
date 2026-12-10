import { HeroBanner } from "@/components/home/HeroBanner";
import { ConcernFinder } from "@/components/home/ConcernFinder";
import { ClinicalPillars } from "@/components/home/ClinicalPillars";
import { WhyChooseMedanta } from "@/components/home/WhyChooseMedanta";
import { DoctorsPreview } from "@/components/home/DoctorsPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { TestimonialsAndFaq } from "@/components/home/TestimonialsAndFaq";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <ConcernFinder />
      <ClinicalPillars />
      <WhyChooseMedanta />
      <DoctorsPreview />
      <BlogPreview />
      <TestimonialsAndFaq />
    </>
  );
}
