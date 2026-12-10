import Link from "next/link";
import { ArrowRight, Award, CalendarCheck, ShieldCheck } from "lucide-react";
import { DOCTORS } from "@/data/doctors";

export function DoctorsPreview() {
  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[#0891B2] text-xs font-bold uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5" />
              NMC-Registered Specialist Faculty
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">
              Meet Our 6 Board-Certified Dermatologists
            </h2>
            <p className="mt-2.5 text-slate-600 text-base">
              Every patient at Medanta is evaluated and treated by verified MD Dermatologists, Venereologists, Laser Surgeons, and Allergy Specialists.
            </p>
          </div>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0891B2] hover:text-[#0E7490] shrink-0"
          >
            <span>View Detailed Profiles &amp; OPD Timings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCTORS.map((doc) => {
            const isCrimson = doc.accentColor === "crimson";
            return (
              <div
                key={doc.slug}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg text-white shrink-0 shadow-sm ${
                          isCrimson
                            ? "bg-gradient-to-br from-[#E11D48] to-[#BE123C]"
                            : "bg-gradient-to-br from-[#0891B2] to-[#0E7490]"
                        }`}
                      >
                        {doc.initials}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                          {doc.name}
                        </h3>
                        <p className="text-xs font-bold text-[#0891B2] mt-0.5">
                          {doc.credentials}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-slate-800 leading-snug">
                    {doc.title}
                  </p>

                  <div className="mt-3 inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 text-[#0F172A] text-xs font-bold px-2.5 py-1 rounded-md">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E11D48]" />
                    <span>NMC No: {doc.nmcNumber}</span>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                    {doc.clinicalFocus.slice(0, 3).map((focus) => (
                      <li key={focus} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0891B2] shrink-0" />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/doctors#${doc.slug}`}
                    className="text-xs font-bold text-slate-600 hover:text-[#0891B2]"
                  >
                    Full Bio
                  </Link>
                  <Link
                    href={`/appointment?doctor=${encodeURIComponent(doc.slug)}`}
                    className="inline-flex items-center gap-1.5 bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                  >
                    <CalendarCheck className="w-3.5 h-3.5" />
                    <span>Book with Doctor</span>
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
