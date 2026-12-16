"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

export type ClientStory = {
  quote: string;
  name: string;
  locality: string;
  project: string;
  projectHref: string;
  thumbnail: string;
  thumbnailAlt: string;
  approved: boolean;
};

/** Populate only with authentic, client-approved testimonials. */
export const CLIENT_STORIES: ClientStory[] = [];
const stories = CLIENT_STORIES.filter(s => s.approved && s.quote.trim().split(/\s+/).length <= 40 && !!s.name && !!s.locality && !!s.project && s.projectHref.startsWith("/projects/") && !!s.thumbnail && !!s.thumbnailAlt);
const INTERVAL = 7000;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  useEffect(() => {
    if (paused || stories.length < 2) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % stories.length), INTERVAL);
    return () => window.clearInterval(timer);
  }, [paused]);
  const active = stories.length ? stories[index % stories.length] : null;
  const move = (step: number) => setIndex(i => (i + step + stories.length) % stories.length);
  return (
    <section id="testimonials" data-chapter data-theme="light" aria-label="Client stories" className="relative z-[60] bg-alabaster text-obsidian"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false); }}
      onTouchStart={e => { touchX.current = e.touches[0]?.clientX ?? null; }}
      onTouchEnd={e => { const x = e.changedTouches[0]?.clientX; if (stories.length > 1 && touchX.current !== null && x !== undefined && Math.abs(x - touchX.current) > 45) move(x < touchX.current ? 1 : -1); touchX.current = null; }}
    >
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-12 lg:px-20 lg:py-28">
        <p className="type-eyebrow text-walnut">Client stories</p>
        <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,4.5rem)] leading-tight">What our clients say</h2>
        {active ? (
          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <AnimatePresence mode="wait"><motion.img key={active.thumbnail} src={active.thumbnail} alt={active.thumbnailAlt}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}
                className="aspect-[4/5] w-full object-cover" /></AnimatePresence>
            </div>
            <div className="lg:col-span-8">
              <div className="min-h-[180px]">
                <AnimatePresence mode="wait"><motion.blockquote key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}
                  className="font-accent text-[clamp(1.5rem,3vw,2.8rem)] leading-snug">“{active.quote}”</motion.blockquote></AnimatePresence>
              </div>
              <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-obsidian/20 pt-6">
                <div><p className="font-display">{active.name} · {active.locality}</p>
                  <Link href={active.projectHref} className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-walnut">{active.project} ↗</Link></div>
                {stories.length > 1 && <div className="flex items-center gap-3">
                  <span className="type-small text-obsidian/60">{index + 1} / {stories.length}</span>
                  <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial" className="h-11 w-11 rounded-full border border-obsidian/30 hover:border-ochre">←</button>
                  <button type="button" onClick={() => move(1)} aria-label="Next testimonial" className="h-11 w-11 rounded-full border border-obsidian/30 hover:border-ochre">→</button>
                </div>}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 border-t border-ochre/40 py-10 md:grid-cols-12 md:items-center">
            <div aria-hidden="true" className="flex aspect-[4/3] items-center justify-center border border-ochre/25 bg-ivory/60 md:col-span-4">
              <span className="font-accent text-[6rem] leading-none text-ochre/35">“</span>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <p className="font-accent text-[clamp(1.6rem,3.2vw,2.8rem)] leading-snug">Every home has a story worth telling.</p>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-obsidian/65">Client testimonials will appear here once their words and project details are approved for publication.</p>
              <p className="type-eyebrow mt-8 text-walnut">Client stories · Coming soon</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
