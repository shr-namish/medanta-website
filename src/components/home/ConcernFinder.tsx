"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Droplets,
  Scissors,
  ShieldAlert,
  Sparkles,
  Sun,
} from "lucide-react";
import { SKIN_CONCERNS } from "@/data/concerns";

const CONCERN_ICONS = {
  "acne-scars": Activity,
  "melasma-pigmentation": Sun,
  "hair-fall": Droplets,
  "moles-warts-cysts": Scissors,
  "anti-aging-glow": Sparkles,
  "allergies-eczema": ShieldAlert,
} as const;

export function ConcernFinder() {
  const [selectedId, setSelectedId] = useState<string>(SKIN_CONCERNS[0].id);
  const activeConcern =
    SKIN_CONCERNS.find((c) => c.id === selectedId) ?? SKIN_CONCERNS[0];

  return (
    <section id="concern-finder" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#E11D48] text-xs font-bold uppercase tracking-wider mb-3">
            Interactive Clinical Guide
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">
            What brings you to Medanta today?
          </h2>
          <p className="mt-2.5 text-slate-600 text-base sm:text-lg">
            Select your primary skin, hair, or cosmetic concern to view a medically accurate overview, recommended Medanta procedures with starting NPR rates, and direct specialist booking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Concern Selector Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {SKIN_CONCERNS.map((concern) => {
              const Icon =
                CONCERN_ICONS[concern.id as keyof typeof CONCERN_ICONS] ?? Activity;
              const isSelected = concern.id === activeConcern.id;

              return (
                <button
                  key={concern.id}
                  type="button"
                  onClick={() => setSelectedId(concern.id)}
                  className={`text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-[#0F172A] text-white border-[#0F172A] shadow-md"
                      : "bg-[#F8FAFC] hover:bg-white text-[#0F172A] border-slate-200 hover:border-[#0891B2]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "bg-[#E11D48] text-white"
                          : "bg-white border border-slate-200 text-[#0891B2]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm sm:text-base">{concern.title}</p>
                      <p
                        className={`text-xs mt-0.5 ${
                          isSelected ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {concern.recommendedProcedures.length} targeted Medanta treatments
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? "text-[#38BDF8]" : "text-slate-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Detailed Clinical Panel */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
                  Clinical Care Pathway
                </span>
                <h3 className="text-2xl font-bold text-[#0F172A] mt-0.5">
                  {activeConcern.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white border border-slate-200 px-3 py-1.5 rounded-full text-slate-700">
                <Clock className="w-3.5 h-3.5 text-[#E11D48]" />
                <span>{activeConcern.typicalTimeline}</span>
              </span>
            </div>

            <p className="mt-4 text-slate-700 leading-relaxed text-sm sm:text-base">
              {activeConcern.clinicalSummary}
            </p>

            {/* Common Triggers */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Common Clinical Triggers We Evaluate
              </p>
              <div className="flex flex-wrap gap-2">
                {activeConcern.commonTriggers.map((trigger) => (
                  <span
                    key={trigger}
                    className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-xs font-medium text-slate-700 px-3 py-1.5 rounded-lg"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0891B2]" />
                    {trigger}
                  </span>
                ))}
              </div>
            </div>

            {/* Recommended Procedures with Starting NPR Rates */}
            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Recommended Medanta Procedures &amp; Starting NPR Tariffs
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeConcern.recommendedProcedures.map((proc) => (
                  <Link
                    key={proc.name}
                    href={`/services?tab=${proc.tabId}`}
                    className="bg-white hover:border-[#0891B2] border border-slate-200 rounded-xl p-3.5 transition-all group"
                  >
                    <p className="font-bold text-sm text-[#0F172A] group-hover:text-[#0891B2] transition-colors">
                      {proc.name}
                    </p>
                    <p className="text-xs font-bold text-[#E11D48] mt-1">
                      {proc.startingPrice}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Direct Booking CTA */}
            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Link
                href={`/appointment?category=${encodeURIComponent(
                  activeConcern.appointmentCategory
                )}&procedure=${encodeURIComponent(activeConcern.defaultProcedure)}`}
                className="inline-flex items-center justify-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-sm transition-all"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Consultation for {activeConcern.shortLabel}</span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0891B2] hover:text-[#0E7490]"
              >
                <span>Compare All Procedures &amp; Fees</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
