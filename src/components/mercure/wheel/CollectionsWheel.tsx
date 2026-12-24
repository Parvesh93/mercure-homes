import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { COLLECTIONS } from "./collections";
import { registerGsap, useSite, useMedia } from "../motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const CollectionModel = dynamic(() => import("./CollectionModel"), { ssr: false });
const TOTAL = COLLECTIONS.length;

function wrap(index: number) {
  return (index % TOTAL + TOTAL) % TOTAL;
}

/**
 * The collection experience is intentionally self-contained:
 * the previously imported WheelGondola/geometry files are empty.
 * This version uses the original Lovable collection object + line assets.
 */
export function CollectionsWheel() {
  const { scrollTo } = useSite();
  const desktop = useMedia("(min-width: 1024px)");
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewerNear, setViewerNear] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rotatingWheelRef = useRef<HTMLDivElement>(null);
  const pinnedTimelineRef = useRef<ScrollTrigger | null>(null);
  const touchStart = useRef<number | null>(null);
  const current = COLLECTIONS[active];

  const select = useCallback((index: number) => {
    const target = wrap(index);
    // On desktop the scroll position owns the selection and rotation.
    const trigger = pinnedTimelineRef.current;
    if (trigger && window.matchMedia("(min-width: 1024px)").matches) {
      const progress = target / (TOTAL - 1);
      scrollTo(trigger.start + (trigger.end - trigger.start) * progress, { duration: 1 });
    } else {
      setActive(target);
    }
  }, [scrollTo]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // Start downloading only the first model once the initial page has loaded.
  // This lets the heavy Miraé asset warm the drei cache before visitors reach
  // Collections, without downloading all five GLBs or competing with the hero.
  useEffect(() => {
    let cancelled = false;
    const warmModel = () => {
      void import("./CollectionModel")
        .then(({ preloadCollectionModel }) => {
          if (!cancelled) preloadCollectionModel(COLLECTIONS[0].model);
        })
        .catch(() => { /* The viewer still has its own error boundary. */ });
    };
    const timeout = window.setTimeout(warmModel, 1200);
    return () => { cancelled = true; window.clearTimeout(timeout); };
  }, []);

  // Do not download large GLB assets while the visitor is still at the top of the page.
  // Render the WebGL viewer only when Collections is approaching the viewport.
  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") { setViewerNear(true); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setViewerNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "1000px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Pin the full collections section while normal page scrolling turns the wheel.
  // ScrollTrigger supplies the scroll distance and releases the section at the end.
  useEffect(() => {
    const section = sectionRef.current;
    const wheel = rotatingWheelRef.current;
    if (!section || !wheel) return;

    registerGsap();
    const matchMedia = gsap.matchMedia();

    matchMedia.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const animation = gsap.fromTo(
          wheel,
          { rotation: 0 },
          {
            rotation: -(TOTAL - 1) * (360 / TOTAL),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => "+=" + Math.round(window.innerHeight * (TOTAL - 1) * 0.85),
              scrub: 0.65,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (trigger) => {
                const index = Math.min(TOTAL - 1, Math.round(trigger.progress * (TOTAL - 1)));
                setActive((previous) => previous === index ? previous : index);
              },
            },
          }
        );

        pinnedTimelineRef.current = animation.scrollTrigger ?? null;
      }, section);

      return () => {
        pinnedTimelineRef.current = null;
        context.revert();
      };
    });

    // Reduced-motion users retain click navigation without being pinned.
    return () => {
      pinnedTimelineRef.current = null;
      matchMedia.revert();
    };
  }, []);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (!stageRef.current || document.activeElement !== stageRef.current) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        setActive((i) => wrap(i + 1));
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        setActive((i) => wrap(i - 1));
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const rotation = -active * (360 / TOTAL);
  // Keep the architectural guide circular and tilt only the inner orbit plane.
  // A steep X tilt flattens the ring; Z tilt raises its right side, matching the approved reference.
  const modeTransform = "rotateZ(-20deg) rotateX(65deg)";

  return (
    <section
      id="wheel"
      ref={sectionRef}
      data-chapter
      data-theme="light"
      className="mh-wheel-section relative z-20 isolate overflow-hidden bg-ivory lg:min-h-[100svh] text-obsidian"
      style={{ background: current.theme === "dark" ? "#f0e8dc" : "#fff9f1" }}
    >
      {/* Architectural backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.16]" style={{
        backgroundImage: "repeating-linear-gradient(125deg, transparent 0px, transparent 190px, rgba(133,91,43,.09) 191px, transparent 192px)"
      }} />
      <span aria-hidden="true" className="mh-wheel-ghost pointer-events-none absolute hidden lg:block left-1/2 top-[43%] w-full -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center font-display text-[clamp(54px,12vw,100px)] lg:text-[clamp(160px,13vw,240px)] font-light leading-none tracking-[-.085em] text-transparent" style={{ WebkitTextStroke: "1px rgba(70,43,22,.17)" }}>
        {current.word}
      </span>

      <div className="relative mx-auto flex max-w-[1920px] flex-col px-6 py-12 md:px-12 lg:block lg:min-h-[100svh] lg:px-[3.2vw] lg:pb-9 lg:pt-[105px]">
        {/* Top-left: same copy hierarchy as Lovable reference */}
        <div className="relative z-20 order-1 max-w-[520px]">
          <p className="type-eyebrow">Collections</p>
          <h2 className="mt-4 font-display text-[clamp(26px,2.5vw,38px)] font-normal leading-[1.12] tracking-[-.045em] text-obsidian">
            Five collections,<br />
            designed and made in-house.
          </h2>
          <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-obsidian/70">Lighting, furniture, kitchens and complete homes, each made to order for the space it is going into.</p>
        </div>

        {/* Collection position; orbit orientation is fixed by design. */}
        <div className="mh-wheel-settings absolute right-6 top-[92px] z-30 hidden text-right lg:block md:right-12 lg:right-[7.5vw]">
          <div className="font-display text-[35px] leading-none tracking-[-.05em]">
            {String(active + 1).padStart(2, "0")}
            <span className="ml-3 text-[13px] tracking-normal text-walnut/60">/ 05</span>
          </div>
        </div>

        {/* Desktop animated wheel */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="group"
          aria-label="Interactive collections wheel. Scroll, click or use arrow keys to change collections."
          className="mh-wheel-stage absolute left-1/2 top-[46%] z-10 hidden h-[min(61vw,660px)] w-[min(61vw,660px)] -translate-x-1/2 -translate-y-1/2 outline-none focus-visible:ring-2 focus-visible:ring-ochre lg:block"
          style={{ perspective: "1100px" }}
          onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const diff = touchStart.current - (event.changedTouches[0]?.clientX ?? touchStart.current);
            if (Math.abs(diff) > 40) select(active + (diff > 0 ? 1 : -1));
            touchStart.current = null;
          }}
        >

          <div
            className="absolute inset-[7%] transition-transform duration-[1000ms] ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ transform: modeTransform, transformStyle: "preserve-3d" }}
          >
            <div
              ref={rotatingWheelRef}
              className="absolute inset-0 will-change-transform"
            >
              {/* The orbit path and its markers share exactly the same SVG coordinates. */}
              <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
                <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(202,165,68,0.7)" strokeWidth="0.32" />
                {COLLECTIONS.map((_, index) => {
                  const angle = (index / TOTAL) * Math.PI * 2 - Math.PI / 2;
                  return <circle key={index} cx={50 + 49 * Math.cos(angle)} cy={50 + 49 * Math.sin(angle)} r="0.85" fill="#CAA544" />;
                })}
              </svg>
              {COLLECTIONS.map((collection, index) => {
                const theta = (index / TOTAL) * Math.PI * 2 - Math.PI / 2;
                const x = 50 + 49 * Math.cos(theta);
                const y = 50 + 49 * Math.sin(theta);
                return (
                  <div key={collection.id}>
                    <button
                      type="button"
                      aria-label={`Select ${collection.name}`}
                      aria-pressed={active === index}
                      onClick={() => select(index)}
                      className="group absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-ochre"
                      style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%, -50%) rotate(${-rotation}deg)` }}
                    >
                      <span className="sr-only">{collection.name}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active collection visual: slightly beneath ring, as in reference */}
        <div aria-live="polite" className="mh-wheel-active absolute bottom-[11vh] left-1/2 z-10 hidden h-[clamp(230px,32vh,350px)] w-[clamp(280px,33vw,455px)] -translate-x-1/2 lg:block">
          <div className="pointer-events-none absolute inset-[10%] rounded-full bg-ochre/[.10] blur-3xl" />
          {desktop && viewerNear && <CollectionModel model={current.model} label={current.name} className="relative drop-shadow-[0_20px_22px_rgba(70,43,22,.12)]" />}
        </div>

        {/* Active details anchored bottom left */}
        <div className="mh-wheel-details relative z-20 order-3 mt-5 max-w-[520px] lg:absolute lg:max-w-[430px] lg:bottom-[7.5vh] lg:left-[3.2vw] lg:mt-0">
          <h3 key={current.id} className="mh-wheel-name font-display text-[clamp(30px,3.28vw,55px)] leading-none tracking-[-.055em] text-obsidian">
            {current.name}
          </h3>
          <p className="mt-3 text-[12px] font-semibold uppercase tracking-[.17em] text-ochre">{current.kind}</p>
          <p className="mt-3 max-w-[420px] text-[15px] leading-[1.75] text-obsidian/65 lg:mt-5 lg:leading-[1.9]">{current.teaser}</p>
          <button type="button" onClick={() => scrollTo(current.href)} className="group mt-4 inline-flex items-center gap-5 text-[12px] lg:mt-5 font-semibold uppercase tracking-[.17em]">
            Explore {current.name} <span className="text-ochre transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* Mobile / tablet: wheel + object in a correctly sized flow layout */}
        <div className="relative z-10 order-2 mt-4 lg:hidden">
          <div className="relative isolate mx-auto aspect-square w-full max-w-[360px] overflow-hidden sm:max-w-[430px]" style={{ perspective: "900px" }}>
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[49%] -translate-y-1/2 select-none text-center font-display text-[clamp(35px,10vw,68px)] font-light leading-none tracking-[-.075em] text-transparent" style={{ WebkitTextStroke: "1px rgba(70,43,22,.14)" }}>{current.word}</span>
            <div className="absolute inset-[7%] transition-transform duration-700" style={{ transform: modeTransform }}>
              <div className="absolute inset-0 transition-transform duration-700" style={{ transform: `rotate(${rotation}deg)` }}>
                <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
                  <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(202,165,68,0.7)" strokeWidth="0.32" />
                  {COLLECTIONS.map((_, index) => {
                    const angle = (index / TOTAL) * Math.PI * 2 - Math.PI / 2;
                    return <circle key={index} cx={50 + 49 * Math.cos(angle)} cy={50 + 49 * Math.sin(angle)} r="0.85" fill="#CAA544" />;
                  })}
                </svg>
                {COLLECTIONS.map((c,i)=>{
                  const th=(i/TOTAL)*Math.PI*2-Math.PI/2;
                  return (
                    <button key={c.id} type="button" onClick={()=>select(i)} aria-label={`Select ${c.name}`}
                      className="group absolute z-10 flex h-[15%] w-[15%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-transparent focus-visible:ring-2 focus-visible:ring-ochre"
                      style={{left:`${50+49*Math.cos(th)}%`,top:`${50+49*Math.sin(th)}%`,transform:`translate(-50%,-50%) rotate(${-rotation}deg)`}}>
                      <span className="sr-only">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="absolute bottom-[0%] left-1/2 z-20 h-[72%] w-[78%] -translate-x-1/2">{!desktop && viewerNear && <CollectionModel model={current.model} label={current.name} />}</div>
          </div>
        </div>
        <div className="order-4 mt-7 flex items-center justify-center gap-6 lg:hidden" aria-label="Browse collections">
            <button onClick={()=>select(active-1)} type="button" aria-label="Previous collection" className="flex h-12 w-12 items-center justify-center rounded-full border border-ochre/60 text-lg">←</button>
            <span className="type-eyebrow">{String(active+1).padStart(2,"0")} / 05</span>
            <button onClick={()=>select(active+1)} type="button" aria-label="Next collection" className="flex h-12 w-12 items-center justify-center rounded-full border border-ochre/60 text-lg">→</button>
        </div>

        {/* Collection index on desktop */}
        <nav aria-label="Select a collection" className="absolute bottom-[7.5vh] right-[4.5vw] z-20 hidden w-[175px] space-y-3 lg:block">
          {COLLECTIONS.map((c,index)=>(
            <button key={c.id} type="button" onClick={()=>select(index)}
              aria-current={active===index?"true":undefined}
              className={`flex w-full items-center justify-end gap-3 text-right font-display text-[16px] transition-colors duration-300 ${active===index?"text-obsidian":"text-walnut/35 hover:text-walnut/70"}`}>
              <span className="text-[10px] tracking-[.16em] text-ochre">{String(index+1).padStart(2,"0")}</span>
              <span className="min-w-[80px]">{c.name}</span>
              <span className={`h-px bg-ochre transition-[width] duration-500 ${active===index?"w-10":"w-4"}`} />
            </button>
          ))}
        </nav>
        <div className="pointer-events-none absolute bottom-3 left-1/2 z-30 hidden w-[min(90vw,650px)] -translate-x-1/2 flex-col items-center gap-1 text-center lg:flex">
          <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-ochre/80">Made in-house. Designed around the way you live.</p>
          <p className="text-[10px] font-medium uppercase tracking-[.14em] text-walnut/65">Drag to rotate 360°</p>
        </div>
      </div>
      {!reducedMotion && <style>{`
        @keyframes mh-wheel-in { from { opacity: 0; transform: translateY(16px) scale(.94); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .mh-wheel-object { animation: mh-wheel-in .85s cubic-bezier(.22,1,.36,1) both; }
        .mh-wheel-name { animation: mh-wheel-in .55s cubic-bezier(.22,1,.36,1) both; }
      `}</style>}
    </section>
  );
}
