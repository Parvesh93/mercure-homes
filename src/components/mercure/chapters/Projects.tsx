import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { PROJECTS, type Project } from "../data";
import { registerGsap } from "../motion";

/**
 * Projects
 * Desktop: each project scene remains sticky while its detail gallery
 * travels across the bottom; the incoming chapter overlaps the fixed scene.
 * Mobile: gallery is swipeable and never blocks the project description.
 */
export function Projects() {
  return (
    <section
      id="projects"
      data-chapter
      data-theme="dark"
      className="relative z-30 bg-obsidian text-ivory"
    >
      <div className="hairline-gold opacity-60" />
      <div className="mx-auto px-6 pb-9 pt-16 md:px-12 md:pb-16 md:pt-24 lg:px-20 lg:pb-16 lg:pt-28">
        <p className="type-eyebrow">04 — Featured Projects</p>
        <h2 className="mt-5 max-w-[1150px] text-ivory">
          <span className="block font-display text-[clamp(29px,4.29vw,76px)] leading-[1.1] tracking-[-0.055em]">
            Recent projects,
          </span>
          <span className="mt-1 block font-display text-[clamp(27px,4.21vw,74px)] font-normal leading-[1.13] tracking-[-0.04em] text-ochre">
            designed and made by Mercure Homes.
          </span>
        </h2>
      </div>
      {PROJECTS.map((project, index) => (
        <ProjectPanel key={project.slug} p={project} index={index} />
      ))}
    </section>
  );
}

