import { AlertCircle, ClipboardList, Clock, FileCheck2, ShieldAlert } from "lucide-react";
import { OPD_GUIDELINES } from "@/data/clinic";

const ICONS = [ClipboardList, FileCheck2, Clock, ShieldAlert];

export function OpdGuidelinesCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="flex items-start gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
          <AlertCircle className="w-5 h-5 text-[#E11D48]" />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48]">
            Patient Advisory
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
            OPD Patient Guidelines &amp; Follow-Up Policy
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Designed to keep your clinical records accurate, ensure safe prescription adherence, and streamline follow-up care.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {OPD_GUIDELINES.map((item, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div
              key={item.id}
              className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Icon className="w-5 h-5 text-[#0891B2] shrink-0" />
                  <h3 className="font-bold text-[#0F172A] text-base">{item.title}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
              <div className="mt-3 pt-2.5 border-t border-slate-200/70">
                <span className="inline-block text-xs font-semibold text-[#0891B2] bg-cyan-50 px-2.5 py-1 rounded-md">
                  {item.highlight}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
