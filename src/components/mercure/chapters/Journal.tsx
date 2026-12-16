"use client";
import Link from "next/link";

/** Publish only after all three articles have real content and live detail pages. */
export type JournalArticle = {
  title: string;
  summary: string;
  author: string;
  publishedAt: string;
  href: string;
  published: boolean;
};
export const JOURNAL_ARTICLES: JournalArticle[] = [
  { title: "What drives the cost of a luxury interior in Bangalore", summary: "", author: "", publishedAt: "", href: "", published: false },
  { title: "How long a luxury home interior takes, stage by stage", summary: "", author: "", publishedAt: "", href: "", published: false },
  { title: "Italian marble at home: choosing, finishing and caring for it", summary: "", author: "", publishedAt: "", href: "", published: false },
];
export const PUBLISHED_JOURNAL_ARTICLES = JOURNAL_ARTICLES.filter(
  (article) => article.published && !!article.summary.trim() &&
    !!article.author.trim() && !!article.publishedAt &&
    article.href.startsWith("/journal/")
);
/** 08 — Journal. Remains hidden until three articles are published. */
export function Journal() {
  if (PUBLISHED_JOURNAL_ARTICLES.length < 3) return null;
  return (
    <section id="journal" data-chapter data-theme="light" className="relative z-[61] bg-ivory text-obsidian">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <p className="type-eyebrow text-walnut">Journal</p>
        <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,4.5rem)] leading-tight">Notes on materials, cost and craft</h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PUBLISHED_JOURNAL_ARTICLES.slice(0, 3).map((article) => (
            <article key={article.href} className="flex h-full flex-col border-t border-ochre/60 py-6">
              <h3 className="font-accent text-[clamp(1.35rem,2vw,2rem)] leading-snug">
                <Link href={article.href} className="hover:text-walnut">{article.title}</Link>
              </h3>
              <p className="mt-5 flex-1 text-sm leading-relaxed text-obsidian/70">{article.summary}</p>
              <p className="mt-8 type-small text-obsidian/60">{article.author} · <time dateTime={article.publishedAt}>{article.publishedAt}</time></p>
            </article>
          ))}
        </div>
        <Link href="/journal" className="mt-12 inline-flex items-center gap-4 border-b border-ochre pb-2 type-small uppercase tracking-[0.16em] hover:text-walnut">
          Read the Journal <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
