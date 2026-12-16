"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

/** Populate only with verified, approved customer quotes. No placeholder quotes should appear publicly. */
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
export const CLIENT_STORIES: ClientStory[] = [];
export const VISIBLE_CLIENT_STORIES = CLIENT_STORIES.filter(
  (story) => story.approved && story.quote.trim().split(/\s+/).length <= 40 &&
    !!story.name.trim() && !!story.locality.trim() &&
    !!story.project.trim() && story.projectHref.startsWith("/projects/") &&
    !!story.thumbnail && !!story.thumbnailAlt.trim()
);
const INTERVAL = 7000;

/** 07 — Client stories. Hidden until at least one verified client testimonial is supplied. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const stories = VISIBLE_CLIENT_STORIES;
  useEffect(() => {
    if (paused || stories.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % stories.length), INTERVAL);
    return () => window.clearInterval(timer);
  }, [paused, stories.length]);
  if (!stories.length) return null;
  const current = stories[index % stories.length];
  const move = (direction: number) => setIndex((i) => (i + direction + stories.length) % stories.length);
  return (
    <section id="testimonials" data-chapter data-theme="light" aria-label="Client stories"
      className="relative z-[60] bg-alabaster text-obsidian"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false); }}
      onTouchStart={(e) => { touchStart.current = e.touches[0]?.clientX ?? null; }}
      onTouchEnd={(e) => { const end = e.changedTouches[0]?.clientX; if (touchStart.current != null && end != null && Math.abs(end - touchStart.current) > 45) move(end < touchStart.current ? 1 : -1); touchStart.current = null; }}
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-6 py-20 md:px-12 lg:grid-cols-12 lg:gap-16 lg:px-20 lg:py-28">
        <div className="lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.img key={current.thumbnail} src={current.thumbnail} alt={current.thumbnailAlt}
              className="aspect-[4/5] w-full object-cover"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }} />
          </AnimatePresence>
        </div>
        <div className="lg:col-span-8">
          <p className="type-eyebrow text-walnut">Client stories</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,4.5rem)] leading-tight">What our clients say</h2>
          <div className="mt-10 min-h-[180px]" aria-live="off">
            <AnimatePresence mode="wait">
              <motion.blockquote key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}
                className="font-accent text-[clamp(1.5rem,3vw,2.8rem)] leading-snug">
                “{current.quote}”
              </motion.blockquote>
            </AnimatePresence>
          </div>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-6 border-t border-obsidian/20 pt-6">
            <div>
              <p className="font-display">{current.name} · {current.locality}</p>
              <Link href={current.projectHref} className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-walnut">{current.project} ↗</Link>
            </div>
            {stories.length > 1 && (
              <div className="flex items-center gap-3">
                <span className="type-small text-obsidian/60">{String(index + 1).padStart(2, "0")} / {String(stories.length).padStart(2, "0")}</span>
                <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial" className="h-11 w-11 rounded-full border border-obsidian/30 hover:border-ochre focus-visible:outline-2">←</button>
                <button type="button" onClick={() => move(1)} aria-label="Next testimonial" className="h-11 w-11 rounded-full border border-obsidian/30 hover:border-ochre focus-visible:outline-2">→</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
