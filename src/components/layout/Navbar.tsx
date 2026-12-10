"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services & Pricing" },
  { href: "/doctors", label: "Our Doctors" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2.5 gap-4">
          {/* Official Medanta Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 py-1 pr-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
            aria-label="Medanta Polyclinic and The Skin Care Centre Home"
          >
            <img
              src="/images/medanta-logo.png"
              alt="Medanta Polyclinic and The Skin Care Centre"
              className="h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? "text-[#0891B2] bg-cyan-50"
                      : "text-[#0F172A] hover:text-[#0891B2] hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Quick Call */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={CLINIC_INFO.landlineHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#0891B2] px-2.5 py-2 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0891B2]" />
              <span>{CLINIC_INFO.landlineDisplay}</span>
            </a>
            <Link
              href="/appointment"
              className="inline-flex items-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all hover:shadow-md"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/appointment"
              className="inline-flex items-center gap-1.5 bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-lg shadow-sm"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 py-3 pb-4 space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? "bg-cyan-50 text-[#0891B2]"
                      : "text-[#0F172A] hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 mt-2 border-t border-slate-100 flex flex-col gap-2 px-1">
              <Link
                href="/appointment"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-semibold px-4 py-2.5 rounded-xl"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book OPD Appointment</span>
              </Link>
              <a
                href={CLINIC_INFO.mobileHref}
                className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 text-[#0F172A] text-sm font-semibold px-4 py-2.5 rounded-xl"
              >
                <Phone className="w-4 h-4 text-[#0891B2]" />
                <span>Call {CLINIC_INFO.mobileDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
