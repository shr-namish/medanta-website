"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search, User, X } from "lucide-react";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/data/blog";

export function BlogHubClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Articles");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === "All Articles" || article.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.authorName.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dermatology articles by topic, procedure, or doctor..."
            className="w-full pl-12 pr-10 py-3 rounded-xl border border-slate-300 bg-[#F8FAFC] focus:bg-white text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear blog search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? "bg-[#0891B2] text-white border-[#0891B2] shadow-sm"
                    : "bg-[#F8FAFC] hover:bg-white text-slate-700 border-slate-200 hover:border-[#0891B2]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
          <p className="text-lg font-bold text-[#0F172A]">No matching articles found</p>
          <p className="text-sm text-slate-600">
            Try clearing your search or selecting &ldquo;All Articles&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All Articles");
              setSearchQuery("");
            }}
            className="bg-[#0891B2] text-white text-sm font-semibold px-5 py-2.5 rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#0891B2] transition-all"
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

                <h2 className="text-xl font-bold text-[#0F172A] leading-snug">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="hover:text-[#0891B2] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <User className="w-3.5 h-3.5 text-[#E11D48]" />
                    {article.authorName}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {article.publishedDate}
                  </span>
                </div>

                <Link
                  href={`/blog/${article.slug}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-[#F8FAFC] hover:bg-[#E11D48] text-[#0F172A] hover:text-white border border-slate-200 hover:border-[#E11D48] text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
                >
                  <span>Read Full Medical Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
