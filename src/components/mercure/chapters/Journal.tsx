"use client";
import Link from "next/link";

export type JournalArticle = { title: string; summary: string; author: string; publishedAt: string; href: string; published: boolean };
export const JOURNAL_ARTICLES: JournalArticle[] = [
  { title: "What drives the cost of a luxury interior in Bangalore", summary: "", author: "", publishedAt: "", href: "", published: false },
  { title: "How long a luxury home interior takes, stage by stage", summary: "", author: "", publishedAt: "", href: "", published: false },
  { title: "Italian marble at home: choosing, finishing and caring for it", summary: "", author: "", publishedAt: "", href: "", published: false },
];
const published = JOURNAL_ARTICLES.filter(a => a.published && !!a.summary.trim() && !!a.author.trim() && !!a.publishedAt && a.href.startsWith("/journal/"));

/** The homepage stays concise: hide unpublished articles, show one editorial preview once three are live. */
export function Journal() {
  if (published.length < 3) return null;
  const feature = published[0];
  return (
    <section id="journal" data-chapter data-theme="light" className="relative z-[61] border-y border-ochre/25 bg-ivory text-obsidian">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-7 px-6 py-12 md:px-12 md:py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-20">
        <div className="max-w-[740px]">
          <p className="type-eyebrow text-walnut">Journal</p>
          <h2 className="mt-3 font-display text-[clamp(26px,2.6vw,39px)] leading-[1.2]">Notes on materials, cost and craft</h2>
          <p className="mt-3 text-sm leading-relaxed text-obsidian/70">Latest: <Link href={feature.href} className="underline decoration-ochre underline-offset-4">{feature.title}</Link></p>
        </div>
        <Link href="/journal" className="inline-flex shrink-0 items-center gap-4 self-start border-b border-ochre pb-2 text-xs uppercase tracking-[0.16em] hover:text-walnut">
          Read the Journal <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
