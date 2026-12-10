import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { CLINIC_INFO, TRUST_BADGES } from "@/data/clinic";

const BADGE_ICONS = [Stethoscope, Sparkles, Award, ShieldCheck];

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FAFC] to-cyan-50/40 border-b border-slate-200">
      {/* Subtle architectural clinical background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-cyan-100/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-rose-100/40 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Clinical Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-[#0891B2]">
              <MapPin className="w-3.5 h-3.5 text-[#E11D48]" />
              <span>Maharajgunj Sadak, Kathmandu • Specialty Dermatology &amp; Polyclinic</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.15]">
              Complete Dermatology, Laser Aesthetics &amp; Polyclinic Care in Maharajgunj
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              From chronic eczema, skin allergies, and venereology to Pico Laser pigmentation removal, CO2 Fractional scar resurfacing, GFC/Exosomes hair restoration, and sterile dermatosurgery—experience evidence-based medical, surgical, skin, hair, nail, and cosmetic care led exclusively by 6 NMC-certified MD specialists.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Link
                href="/appointment"
                className="inline-flex items-center justify-center gap-2.5 bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold px-7 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all text-base"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-emerald-50 text-[#0F172A] border border-slate-300 hover:border-emerald-500 font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-all text-base"
              >
                <MessageCircle className="w-5 h-5 text-[#16A34A]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* 4 Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              {TRUST_BADGES.map((badge, idx) => {
                const Icon = BADGE_ICONS[idx % BADGE_ICONS.length];
                return (
                  <div
                    key={badge.title}
                    className="flex items-start gap-3 bg-white/90 border border-slate-200/90 rounded-xl p-3.5 shadow-sm"
                  >
                    <div className="w-9 h-9 rounded-lg bg-cyan-50 border border-cyan-100 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#0891B2]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0F172A] leading-snug">
                        {badge.title}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">{badge.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Clinical Command Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-[#0F172A] px-6 py-5 text-white flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#38BDF8]">
                    Patient Care Desk
                  </span>
                  <h2 className="text-lg font-bold mt-0.5">
                    Same-Day OPD &amp; Procedure Access
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold px-2.5 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  OPD Open 7 Days
                </span>
              </div>

              <div className="p-6 space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Transparent Starting Procedure Tariffs
                  </p>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-sm">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#F8FAFC]">
                      <span className="font-medium text-[#0F172A]">HydraFacial / Med-Facial</span>
                      <span className="font-bold text-[#0891B2]">NPR 3,500 – 4,500</span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5 bg-white">
                      <span className="font-medium text-[#0F172A]">Pico Laser (Melasma / Tattoo)</span>
                      <span className="font-bold text-[#0891B2]">NPR 8,000 – 10,000</span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#F8FAFC]">
                      <span className="font-medium text-[#0F172A]">CO2 Fractional Scar Laser</span>
                      <span className="font-bold text-[#0891B2]">From NPR 6,000</span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5 bg-white">
                      <span className="font-medium text-[#0F172A]">GFC / Exosomes Hair Therapy</span>
                      <span className="font-bold text-[#0891B2]">NPR 12,500</span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#F8FAFC]">
                      <span className="font-medium text-[#0F172A]">Patch Test / Skin Biopsy</span>
                      <span className="font-bold text-[#0891B2]">From NPR 8,000</span>
                    </div>
                  </div>
                </div>

                <div className="bg-rose-50/70 border border-rose-200/80 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#E11D48] uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>OPD Schedule &amp; Follow-Up Guarantee</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Sun–Fri:</strong> 8:00 AM – 7:00 PM &bull; <strong>Saturday:</strong> 8:00 AM – 2:00 PM. Includes our structured <strong>1-week follow-up review</strong> with your original OPD ticket.
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <Link
                    href="/services"
                    className="text-sm font-bold text-[#0891B2] hover:text-[#0E7490] inline-flex items-center gap-1"
                  >
                    <span>Explore Full Pricing</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={CLINIC_INFO.landlineHref}
                    className="text-sm font-bold text-[#0F172A] hover:text-[#E11D48]"
                  >
                    Call {CLINIC_INFO.landlineDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
