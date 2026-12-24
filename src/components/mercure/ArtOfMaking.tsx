"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { SITE_IMAGES } from "./siteImages";
import { registerGsap, useSite } from "./motion";
import { InnerLayout } from "./InnerPages";

const chapters = [
  {
    name: "Discover",
    number: "01",
    caption: "The first encounter",
    headline: "Every remarkable space begins with a conversation.",
    body: "Through a recommendation, a collaboration or a visit to our Bengaluru Experience Centre, your journey begins with discovering the way Mercure approaches design, materials and making.",
    image: SITE_IMAGES.experiencePhotos[0],
    alt: "Mercure Homes Experience Centre with curated furniture and lighting",
  },
  {
    name: "Understand",
    number: "02",
    caption: "Your world, understood",
    headline: "Before we draw, we listen.",
    body: "We learn how you live, what you value, and how the space should feel. Architecture, proportions, light and everyday rituals all inform the brief — because the most personal interiors begin with understanding.",
    image: SITE_IMAGES.experiencePhotos[4],
    alt: "Mercure Homes interiors and details at the Experience Centre",
  },
  {
    name: "Curate",
    number: "03",
    caption: "An edited palette",
    headline: "Materials tell the story.",
    body: "Stone, wood, metal, textile and light are brought together into a considered material language. Nothing is added simply for effect. Each selection supports the feeling we are creating together.",
    image: SITE_IMAGES.legacy.stones,
    alt: "Curated stone materials from the SDP Group",
  },
  {
    name: "Define",
    number: "04",
    caption: "The design takes shape",
    headline: "Every line has a reason.",
    body: "Ideas become coordinated drawings, defined finishes and precise specifications. With the direction and investment agreed, every detail is aligned before the work of making begins.",
    image: SITE_IMAGES.shriyaamvita[2],
    alt: "Carefully composed luxury interior by Mercure Homes",
  },
  {
    name: "Make",
    number: "05",
    caption: "Hands and precision",
    headline: "Thoughtful by design. Exacting by nature.",
    body: "Our in-house capabilities connect craftsmanship with precision manufacturing. Furniture, modular systems and considered details take shape through attentive production and thoughtful execution.",
    image: SITE_IMAGES.legacy.machines,
    alt: "Precision machinery from the Mercure Homes manufacturing legacy",
  },
  {
    name: "Deliver",
    number: "06",
    caption: "A space becomes yours",
    headline: "Designed to live beautifully.",
    body: "From final coordination to installation and handover, each element finds its place. What began as a conversation becomes a space composed around you — with a relationship that continues beyond delivery.",
    image: SITE_IMAGES.ivoryCourt[0],
    alt: "Completed bespoke luxury interior by Mercure Homes",
  },
] as const;

const frame = "mx-auto w-full max-w-[1680px] px-6 md:px-12 lg:px-20";

