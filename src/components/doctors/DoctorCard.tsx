import Link from "next/link";
import { CalendarCheck, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import type { DoctorProfile } from "@/data/doctors";

interface DoctorCardProps {
  doctor: DoctorProfile;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const isCrimson = doctor.accentColor === "crimson";

  return (
    <article
      id={doctor.slug}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-all flex flex-col justify-between scroll-mt-24"
    >
      <div>
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-start gap-4">
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center font-extrabold text-xl text-white shrink-0 shadow-sm ${
                isCrimson
                  ? "bg-gradient-to-br from-[#E11D48] to-[#BE123C]"
                  : "bg-gradient-to-br from-[#0891B2] to-[#0E7490]"
              }`}
            >
              {doctor.initials}
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">{doctor.name}</h2>
              <p className="text-sm font-bold text-[#0891B2] mt-0.5">{doctor.credentials}</p>
              <p className="text-sm font-medium text-slate-700 mt-1">{doctor.title}</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 self-start bg-rose-50 border border-rose-200 text-[#E11D48] text-xs font-extrabold px-3 py-1.5 rounded-lg shrink-0">
            <ShieldCheck className="w-4 h-4" />
            <span>NMC No: {doctor.nmcNumber}</span>
          </div>
        </div>

        {/* Highlights & Bio */}
        <div className="mt-4 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {doctor.experienceHighlights}
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">{doctor.bio}</p>
        </div>

        {/* Clinical Focus Areas */}
        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            Clinical Focus &amp; Procedures
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {doctor.clinicalFocus.map((focus) => (
              <div
                key={focus}
                className="flex items-start gap-2 bg-[#F8FAFC] border border-slate-200/80 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0891B2] shrink-0 mt-0.5" />
                <span>{focus}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Schedule & Booking CTA */}
      <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <Clock className="w-4 h-4 text-[#0891B2] shrink-0" />
          <span>{doctor.opdSchedule}</span>
        </div>

        <Link
          href={`/appointment?doctor=${encodeURIComponent(doctor.slug)}`}
          className="inline-flex items-center justify-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-colors shrink-0"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>Book with {doctor.name.split(" ").slice(0, 2).join(" ")}</span>
        </Link>
      </div>
    </article>
  );
}
