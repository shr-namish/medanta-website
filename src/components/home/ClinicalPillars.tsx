import Link from "next/link";
import { ArrowRight, Check, Microscope, Scissors, Sparkles, Stethoscope, Zap } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";

const PILLAR_ICONS = {
  clinical: Stethoscope,
  cosmetology: Sparkles,
  laser: Zap,
  dermatosurgery: Scissors,
} as const;

export function ClinicalPillars() {
  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[#0891B2] text-xs font-bold uppercase tracking-wider mb-3">
              <Microscope className="w-3.5 h-3.5" />
              Four Integrated Clinical Pillars
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">
              Full-Spectrum Skin, Hair, Laser &amp; Surgical Care Under One Roof
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#E11D48] hover:text-[#BE123C] shrink-0"
          >
            <span>View Full NPR Price Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_CATEGORIES.map((cat, idx) => {
            const Icon = PILLAR_ICONS[cat.id];
            const isCrimson = idx % 2 === 1;
            return (
              <div
                key={cat.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#0891B2]/60 transition-all"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                      isCrimson
                        ? "bg-rose-50 text-[#E11D48] border border-rose-200"
                        : "bg-cyan-50 text-[#0891B2] border border-cyan-200"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                    {cat.pillarTitle}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {cat.pillarSummary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {cat.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                      >
                        <Check className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={`/services?tab=${cat.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0891B2] hover:text-[#0E7490]"
                  >
                    <span>Explore {cat.shortLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
