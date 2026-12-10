import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { CLINICAL_STANDARDS } from "@/data/clinic";

export function WhyChooseMedanta() {
  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#E11D48] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              Clinical Standards
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">
              Why Patients Across Kathmandu Trust Medanta Polyclinic
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Skin and aesthetic medicine demands medical accountability—not salon guesswork. From Fitzpatrick III–V laser safety to sterile minor OT protocols and clear NPR tariffs, every detail at our Maharajgunj centre is structured around patient safety and honest clinical outcomes.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>Our Clinical Infrastructure</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 bg-[#F8FAFC] hover:bg-cyan-50 text-[#0891B2] border border-slate-200 font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>Verify Our 6 NMC Doctors</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CLINICAL_STANDARDS.map((item) => (
              <div
                key={item.id}
                className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded-md">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {item.metric}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      {item.metricLabel}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
