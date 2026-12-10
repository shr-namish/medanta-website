import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ShieldCheck,
  User,
} from "lucide-react";
import { BLOG_ARTICLES } from "@/data/blog";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    notFound();
  }

  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article className="bg-[#F8FAFC] pb-16">
      {/* Article Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0891B2] hover:text-[#0E7490] mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Dermatology Articles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0891B2] bg-cyan-50 border border-cyan-200 px-3 py-1 rounded-full">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Calendar className="w-3.5 h-3.5" />
              {article.publishedDate}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {article.excerpt}
          </p>

          {/* Author Strip */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#0F172A] text-white flex items-center justify-center font-bold text-sm">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0F172A]">
                  Written &amp; Medically Reviewed by{" "}
                  <Link href={`/doctors#${article.authorSlug}`} className="text-[#0891B2] hover:underline">
                    {article.authorName}
                  </Link>
                </p>
                <p className="text-xs text-slate-500">{article.authorCredentials}</p>
              </div>
            </div>

            <Link
              href={`/appointment?doctor=${encodeURIComponent(
                article.authorSlug
              )}&category=${encodeURIComponent(
                article.relatedCategoryQuery
              )}&procedure=${encodeURIComponent(article.relatedTreatment)}`}
              className="inline-flex items-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Consult {article.authorName}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content + Sidebar TOC */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar: Table of Contents & Booking Card */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0891B2] mb-3">
                <BookOpen className="w-4 h-4" />
                <span>In This Medical Guide</span>
              </div>
              <nav aria-label="Table of Contents" className="space-y-2">
                {article.sections.map((sec, idx) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block text-sm font-medium text-slate-700 hover:text-[#0891B2] py-1 leading-snug"
                  >
                    {idx + 1}. {sec.heading}
                  </a>
                ))}
              </nav>
            </div>

            {/* Treatment Booking CTA Card */}
            <div className="bg-[#0F172A] text-white rounded-2xl p-6 space-y-4 shadow-md">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                <ShieldCheck className="w-4 h-4" />
                <span>Related Medanta Treatment</span>
              </div>
              <h2 className="text-lg font-bold leading-snug">
                {article.relatedTreatment}
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Speak directly with our NMC-registered specialists in Maharajgunj for an individualized skin or hair evaluation.
              </p>
              <Link
                href={`/appointment?doctor=${encodeURIComponent(
                  article.authorSlug
                )}&category=${encodeURIComponent(
                  article.relatedCategoryQuery
                )}&procedure=${encodeURIComponent(article.relatedTreatment)}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-semibold px-4 py-3 rounded-xl transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book This Treatment</span>
              </Link>
              <Link
                href="/services"
                className="block text-center text-xs font-semibold text-[#38BDF8] hover:underline"
              >
                View Transparent NPR Pricing
              </Link>
            </div>
          </aside>

          {/* Article Body */}
          <div className="lg:col-span-8 space-y-8">
            {/* Key Takeaways Box */}
            <div className="bg-cyan-50/80 border border-cyan-200 rounded-2xl p-6">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0891B2] mb-3">
                Clinical Key Takeaways
              </h2>
              <ul className="space-y-2.5">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0891B2] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Sections */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8 shadow-sm">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-3.5">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-slate-700 leading-relaxed text-base">
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 space-y-2 mt-3">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <span className="w-2 h-2 rounded-full bg-[#E11D48] shrink-0 mt-2" />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Medical Disclaimer */}
              <div className="pt-6 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
                <strong>Medical Notice:</strong> This educational article is authored by Medanta Polyclinic&apos;s NMC-registered dermatology team for patient awareness in Nepal. Individual skin and hair diagnoses require an in-person OPD examination before starting prescription medications or laser procedures.
              </div>
            </div>

            {/* Related Guides */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">Continue Reading</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="bg-white border border-slate-200 hover:border-[#0891B2] rounded-xl p-5 transition-all group"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0891B2]">
                      {rel.category}
                    </span>
                    <h3 className="font-bold text-sm text-[#0F172A] group-hover:text-[#0891B2] mt-1.5 leading-snug">
                      {rel.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#E11D48] mt-3">
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
