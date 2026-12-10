"use client";

import { MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

export function FloatingWhatsApp() {
  return (
    <a
      href={CLINIC_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Medanta Polyclinic on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline">WhatsApp Clinic</span>
    </a>
  );
}
