"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { SITE_IMAGES } from "../siteImages";

export type ClientStory = {
  quote: string; name: string; locality: string; project: string;
  projectHref: string; thumbnail: string; approved: boolean;
};
/** Add only real, explicitly approved customer statements. */
export const CLIENT_STORIES: ClientStory[] = [];
const approved = CLIENT_STORIES.filter(s => s.approved && !!s.name && !!s.quote && s.quote.trim().split(/\s+/).length <= 40);
const previewPhotos = [SITE_IMAGES.shriyaamvita[0], SITE_IMAGES.helloBali[0], SITE_IMAGES.grandPavilion[0]];
export function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slideCount = previewPhotos.length;
  const updateActive = () => {
    const element = track.current;
    if (!element || window.matchMedia("(min-width: 768px)").matches) return;
    const left = element.getBoundingClientRect().left;
    const cards = Array.from(element.children);
    const nearest = cards.reduce((best, card, i) =>
      Math.abs(card.getBoundingClientRect().left - left) < Math.abs(cards[best].getBoundingClientRect().left - left) ? i : best, 0);
    setActive(nearest);
  };
  const goTo = (index: number) => {
    const element = track.current;
    const card = element?.children[index];
    if (!element || !card) return;
    const left = element.scrollLeft + card.getBoundingClientRect().left - element.getBoundingClientRect().left;
    element.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return <section id="testimonials" data-chapter data-theme="light" aria-label="Client stories" className="relative z-[60] bg-alabaster py-16 text-obsidian md:py-20">
   <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
     <p className="type-eyebrow text-bronze">Client stories</p>
     <h2 className="mt-4 font-display text-[clamp(30px,3vw,47px)]">What our clients say</h2>
     <div ref={track} onScroll={updateActive} data-lenis-prevent className="mh-testimonial-track relative mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] md:mt-9 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:snap-none" aria-label="Client story slides">
       {previewPhotos.map((_,i)=>{
         const story=approved[i];
         return <article key={i} aria-label={"Client story "+(i+1)+" of "+slideCount} className="w-full min-w-0 shrink-0 snap-start border-t border-ochre/40 pt-5 md:w-auto">
           <img src={story?.thumbnail || previewPhotos[i]} alt={story?.project ? story.project+" interior" : "Mercure Homes completed project"} loading="lazy" className="aspect-[4/3] w-full object-cover" />
           {story ? <>
             <blockquote className="mt-6 font-display text-[clamp(18px,1.8vw,26px)] leading-relaxed">“{story.quote}”</blockquote>
             <p className="mt-5 text-sm text-walnut/80">{story.name} · {story.locality}</p>
             <Link href={story.projectHref} className="mt-3 inline-block text-xs uppercase tracking-[.1em] text-bronze underline underline-offset-4">{story.project} →</Link>
           </> : <>
             <p className="mt-6 font-display text-xl">A story in the making.</p>
             <p className="mt-3 text-sm leading-relaxed text-walnut/70">Client testimonial pending approval.</p>
           </>}
         </article>;
       })}
     </div>
     <div className="mt-6 flex items-center justify-center gap-5 md:hidden" aria-label="Testimonial carousel controls">
       <button type="button" onClick={() => goTo((active + slideCount - 1) % slideCount)} aria-label="Previous testimonial" className="flex h-11 w-11 items-center justify-center rounded-full border border-ochre/70 text-lg transition-colors hover:bg-ochre focus-visible:outline-2 focus-visible:outline-ochre">←</button>
       <div className="flex items-center gap-2" aria-label="Select a testimonial">
         {previewPhotos.map((_, i) => <button key={i} type="button" onClick={() => goTo(i)} aria-label={"Go to testimonial "+(i+1)} aria-current={active === i ? "true" : undefined} className="flex h-10 w-7 items-center justify-center focus-visible:outline-2 focus-visible:outline-ochre"><span aria-hidden="true" className={"h-2.5 w-2.5 rounded-full border border-bronze transition-colors "+(active === i ? "bg-bronze" : "bg-transparent")}/></button>)}
       </div>
       <button type="button" onClick={() => goTo((active + 1) % slideCount)} aria-label="Next testimonial" className="flex h-11 w-11 items-center justify-center rounded-full border border-ochre/70 text-lg transition-colors hover:bg-ochre focus-visible:outline-2 focus-visible:outline-ochre">→</button>
     </div>
     <p className="sr-only md:hidden" aria-live="polite">Testimonial {active + 1} of {slideCount}</p>
   </div>
 </section>;
}
