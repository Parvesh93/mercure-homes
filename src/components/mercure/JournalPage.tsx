"use client";

import Link from "next/link";
import { SITE_IMAGES } from "./siteImages";
import { JOURNAL_ARTICLES } from "./chapters/Journal";
import { HeroBrief, frame, eyebrow, useEnquire } from "./ClientBriefShared";
import { InnerLayout } from "./InnerPages";

const editorialImages = [
  { image: SITE_IMAGES.ivoryCourt[0], alt: "Contemporary interior with bespoke materials and finishes", category: "Design & investment" },
  { image: SITE_IMAGES.experiencePhotos[4], alt: "Mercure Homes Experience Centre interior", category: "The making process" },
  { image: SITE_IMAGES.legacy.marble, alt: "Natural marble selected for interior craftsmanship", category: "Materials & care" },
] as const;

export default function JournalPage() {
  const enquire = useEnquire();
  return (
    <InnerLayout showEndBand={false}>
      <HeroBrief
        eyebrowText="The Mercure Journal"
        title="Notes on materials, spaces and craft."
        lead="An editorial perspective on thoughtful interiors — from the materials we choose to the details that make a space your own."
        image={SITE_IMAGES.experiencePhotos[3]}
        alt="Considered furniture and decorative lighting at the Mercure Homes Experience Centre"
      />
      <section data-chapter data-theme="light" className="bg-ivory py-16 text-obsidian md:py-24">
        <div className={frame}>
          <div className="mb-12 flex flex-col justify-between gap-6 border-b border-walnut/20 pb-8 lg:mb-16 lg:flex-row lg:items-end">
            <div>
              <p className={eyebrow}>Thoughts from the atelier</p>
              <h2 className="mt-4 font-display text-[clamp(31px,4vw,60px)] leading-[1.08] tracking-[-.05em]">Stories worth exploring.</h2>
            </div>
            <p className="max-w-md text-[15px] leading-[1.8] text-walnut/75">
              Ideas and practical guidance from the world of Mercure Homes. Our first editorial stories are being prepared.
            </p>
          </div>
          <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
            {JOURNAL_ARTICLES.map((article, index) => {
              const visual = editorialImages[index % editorialImages.length];
              const isLive = article.published && !!article.summary.trim() && !!article.author.trim() && !!article.publishedAt && article.href.startsWith("/journal/");
              return (
                <article key={article.title} className="group min-w-0">
                  <div className="relative aspect-[5/4] overflow-hidden bg-alabaster">
                    <img src={visual.image} alt={visual.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
                    {!isLive && <span className="absolute bottom-5 left-5 bg-ivory px-4 py-2 text-[10px] font-semibold uppercase tracking-[.17em] text-walnut">Coming soon</span>}
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-bronze">{visual.category}</p>
                    <span className="font-display text-[12px] text-walnut/55">{String(index + 1).padStart(2,"0")} / {String(JOURNAL_ARTICLES.length).padStart(2,"0")}</span>
                  </div>
                  {isLive ? (
                    <h3 className="mt-4 font-display text-[clamp(23px,2vw,31px)] leading-[1.23] tracking-[-.035em]">
                      <Link href={article.href} className="hover:text-bronze">{article.title} <span aria-hidden="true" className="text-bronze">↗</span></Link>
                    </h3>
                  ) : (
                    <h3 className="mt-4 font-display text-[clamp(23px,2vw,31px)] leading-[1.23] tracking-[-.035em]">{article.title}</h3>
                  )}
                  {isLive && (
                    <>
                      <p className="mt-4 text-sm leading-[1.8] text-walnut/70">{article.summary}</p>
                      <p className="mt-5 border-t border-walnut/15 pt-4 text-[11px] uppercase tracking-[.12em] text-walnut/55">{article.author} · {article.publishedAt}</p>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section data-chapter data-theme="dark" className="relative overflow-hidden bg-walnut py-20 text-ivory md:py-28">
        <div className={frame + " grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"}>
          <div>
            <p className="text-[11px] uppercase tracking-[.24em] text-ochre">Beyond the page</p>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(32px,4vw,59px)] leading-[1.12] tracking-[-.04em]">Experience the materials in person.</h2>
            <p className="mt-6 max-w-2xl text-[15px] leading-[1.8] text-ivory/75">Visit the Mercure Homes Experience Centre in Bengaluru to explore the furniture, finishes and craftsmanship behind our work.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/experience-centre" className="inline-flex items-center justify-center gap-3 bg-ochre px-7 py-4 text-[11px] font-semibold uppercase tracking-[.13em] text-obsidian transition-colors hover:bg-ivory">Explore the Experience Centre <span aria-hidden="true">↗</span></Link>
            <button type="button" onClick={() => enquire("Experience Centre visit")} className="border border-ivory/40 px-7 py-4 text-[11px] font-semibold uppercase tracking-[.13em] text-ivory transition-colors hover:border-ochre">Book a visit ↗</button>
          </div>
        </div>
      </section>
    </InnerLayout>
  );
}
