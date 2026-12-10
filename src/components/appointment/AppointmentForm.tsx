"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  Stethoscope,
  User,
} from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { SERVICE_CATEGORIES, SERVICES } from "@/data/services";
import { CLINIC_INFO } from "@/data/clinic";

const TIME_SLOTS = [
  "Morning (8:00 AM – 12:00 PM)",
  "Afternoon (12:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:00 PM | Sun–Fri)",
];

function validateNepalPhone(raw: string): boolean {
  const digits = raw.replace(/[\s\-()]/g, "");
  // Accept +977 followed by 9 or 10 digits (mobile 98/97XXXXXXXX or landline 1XXXXXXX),
  // or local 10-digit mobile (98/97XXXXXXXX) or 9-digit Kathmandu landline (01XXXXXXX)
  return /^(?:\+?977)?(?:9[678]\d{8}|0?1\d{7})$/.test(digits);
}

export function AppointmentForm() {
  const searchParams = useSearchParams();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState<string>(SERVICE_CATEGORIES[0].label);
  const [procedure, setProcedure] = useState<string>(SERVICES[0].name);
  const [doctorSlug, setDoctorSlug] = useState<string>("first-available");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  // Pre-fill from query params (?doctor=..., ?category=..., ?procedure=...)
  useEffect(() => {
    const paramDoc = searchParams.get("doctor");
    const paramCat = searchParams.get("category");
    const paramProc = searchParams.get("procedure");

    if (paramDoc && DOCTORS.some((d) => d.slug === paramDoc)) {
      setDoctorSlug(paramDoc);
    }
    if (paramCat) {
      const matchedCat = SERVICE_CATEGORIES.find(
        (c) => c.label.toLowerCase() === paramCat.toLowerCase() || c.id === paramCat
      );
      if (matchedCat) {
        setCategory(matchedCat.label);
      }
    }
    if (paramProc) {
      const matchedProc = SERVICES.find(
        (s) =>
          s.name.toLowerCase() === paramProc.toLowerCase() ||
          s.name.toLowerCase().includes(paramProc.toLowerCase())
      );
      if (matchedProc) {
        const catObj = SERVICE_CATEGORIES.find((c) => c.id === matchedProc.category);
        if (catObj) setCategory(catObj.label);
        setProcedure(matchedProc.name);
      }
    }
  }, [searchParams]);

  const categoryServices = useMemo(() => {
    const catObj = SERVICE_CATEGORIES.find((c) => c.label === category);
    if (!catObj) return SERVICES;
    return SERVICES.filter((s) => s.category === catObj.id);
  }, [category]);

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    const catObj = SERVICE_CATEGORIES.find((c) => c.label === newCategory);
    if (catObj) {
      const firstProc = SERVICES.find((s) => s.category === catObj.id);
      if (firstProc) setProcedure(firstProc.name);
    }
  };

  const selectedDoctor =
    doctorSlug === "first-available"
      ? null
      : DOCTORS.find((d) => d.slug === doctorSlug) ?? null;

  const minDate = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (fullName.trim().length < 2) {
      setError("Please enter the patient's full name.");
      return;
    }
    if (!validateNepalPhone(phone)) {
      setError(
        "Please enter a valid Nepal phone number (e.g., 9851334431, +977 98XXXXXXXX, or 01-5914431)."
      );
      return;
    }
    if (!preferredDate) {
      setError("Please select your preferred appointment date.");
      return;
    }

    setSubmitted(true);
  };

  const whatsappMessage = useMemo(() => {
    const doctorLabel = selectedDoctor
      ? `${selectedDoctor.name} (NMC No: ${selectedDoctor.nmcNumber})`
      : "First Available Specialist";

    const lines = [
      "Namaste Medanta Polyclinic & The Skin Care Centre,",
      "I would like to request an OPD appointment:",
      "",
      `*Patient Name:* ${fullName.trim()}`,
      `*Phone Number:* ${phone.trim()}`,
      `*Department:* ${category}`,
      `*Procedure / Concern:* ${procedure}`,
      `*Preferred Doctor:* ${doctorLabel}`,
      `*Preferred Date:* ${preferredDate}`,
      `*Preferred Time Slot:* ${timeSlot}`,
      notes.trim() ? `*Notes:* ${notes.trim()}` : "",
    ].filter(Boolean);

    return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [fullName, phone, category, procedure, selectedDoctor, preferredDate, timeSlot, notes]);

  if (submitted) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-start gap-4 pb-5 border-b border-slate-100">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-7 h-7 text-emerald-600" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Appointment Request Ready
            </span>
            <h2 className="text-2xl font-bold text-[#0F172A] mt-0.5">
              Confirm &amp; Send via WhatsApp
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Review your clinical booking summary below and click the green WhatsApp button to send your details directly to Medanta&apos;s Maharajgunj reception desk (+977 985-1334431) for instant slot confirmation.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 text-sm">
          <div>
            <dt className="text-xs font-bold uppercase text-slate-500">Patient Name</dt>
            <dd className="font-bold text-[#0F172A] mt-0.5">{fullName}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase text-slate-500">Phone Number</dt>
            <dd className="font-bold text-[#0F172A] mt-0.5">{phone}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase text-slate-500">Department</dt>
            <dd className="font-semibold text-[#0891B2] mt-0.5">{category}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase text-slate-500">Procedure / Concern</dt>
            <dd className="font-semibold text-[#0F172A] mt-0.5">{procedure}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase text-slate-500">Preferred Specialist</dt>
            <dd className="font-semibold text-[#0F172A] mt-0.5">
              {selectedDoctor
                ? `${selectedDoctor.name} (NMC No: ${selectedDoctor.nmcNumber})`
                : "First Available Specialist"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase text-slate-500">Date &amp; Time Window</dt>
            <dd className="font-semibold text-[#0F172A] mt-0.5">
              {preferredDate} &bull; {timeSlot}
            </dd>
          </div>
          {notes.trim() && (
            <div className="sm:col-span-2 pt-2 border-t border-slate-200">
              <dt className="text-xs font-bold uppercase text-slate-500">Clinical Notes</dt>
              <dd className="text-slate-700 mt-0.5">{notes}</dd>
            </div>
          )}
        </dl>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-sm sm:text-base px-6 py-4 rounded-xl shadow-md transition-all"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Send Booking via WhatsApp (+977 985-1334431)</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-[#0F172A] font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6"
      noValidate
    >
      <div>
        <h2 className="text-xl font-bold text-[#0F172A]">
          Patient Appointment Details
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Complete the form below to generate an instant WhatsApp booking summary or confirm with our Maharajgunj reception desk.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="bg-rose-50 border border-rose-200 text-[#BE123C] text-sm font-medium px-4 py-3 rounded-xl"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Patient Full Name <span className="text-[#E11D48]">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Aarav Shrestha"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
            />
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Phone / WhatsApp Number (Nepal) <span className="text-[#E11D48]">*</span>
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+977 98XXXXXXXX"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
            />
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Enter a 10-digit mobile (98/97XXXXXXXX) or +977 format.
          </p>
        </div>

        {/* Service Category */}
        <div>
          <label htmlFor="category" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Service Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
          >
            {SERVICE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.label}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Specific Procedure */}
        <div>
          <label htmlFor="procedure" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Specific Procedure / Concern
          </label>
          <select
            id="procedure"
            value={procedure}
            onChange={(e) => setProcedure(e.target.value)}
            className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
          >
            {categoryServices.map((srv) => (
              <option key={srv.id} value={srv.name}>
                {srv.name} ({srv.priceLabel})
              </option>
            ))}
          </select>
        </div>

        {/* Preferred Doctor */}
        <div className="sm:col-span-2">
          <label htmlFor="doctor" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Preferred Specialist Doctor
          </label>
          <div className="relative">
            <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              id="doctor"
              value={doctorSlug}
              onChange={(e) => setDoctorSlug(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
            >
              <option value="first-available">
                First Available Specialist (Fastest Same-Day Slot)
              </option>
              {DOCTORS.map((doc) => (
                <option key={doc.slug} value={doc.slug}>
                  {doc.name} — {doc.credentials} (NMC No: {doc.nmcNumber})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preferred Date */}
        <div>
          <label htmlFor="preferredDate" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Preferred Date <span className="text-[#E11D48]">*</span>
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="preferredDate"
              type="date"
              required
              min={minDate}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
            />
          </div>
        </div>

        {/* Preferred Time Slot */}
        <div>
          <label htmlFor="timeSlot" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Preferred Time Slot
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <select
              id="timeSlot"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes */}
        <div className="sm:col-span-2">
          <label htmlFor="notes" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Symptoms or Additional Notes (Optional)
          </label>
          <textarea
            id="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Briefly describe your skin/hair concern, duration, or mention if this is a 1-week follow-up visit..."
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold text-base px-6 py-4 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
      >
        <CalendarCheck className="w-5 h-5" />
        <span>Review Appointment &amp; Confirm via WhatsApp</span>
      </button>
    </form>
  );
}
