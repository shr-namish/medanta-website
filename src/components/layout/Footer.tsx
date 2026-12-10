import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, Phone, ShieldCheck, Smartphone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Medanta" },
  { href: "/services", label: "Services & NPR Pricing" },
  { href: "/doctors", label: "Our 6 MD Doctors" },
  { href: "/blog", label: "Dermatology Blog" },
  { href: "/appointment", label: "Book Appointment" },
  { href: "/contact", label: "Contact & Map" },
];

const TOP_TREATMENTS = [
  { href: "/services?tab=laser", label: "Pico Laser (Melasma & Tattoos)" },
  { href: "/services?tab=laser", label: "CO2 Fractional Laser (Acne Scars)" },
  { href: "/services?tab=laser", label: "Permanent Laser Hair Reduction" },
  { href: "/services?tab=cosmetology", label: "GFC, PRP & Exosomes Hair Therapy" },
  { href: "/services?tab=cosmetology", label: "HydraFacial & Medical Peels" },
  { href: "/services?tab=clinical", label: "Allergy Patch & Prick Testing" },
  { href: "/services?tab=dermatosurgery", label: "Mole, Wart & Cyst Surgery" },
];

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Address */}
          <div className="space-y-4">
            <div className="inline-block bg-white rounded-xl px-3.5 py-2 shadow-sm">
              <img
                src="/images/medanta-logo.png"
                alt="Medanta Polyclinic and The Skin Care Centre"
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Comprehensive medical dermatology, venereology, laser aesthetics, hair restoration, and sterile dermatosurgery led by 6 NMC-registered MD specialists in Maharajgunj, Kathmandu.
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.address}</span>
              </a>
              <a
                href={CLINIC_INFO.landlineHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0891B2] shrink-0" />
                <span>{CLINIC_INFO.landlineFull}</span>
              </a>
              <a
                href={CLINIC_INFO.mobileHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Smartphone className="w-4 h-4 text-[#E11D48] shrink-0" />
                <span>{CLINIC_INFO.mobileFull} (WhatsApp)</span>
              </a>
              <a
                href={CLINIC_INFO.emailHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0891B2] shrink-0" />
                <span>{CLINIC_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">Quick Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#38BDF8] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0891B2]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Treatments */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">Specialty Treatments</h3>
            <ul className="space-y-2.5 text-sm">
              {TOP_TREATMENTS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FDA4AF] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* OPD Hours & NMC Compliance */}
          <div className="space-y-5">
            <div>
              <h3 className="text-white font-semibold text-base mb-4">OPD Consultation Hours</h3>
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-2.5 text-sm">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Sunday – Friday</p>
                    <p className="text-slate-300">8:00 AM – 7:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 pt-2 border-t border-slate-700/80">
                  <Clock className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Saturday</p>
                    <p className="text-slate-300">8:00 AM – 2:00 PM</p>
                  </div>
                </div>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:underline pt-1"
                >
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/70 rounded-xl p-4">
              <div className="flex items-center gap-2 text-white font-semibold text-xs uppercase tracking-wider mb-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0891B2]" />
                <span>NMC Clinical Compliance</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                All consultations, lasers, and dermatosurgeries are performed by Nepal Medical Council (NMC) registered specialists. Non-emergency outpatient facility; bring your OPD ticket on follow-up visits (1-week review window).
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 pb-8 sm:pb-0 sm:pr-44 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} Medanta Polyclinic and The Skin Care Centre, Maharajgunj, Kathmandu. All rights reserved.
          </p>
          <p>Medical &amp; Aesthetic Dermatology • Venereology • Laser Surgery</p>
        </div>
      </div>
    </footer>
  );
}
