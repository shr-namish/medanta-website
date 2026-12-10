import { Clock, MapPin, Phone, Smartphone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

export function TopUtilityBar() {
  return (
    <div className="bg-[#0F172A] text-slate-200 text-xs border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href={CLINIC_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#0891B2] shrink-0" />
            <span>{CLINIC_INFO.shortAddress}</span>
          </a>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#E11D48] shrink-0" />
            <span>{CLINIC_INFO.opdHours.summary}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href={CLINIC_INFO.landlineHref}
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#38BDF8] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#0891B2] shrink-0" />
            <span>Landline: {CLINIC_INFO.landlineDisplay}</span>
          </a>
          <span className="hidden sm:inline text-slate-600">|</span>
          <a
            href={CLINIC_INFO.mobileHref}
            className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#FDA4AF] transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5 text-[#E11D48] shrink-0" />
            <span>Mobile / WhatsApp: {CLINIC_INFO.mobileDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
