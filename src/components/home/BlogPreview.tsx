import Link from "next/link";
import { ArrowRight, BookOpen, Clock, User } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/blog";

export function BlogPreview() {
  const newestArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#E11D48] text-xs font-bold uppercase tracking-wider mb-3">
              <BookOpen className="w-3.5 h-3.5" />
              Patient Education Hub
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0F172A] tracking-tight">
              Latest From Our Dermatology Blog
            </h2>
            <p className="mt-2.5 text-slate-600 text-base">
              In-depth, medically reviewed guides written by Medanta&apos;s specialists on melasma, acne scars, hair restoration, and skin safety in Kathmandu.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0891B2] hover:text-[#0E7490] shrink-0"
          >
            <span>Read All 6 Clinical Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newestArticles.map((article) => (
            <article
              key={article.slug}
              className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:bg-white hover:border-[#0891B2] hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0891B2] bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded-md">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readingTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                  <Link href={`/blog/${article.slug}`} className="hover:text-[#0891B2] transition-colors">
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <User className="w-3.5 h-3.5 text-[#E11D48]" />
                  <span>{article.authorName}</span>
                </div>
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#E11D48] hover:text-[#BE123C]"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
