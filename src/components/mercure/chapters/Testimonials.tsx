"use client";
import Link from "next/link";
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
 return <section id="testimonials" data-chapter data-theme="light" aria-label="Client stories" className="relative z-[60] bg-alabaster py-16 text-obsidian md:py-20">
   <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
     <p className="type-eyebrow text-bronze">Client stories</p>
     <h2 className="mt-4 font-display text-[clamp(30px,3vw,47px)]">What our clients say</h2>
     <div className="mt-9 grid gap-5 md:grid-cols-3">
       {[0,1,2].map((i)=>{
         const story=approved[i];
         return <article key={i} className="border-t border-ochre/40 pt-5">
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
   </div>
 </section>;
}
