"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, MessageSquareQuote, Star } from "lucide-react";
import { FAQS, TESTIMONIALS } from "@/data/clinic";

export function TestimonialsAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Patient Testimonials */}
        <div>
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[#0891B2] text-xs font-bold uppercase tracking-wider mb-3">
              <MessageSquareQuote className="w-3.5 h-3.5" />
              Patient Experiences
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">
              Trusted by Patients Across Kathmandu Valley
            </h2>
            <p className="mt-2.5 text-slate-600 text-base">
              Real clinical journeys emphasizing accurate diagnosis, safe Fitzpatrick III–V laser protocols, and transparent follow-up care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="font-bold text-sm text-[#0F172A]">{item.patientName}</p>
                  <p className="text-xs text-slate-500">{item.location}</p>
                  <p className="text-xs font-semibold text-[#0891B2] mt-1.5">
                    {item.treatment}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Treated by {item.doctorName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comprehensive 8-Item FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#E11D48] text-xs font-bold uppercase tracking-wider">
              <HelpCircle className="w-3.5 h-3.5" />
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Clear Clinical Answers Before Your Visit
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Learn about our 1-week OPD follow-up policy, Nepali skin-type laser safety, allergy Patch vs. Prick testing, session timelines, and transparent NPR procedure tariffs.
            </p>
            <div className="pt-2">
              <Link
                href="/appointment"
                className="inline-flex items-center justify-center bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                Book Your Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`bg-white border rounded-xl overflow-hidden transition-colors ${
                    isOpen ? "border-[#0891B2] shadow-sm" : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider text-[#0891B2] bg-cyan-50 px-2 py-0.5 rounded">
                        {faq.category}
                      </span>
                      <span className="font-bold text-sm sm:text-base text-[#0F172A]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-[#0891B2]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
