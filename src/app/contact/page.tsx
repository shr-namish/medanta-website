import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
} from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { OpdGuidelinesCard } from "@/components/shared/OpdGuidelinesCard";
import { CLINIC_INFO } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Contact & Location — Maharajgunj, Kathmandu",
  description:
    "Visit Medanta Polyclinic and The Skin Care Centre on Maharajgunj Sadak, Kathmandu. Call 01-5914431 or 985-1334431 (WhatsApp), view OPD schedule, and get Google Maps directions.",
};

const OPD_TABLE = [
  { day: "Sunday", hours: "8:00 AM – 7:00 PM", status: "Full Day OPD" },
  { day: "Monday", hours: "8:00 AM – 7:00 PM", status: "Full Day OPD" },
  { day: "Tuesday", hours: "8:00 AM – 7:00 PM", status: "Full Day OPD" },
  { day: "Wednesday", hours: "8:00 AM – 7:00 PM", status: "Full Day OPD" },
  { day: "Thursday", hours: "8:00 AM – 7:00 PM", status: "Full Day OPD" },
  { day: "Friday", hours: "8:00 AM – 7:00 PM", status: "Full Day OPD" },
  { day: "Saturday", hours: "8:00 AM – 2:00 PM", status: "Morning & Early Afternoon OPD" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Visit Maharajgunj Centre"
        title="Contact, OPD Hours & Clinic Location"
        description="Reach our Maharajgunj Sadak reception desk by phone, WhatsApp, or email—or walk in during scheduled OPD hours seven days a week."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <section className="py-12 lg:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <a
              href={CLINIC_INFO.landlineHref}
              className="bg-white border border-slate-200 hover:border-[#0891B2] rounded-2xl p-6 shadow-sm transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center mb-4">
                <Phone className="w-5 h-5 text-[#0891B2]" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Landline Reception
              </p>
              <p className="text-lg font-extrabold text-[#0F172A] group-hover:text-[#0891B2] mt-1">
                {CLINIC_INFO.landlineFull}
              </p>
              <p className="text-xs text-slate-600 mt-1">Tap to call ({CLINIC_INFO.landlineDisplay})</p>
            </a>

            <a
              href={CLINIC_INFO.mobileHref}
              className="bg-white border border-slate-200 hover:border-[#E11D48] rounded-2xl p-6 shadow-sm transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center mb-4">
                <Smartphone className="w-5 h-5 text-[#E11D48]" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Mobile &amp; WhatsApp Desk
              </p>
              <p className="text-lg font-extrabold text-[#0F172A] group-hover:text-[#E11D48] mt-1">
                {CLINIC_INFO.mobileFull}
              </p>
              <p className="text-xs text-slate-600 mt-1">Tap to call or message ({CLINIC_INFO.mobileDisplay})</p>
            </a>

            <a
              href={CLINIC_INFO.emailHref}
              className="bg-white border border-slate-200 hover:border-[#0891B2] rounded-2xl p-6 shadow-sm transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center mb-4">
                <Mail className="w-5 h-5 text-[#0891B2]" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Official Email
              </p>
              <p className="text-base sm:text-lg font-extrabold text-[#0F172A] group-hover:text-[#0891B2] mt-1 break-all">
                {CLINIC_INFO.email}
              </p>
              <p className="text-xs text-slate-600 mt-1">Reports, inquiries &amp; follow-ups</p>
            </a>

            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-slate-200 hover:border-[#E11D48] rounded-2xl p-6 shadow-sm transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5 text-[#E11D48]" />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Clinic Address
              </p>
              <p className="text-sm font-bold text-[#0F172A] group-hover:text-[#E11D48] mt-1 leading-snug">
                {CLINIC_INFO.address}
              </p>
              <p className="text-xs font-semibold text-[#0891B2] mt-2 inline-flex items-center gap-1">
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </p>
            </a>
          </div>

          {/* OPD Schedule Table & Google Maps Embed */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <Clock className="w-5 h-5 text-[#0891B2]" />
                  <h2 className="text-xl font-bold text-[#0F172A]">
                    Weekly OPD Schedule
                  </h2>
                </div>

                <div className="overflow-hidden border border-slate-200 rounded-xl">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-[#0F172A] text-white text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3">Day</th>
                        <th className="px-4 py-3">OPD Timings</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {OPD_TABLE.map((row) => (
                        <tr
                          key={row.day}
                          className={row.day === "Saturday" ? "bg-rose-50/50" : "bg-white"}
                        >
                          <td className="px-4 py-2.5 font-bold text-[#0F172A]">{row.day}</td>
                          <td className="px-4 py-2.5 text-slate-700 font-medium">
                            {row.hours}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/appointment"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white font-semibold text-sm px-4 py-3 rounded-xl transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book OPD Slot</span>
                </Link>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm px-4 py-3 rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Responsive Google Maps Embed */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col">
              <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    Medanta Polyclinic &amp; The Skin Care Centre — Map
                  </h2>
                  <p className="text-xs text-slate-500">{CLINIC_INFO.address}</p>
                </div>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] hover:underline"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="relative w-full flex-1 min-h-[360px]">
                <iframe
                  title="Medanta Polyclinic and The Skin Care Centre Maharajgunj Location Map"
                  src={CLINIC_INFO.mapsEmbedUrl}
                  className="w-full h-full min-h-[360px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          {/* OPD Patient Guidelines */}
          <OpdGuidelinesCard />
        </div>
      </section>
    </>
  );
}
