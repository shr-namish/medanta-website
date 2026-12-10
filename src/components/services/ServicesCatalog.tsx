"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CalendarCheck,
  Clock,
  Info,
  Microscope,
  Scissors,
  Search,
  Sparkles,
  Stethoscope,
  X,
  Zap,
} from "lucide-react";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
} from "@/data/services";

const TAB_ICONS = {
  clinical: Stethoscope,
  cosmetology: Sparkles,
  laser: Zap,
  dermatosurgery: Scissors,
} as const;

export function ServicesCatalog() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") as ServiceCategoryId | null;

  const [activeTab, setActiveTab] = useState<ServiceCategoryId | "all">(
    initialTab && SERVICE_CATEGORIES.some((c) => c.id === initialTab)
      ? initialTab
      : "clinical"
  );
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const paramTab = searchParams.get("tab") as ServiceCategoryId | null;
    if (paramTab && SERVICE_CATEGORIES.some((c) => c.id === paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((item) => {
      const matchesTab = q ? true : activeTab === "all" || item.category === activeTab;
      if (!matchesTab) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.treats.some((t) => t.toLowerCase().includes(q)) ||
        item.priceLabel.toLowerCase().includes(q)
      );
    });
  }, [activeTab, searchQuery]);

  const currentCategoryMeta = SERVICE_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <div className="space-y-8">
      {/* Search & Category Tabs Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-5">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search procedures, concerns, or NPR fees (e.g., Pico Laser, Melasma, GFC)..."
            className="w-full pl-12 pr-10 py-3.5 rounded-xl border border-slate-300 bg-[#F8FAFC] focus:bg-white text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0891B2] focus:border-transparent"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 4 Category Tabs */}
        <div
          role="tablist"
          aria-label="Procedure Categories"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
        >
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon = TAB_ICONS[cat.id];
            const isSelected = !searchQuery && activeTab === cat.id;
            const count = SERVICES.filter((s) => s.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSearchQuery("");
                  setActiveTab(cat.id);
                }}
                className={`text-left px-4 py-3 rounded-xl border transition-all flex items-center gap-3 cursor-pointer ${
                  isSelected
                    ? "bg-[#0891B2] text-white border-[#0891B2] shadow-sm"
                    : "bg-[#F8FAFC] hover:bg-white text-[#0F172A] border-slate-200 hover:border-[#0891B2]"
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isSelected ? "text-white" : "text-[#E11D48]"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug">{cat.label}</p>
                  <p
                    className={`text-xs mt-0.5 ${
                      isSelected ? "text-cyan-100" : "text-slate-500"
                    }`}
                  >
                    {count} procedures
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Category Description */}
        {!searchQuery && currentCategoryMeta && (
          <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-4 flex items-start gap-3">
            <Microscope className="w-5 h-5 text-[#0891B2] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-[#0F172A] text-sm sm:text-base">
                {currentCategoryMeta.label}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                {currentCategoryMeta.pillarSummary}
              </p>
            </div>
          </div>
        )}

        {searchQuery && (
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 px-1">
            <span>
              Showing {filteredServices.length} matching procedure
              {filteredServices.length === 1 ? "" : "s"} across all departments for &ldquo;
              {searchQuery}&rdquo;
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-[#0891B2] hover:underline"
            >
              Reset filter
            </button>
          </div>
        )}
      </div>

      {/* Procedure Cards Grid */}
      {filteredServices.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
          <p className="text-lg font-bold text-[#0F172A]">
            No procedures matched &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="text-sm text-slate-600">
            Try searching for keywords like &ldquo;Melasma&rdquo;, &ldquo;Biopsy&rdquo;, &ldquo;GFC&rdquo;, &ldquo;Pico&rdquo;, &ldquo;Mole&rdquo;, or &ldquo;Allergy&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="inline-flex items-center gap-2 bg-[#0891B2] text-white text-sm font-semibold px-5 py-2.5 rounded-xl"
          >
            Show All Procedures
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredServices.map((service) => {
            const catMeta = SERVICE_CATEGORIES.find((c) => c.id === service.category);
            return (
              <article
                key={service.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#0891B2]/60 transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0891B2] bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded-md">
                      {catMeta?.shortLabel}
                    </span>
                    <span className="inline-flex items-center bg-rose-50 border border-rose-200 text-[#E11D48] text-xs font-extrabold px-3 py-1 rounded-lg">
                      {service.priceLabel}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] leading-snug">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Treated Conditions */}
                  <div className="mt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Primary Indications
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {service.treats.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium bg-[#F8FAFC] border border-slate-200 text-slate-700 px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#0891B2] shrink-0" />
                      <span>
                        <strong>Downtime:</strong> {service.downtime}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{service.sessionNote}</span>
                    </div>
                  </div>

                  <Link
                    href={`/appointment?category=${encodeURIComponent(
                      catMeta?.label ?? ""
                    )}&procedure=${encodeURIComponent(service.name)}`}
                    className="inline-flex items-center justify-center gap-1.5 bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Book Procedure</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
