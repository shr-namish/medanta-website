import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, MapPin, Phone, ShieldCheck, Smartphone } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { AppointmentForm } from "@/components/appointment/AppointmentForm";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Schedule an OPD dermatology, laser, hair restoration, allergy testing, or dermatosurgery appointment with Medanta Polyclinic's 6 NMC-certified specialists in Maharajgunj, Kathmandu.",
};

export default function AppointmentPage() {
  return (
    <>
      <PageHeader
        badge="OPD & Procedure Scheduling"
        title="Book Your Specialist Appointment"
        description="Select your preferred NMC-certified dermatologist, procedure, and OPD time window. Confirm directly with our Maharajgunj desk via WhatsApp or phone."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Book Appointment" },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="bg-white border border-slate-200 rounded-2xl p-8 text-sm text-slate-600">
                    Loading appointment scheduler...
                  </div>
                }
              >
                <AppointmentForm />
              </Suspense>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                <h2 className="text-lg font-bold text-[#0F172A]">
                  Direct Clinic Reception
                </h2>
                <div className="space-y-3 text-sm">
                  <a
                    href={CLINIC_INFO.landlineHref}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0891B2] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#0891B2] shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">Landline Desk</p>
                      <p className="font-bold text-[#0F172A]">{CLINIC_INFO.landlineFull}</p>
                    </div>
                  </a>

                  <a
                    href={CLINIC_INFO.mobileHref}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#E11D48] transition-colors"
                  >
                    <Smartphone className="w-5 h-5 text-[#E11D48] shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500 font-semibold">Mobile / WhatsApp</p>
                      <p className="font-bold text-[#0F172A]">{CLINIC_INFO.mobileFull}</p>
                    </div>
                  </a>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2.5 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#0891B2] shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-[#0F172A]">OPD Hours</p>
                      <p className="text-xs text-slate-600">{CLINIC_INFO.opdHours.weekdays}</p>
                      <p className="text-xs text-slate-600">{CLINIC_INFO.opdHours.saturday}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#E11D48] shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-[#0F172A]">Location</p>
                      <p className="text-xs text-slate-600">{CLINIC_INFO.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E11D48]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Follow-Up &amp; OPD Ticket Reminder</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Returning within 7 days of your initial visit? Please bring your original Medanta OPD ticket to receive your scheduled 1-week follow-up review smoothly.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
