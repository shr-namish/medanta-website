import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
}

export function PageHeader({ badge, title, description, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-4">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#0891B2] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#0F172A] font-semibold">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[#0891B2] text-xs font-bold uppercase tracking-wider mb-3">
          {badge}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight max-w-3xl">
          {title}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