function ProjectPanel({ p, index }: { p: Project; index: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [viewPhoto, setViewPhoto] = useState<number | null>(null);
  useEffect(() => {
    if (viewPhoto === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewPhoto(null);
      if (e.key === "ArrowRight") setViewPhoto(i => i === null ? null : (i + 1) % p.details.length);
      if (e.key === "ArrowLeft") setViewPhoto(i => i === null ? null : (i - 1 + p.details.length) % p.details.length);
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); };
  }, [viewPhoto, p.details.length]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    registerGsap();

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const frame = frameRef.current;
      const image = imageRef.current;
      const shade = shadeRef.current;
      const copy = copyRef.current;
      const strip = stripRef.current;
      if (!frame || !image || !shade || !copy || !strip) return;

      const ctx = gsap.context(() => {
        // Reveal the background as the project enters the viewport.
        gsap.fromTo(
          frame,
          { clipPath: "inset(8% 7% 8% 7%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 95%",
              end: "top 10%",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          },
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(image, { scale: 1.09 }, { scale: 1, duration: 1, ease: "none" }, 0)
          .fromTo(shade, { opacity: 0.72 }, { opacity: 1, duration: 0.35, ease: "none" }, 0)
          .fromTo(copy, { y: 24, opacity: 0.85 }, { y: 0, opacity: 1, duration: 0.2, ease: "power2.out" }, 0);

        // Complete the materials strip before the next project enters.
        // Each next panel overlaps by 100vh: it first appears when this
        // timeline reaches the final part of its sticky chapter.
        // "bottom 200%" finishes the gallery before that takeover begins.
        // Keep the first material aligned to the page gutter from the first
        // frame. Animate only leftwards as the user scrolls; the old 70vw
        // fromTo starting offset caused a visible snap on entry/refresh.
        gsap.set(strip, { x: 0 });
        gsap.to(strip, {
          x: () => -Math.max(0, strip.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom 200%",
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`relative isolate h-auto bg-obsidian lg:h-[330vh] ${index > 0 ? "lg:-mt-[100vh]" : ""}`}
      style={{ zIndex: index + 1 }}
    >
      <div className="relative min-h-[0] overflow-hidden lg:sticky lg:top-0 lg:h-[100svh]">
        <div ref={frameRef} className="absolute inset-0 overflow-hidden">
          <img
            ref={imageRef}
            src={p.image}
            alt={`${p.name}, ${p.location}`}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            width={1920}
            height={1080}
          />
          <div
            ref={shadeRef}
            className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/70 to-obsidian/50"
          />
        </div>

        {/* Content is confined to the upper part on desktop, leaving a
            dedicated bottom runway for the horizontal image gallery. */}
        <div className="relative z-10 mx-auto flex min-h-[550px] max-w-[1680px] flex-col px-6 pb-9 pt-20 md:px-12 lg:h-full lg:min-h-0 lg:pb-0 lg:pt-[clamp(105px,13vh,165px)] lg:px-20">
          <div ref={copyRef} className="grid gap-7 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-[clamp(24px,4vw,72px)]">
            <div className="min-w-0 max-w-[770px]">
              <p className="type-eyebrow">
                {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")} · {p.location}
              </p>
              <p className="mt-4 font-display text-[clamp(1.25rem,2vw,2rem)] font-normal leading-tight text-ochre">
                {p.accent}
              </p>
              <h3 className="mt-2 font-display text-[clamp(2.25rem,4.15vw,4.4rem)] uppercase leading-[1.02] tracking-[0.01em] text-white drop-shadow-[0_2px_15px_rgba(0,0,0,.65)]">
                {p.caps}
              </h3>
              <p className="mt-4 font-display text-[clamp(17px,1.5vw,23px)] tracking-[0.08em] text-white">{p.name}</p>
              <a href={"/projects/" + p.slug} className="relative z-30 mt-5 inline-flex w-fit items-center gap-3 border-b border-ochre/70 pb-2 text-xs uppercase tracking-[.16em] text-ivory hover:text-ochre">View project <span>↗</span></a>
            </div>

            <div className="min-w-0 self-start border-l border-ochre/50 bg-obsidian/75 px-5 py-6 backdrop-blur-sm lg:mt-7 lg:px-7 lg:py-7">
              <p className="max-w-[470px] text-[clamp(13px,1vw,16px)] leading-[1.75] text-white">{p.copy}</p>
              <div className="mt-5 flex flex-wrap items-center gap-7 border-t border-ochre/40 pt-4">
                <div>
                  <p className="font-display text-[clamp(1.3rem,1.8vw,1.9rem)] text-ivory">{p.sqft}</p>
                  <p className="type-eyebrow mt-1 text-[0.6rem]">Sq ft</p>
                </div>
                <div>
                  <p className="font-display text-[clamp(1.3rem,1.8vw,1.9rem)] text-ivory">In-house</p>
                  <p className="type-eyebrow mt-1 text-[0.6rem]">Every piece</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile: swipeable gallery, always visible and in normal flow. */}
          <div className="relative z-20 mt-7 w-full lg:hidden">
            <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:-mx-12 md:px-12">
              {p.details.map((detail, imageIndex) => (
                <figure key={detail.caption} className="w-[72vw] max-w-[340px] shrink-0 snap-center">
                  <button type="button" onClick={() => setViewPhoto(imageIndex)} aria-label={"Open "+p.name+" photograph "+(imageIndex+1)} className="block aspect-[4/3] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-ochre">
                    <img src={detail.src} alt={p.name+" project image "+(imageIndex+1)} loading="lazy" className="h-full w-full object-cover" />
                  </button>
                </figure>
              ))}
            </div>
            <p className="type-eyebrow mt-3 !text-ivory/70">Swipe to explore materials →</p>
          </div>
        </div>

        {/* Desktop gallery: separate image track sliding right-to-left,
            unobstructed by text and clipped to the project viewport. */}
        <div className="absolute inset-x-0 bottom-[3vh] z-20 hidden h-[clamp(130px,23vh,230px)] overflow-hidden lg:block">
          <div
            ref={stripRef}
            className="flex h-full w-max items-start gap-[clamp(16px,1.8vw,30px)] pl-[clamp(24px,4.5vw,80px)] pr-[clamp(24px,4.5vw,80px)] will-change-transform"
          >
            {p.details.map((detail, imageIndex) => (
              <figure key={detail.caption} className="w-[clamp(275px,26vw,440px)] shrink-0">
                <button type="button" onClick={() => setViewPhoto(imageIndex)} aria-label={"Open "+p.name+" photograph "+(imageIndex+1)} className="block h-[clamp(108px,19vh,190px)] w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-ochre">
                  <img src={detail.src} alt={p.name+" project image "+(imageIndex+1)} loading="lazy" className="h-full w-full object-cover" />
                </button>
              </figure>
            ))}
          </div>
        </div>
      </div>
      {viewPhoto !== null && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4" role="presentation"
           onMouseDown={e => { if (e.target === e.currentTarget) setViewPhoto(null); }}>
          <div role="dialog" aria-modal="true" aria-label={p.name+" gallery"} className="relative flex h-full w-full items-center justify-center">
            <button autoFocus onClick={() => setViewPhoto(null)} aria-label="Close gallery" className="absolute right-2 top-2 z-10 bg-black/70 px-4 py-3 text-xl text-white">×</button>
            <button onClick={() => setViewPhoto((viewPhoto-1+p.details.length)%p.details.length)} aria-label="Previous image" className="absolute left-2 z-10 bg-black/70 px-4 py-3 text-white">←</button>
            <img src={p.details[viewPhoto].src} alt={p.name+" project photo "+(viewPhoto+1)} className="max-h-[90svh] max-w-full object-contain" />
            <button onClick={() => setViewPhoto((viewPhoto+1)%p.details.length)} aria-label="Next image" className="absolute right-2 z-10 bg-black/70 px-4 py-3 text-white">→</button>
          </div>
        </div>, document.body)}
    </div>
  );
}