export default function ArtOfMaking() {
  const { scrollTo, setEnquiryOpen } = useSite();
  const runway = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    registerGsap();
    const section = runway.current;
    if (!section) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const trigger = gsap.to({}, {
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate(self) {
            const value = Math.min(1, Math.max(0, self.progress));
            const chapter = Math.min(chapters.length - 1, Math.floor(value * chapters.length));
            setActive(previous => previous === chapter ? previous : chapter);
            setProgress(value);
          },
          onEnter: () => setActive(0),
          onLeave: () => { setActive(chapters.length - 1); setProgress(1); },
          onEnterBack: () => setActive(chapters.length - 1),
        },
      });
      return () => { trigger.scrollTrigger?.kill(); trigger.kill(); };
    });
    return () => media.revert();
  }, []);

  const jumpTo = (index: number) => {
    const section = runway.current;
    if (!section) return;
    const distance = section.offsetHeight - window.innerHeight;
    const position = section.getBoundingClientRect().top + window.scrollY + Math.max(0, distance) * (index + 0.1) / chapters.length;
    scrollTo(position, { duration: 1.1 });
  };

  return (
    <InnerLayout showEndBand={false}>
      <section data-chapter data-theme="dark" data-header-theme="dark" className="relative flex min-h-[85svh] items-end overflow-hidden bg-obsidian text-ivory">
        <img src={SITE_IMAGES.grandPavilion[1]} alt="A completed Mercure Homes interior" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17130F]/90 via-[#17130F]/50 to-[#17130F]/15" />
        <div className={frame + " relative z-10 pb-16 pt-36 md:pb-24"}>
          <div className="flex flex-wrap items-center gap-5">
            <p className="text-[11px] font-semibold uppercase tracking-[.25em] text-ochre">Mercure Homes / Our Process</p>
            <span className="h-px w-12 bg-ochre/60" />
            <span className="text-xs tracking-[.12em] text-ivory/75">Concept 02 — Preview</span>
          </div>
          <h1 className="mt-8 max-w-[1100px] font-display text-[clamp(56px,8.4vw,148px)] leading-[.94] tracking-[-.07em]">The Art<br />of <span className="font-accent italic text-[#D3B56F]">Making.</span></h1>
          <p className="mt-9 max-w-xl text-[16px] leading-[1.85] text-ivory/80 md:text-lg">From the first conversation to the final detail, discover how a vision becomes a place to belong.</p>
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <a href="#making-journey" className="inline-flex items-center gap-4 border-b border-ochre pb-3 text-[11px] uppercase tracking-[.2em] text-ivory">Explore the journey <span className="text-ochre">↓</span></a>
            <Link href="/process" className="text-[11px] uppercase tracking-[.16em] text-ivory/70 underline decoration-ochre/60 underline-offset-8 hover:text-ivory">View original process ↗</Link>
          </div>
        </div>
        <span className="pointer-events-none absolute bottom-8 right-8 hidden text-[10px] uppercase tracking-[.24em] text-ivory/60 md:block">Scroll to discover / 06 chapters</span>
      </section>

      {/* Desktop: a single pinned-looking editorial spread, achieved with CSS sticky.
          Only the active photo and copy update. No GPU-heavy 3D or ScrollTrigger pins. */}
      <section id="making-journey" ref={runway} className="relative hidden bg-[#F7F2E8] lg:block motion-reduce:lg:hidden" style={{ height: "600svh" }}>
        <div data-theme="light" data-chapter className="sticky top-0 flex h-[100svh] min-h-[650px] w-full overflow-hidden">
          <div className="relative flex w-[48%] flex-col justify-between bg-[#F7F2E8] px-[clamp(40px,6vw,112px)] pb-[6vh] pt-[10vh] text-obsidian">
            <div>
              <div className="flex items-center justify-between gap-6">
                <p className="text-[10px] font-semibold uppercase tracking-[.23em] text-bronze">The Art of Making</p>
                <p className="font-display text-[17px] text-walnut/55"><span className="text-bronze">{chapters[active].number}</span> / 06</p>
              </div>
              <div className="mt-9 h-px w-full bg-[#B99B69]/35"><span className="block h-px bg-bronze transition-[width] duration-150" style={{ width: (progress * 100) + "%" }} /></div>
            </div>

            <div aria-live="polite" aria-atomic="true" className="relative flex min-h-[450px] flex-1 flex-col justify-center">
              {chapters.map((chapter, index) => (
                <div key={chapter.number} aria-hidden={index !== active} className={"absolute left-0 right-0 top-1/2 -translate-y-1/2 transition-all duration-700 ease-out " + (index === active ? "visible translate-x-0 opacity-100" : "invisible translate-x-5 opacity-0")}>
                  <p className="text-[11px] uppercase tracking-[.21em] text-bronze">{chapter.caption}</p>
                  <h2 className="mt-5 font-display text-[clamp(60px,6.2vw,108px)] leading-[.96] tracking-[-.07em]">{chapter.name}<span className="text-bronze">.</span></h2>
                  <h3 className="mt-8 max-w-[610px] font-display text-[clamp(24px,2.2vw,35px)] leading-[1.2] tracking-[-.035em] text-[#79562E]">{chapter.headline}</h3>
                  <p className="mt-6 max-w-[530px] text-[15px] leading-[1.85] text-walnut/75">{chapter.body}</p>
                </div>
              ))}
            </div>

            <div className="relative z-10">
              <div className="flex justify-between gap-2">
                {chapters.map((chapter, index) => (
                  <button key={chapter.number} type="button" onClick={() => jumpTo(index)} aria-label={"Jump to " + chapter.name} aria-current={index === active ? "step" : undefined} className="group min-w-0 flex-1 pb-3 text-left">
                    <span className={"mb-3 block h-[2px] transition-colors " + (index <= active ? "bg-bronze" : "bg-walnut/20 group-hover:bg-walnut/50")} />
                    <span className={"block text-[10px] uppercase tracking-[.08em] " + (index === active ? "text-bronze" : "text-walnut/50")}>{chapter.number}</span>
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[.17em] text-walnut/50">Scroll to follow the making</p>
            </div>
          </div>
          <div className="relative h-full w-[52%] overflow-hidden bg-[#251C15]">
            {chapters.map((chapter, index) => (
              <div key={chapter.number} className={"absolute inset-0 transition-opacity duration-700 " + (index === active ? "opacity-100" : "opacity-0")} aria-hidden={index !== active}>
                <img src={chapter.image} alt="" loading={index < 2 ? "eager" : "lazy"} className={"h-full w-full object-cover transition-transform duration-[1800ms] " + (index === active ? "scale-100" : "scale-105")} />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
            <div className="absolute bottom-9 left-9 right-9 flex items-end justify-between gap-4 text-ivory">
              <p className="max-w-sm text-[10px] uppercase tracking-[.19em] text-ivory/85">Mercure Homes / {chapters[active].caption}</p>
              <p className="font-display text-2xl">{chapters[active].number} <span className="text-ochre">/</span> 06</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile, reduced-motion and smaller viewports: the same six chapters in a
          readable, naturally scrolling editorial sequence with no pinned effects. */}
      <section data-theme="light" className="bg-[#F7F2E8] text-obsidian lg:hidden motion-reduce:lg:block">
        {chapters.map((chapter, index) => (
          <article key={chapter.number} className="border-b border-walnut/15 pb-14 pt-14">
            <div className={frame}>
              <div className="flex justify-between text-[11px] uppercase tracking-[.21em] text-bronze">
                <span>{chapter.number} / 06</span><span>{chapter.caption}</span>
              </div>
              <h2 className="mt-7 font-display text-[clamp(49px,12vw,82px)] leading-none tracking-[-.06em]">{chapter.name}<span className="text-bronze">.</span></h2>
              <h3 className="mt-5 font-display text-[clamp(22px,5.5vw,31px)] leading-tight text-[#79562E]">{chapter.headline}</h3>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.9] text-walnut/75">{chapter.body}</p>
            </div>
            <div className="mt-9 px-6 md:px-12">
              <img src={chapter.image} alt={chapter.alt} loading={index < 2 ? "eager" : "lazy"} className="aspect-[4/3] w-full object-cover" />
            </div>
          </article>
        ))}
      </section>

      <section data-chapter data-theme="dark" className="relative overflow-hidden bg-walnut py-24 text-ivory md:py-36">
        <div className={frame + " relative z-10"}>
          <p className="text-[11px] uppercase tracking-[.25em] text-ochre">The final detail is yours</p>
          <h2 className="mt-7 max-w-[1050px] font-display text-[clamp(44px,6.6vw,100px)] leading-[1.03] tracking-[-.055em]">Let's make something <span className="font-accent italic text-[#D3B56F]">personal.</span></h2>
          <p className="mt-8 max-w-xl text-[16px] leading-[1.85] text-ivory/75">Every home begins with a conversation. Tell us what you have in mind.</p>
          <div className="mt-10 flex flex-wrap gap-5">
            <button type="button" onClick={() => setEnquiryOpen(true)} className="bg-ochre px-8 py-4 text-[11px] font-semibold uppercase tracking-[.18em] text-obsidian transition-colors hover:bg-ivory">Begin your project ↗</button>
            <Link href="/process" className="border border-ivory/40 px-8 py-4 text-[11px] uppercase tracking-[.18em] text-ivory transition-colors hover:border-ochre">Compare original process ↗</Link>
          </div>
        </div>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-16 select-none font-display text-[clamp(250px,35vw,600px)] leading-none text-ivory/[.035]">M</span>
      </section>
    </InnerLayout>
  );
}
