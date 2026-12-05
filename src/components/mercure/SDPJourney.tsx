"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGsap, useSite } from "./motion";

type JourneyMilestone = readonly [string, string, string, string, string];
export function SDPJourney({ milestones }: { milestones: readonly JourneyMilestone[] }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const { scrollTo } = useSite();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    registerGsap();
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => "+=" + Math.round(window.innerHeight * (milestones.length - 1) * 0.73),
          pin: true,
          pinSpacing: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const index = Math.min(milestones.length - 1, Math.round(self.progress * (milestones.length - 1)));
            setActive(previous => previous === index ? previous : index);
          },
        });
        triggerRef.current = trigger;
      }, section);
      return () => {
        triggerRef.current = null;
        context.revert();
      };
    });
    return () => media.revert();
  }, [milestones.length]);

  const choose = (index: number) => {
    const trigger = triggerRef.current;
    if (trigger) {
      scrollTo(trigger.start + (trigger.end - trigger.start) * (index / (milestones.length - 1)), { duration: 1.15 });
    } else {
      setActive(index);
    }
  };
  const item = milestones[active];

  return (
    <section ref={sectionRef} data-chapter data-theme="dark" className="relative isolate overflow-hidden bg-obsidian text-ivory lg:min-h-[100svh]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_30%,rgba(133,91,43,0.14),transparent_58%)]" />
      <div className="relative mx-auto flex w-full max-w-[1680px] flex-col justify-center px-6 py-16 md:px-12 lg:min-h-[100svh] lg:px-20 lg:py-20">
        <div className="flex items-center justify-between gap-5 border-b border-ivory/15 pb-5">
          <p className="type-eyebrow">01 — Our journey</p>
          <p className="text-[10px] uppercase tracking-[.18em] text-ivory/45">1972 — 2023 · Six milestones</p>
        </div>

        <div className="mt-8 flex items-end justify-between gap-6 lg:mt-9">
          <div>
            <p className="text-[10px] uppercase tracking-[.2em] text-ochre">The story of SDP</p>
            <h2 className="mt-2 font-display text-[clamp(27px,3.1vw,46px)] leading-[1.1] tracking-[-.045em]">
              Built on <em className="font-accent text-ochre">precision.</em>
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-[13px] leading-relaxed text-ivory/55 lg:block">Scroll through the moments that shaped the Group.</p>
        </div>

        {/* On desktop the scroll position drives the active chapter, image and progress. */}
        <div className="mt-8 hidden items-stretch gap-10 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:gap-16">
          <div className="relative h-[clamp(280px,44vh,480px)] overflow-hidden bg-walnut">
            {milestones.map((milestone, index) => (
              <img key={milestone[0]} src={milestone[4]} alt="" loading="lazy"
                className={"absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(.22,1,.36,1)] " + (index === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0")} />
            ))}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6 text-[10px] uppercase tracking-[.18em] text-ivory/80">{item[2]}</div>
          </div>
          <div className="relative flex min-w-0 flex-col justify-center border-l border-ochre/30 pl-8 xl:pl-12" aria-live="polite">
            <span className="text-[11px] uppercase tracking-[.2em] text-ochre">{String(active + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}</span>
            <div key={item[0]} className="animate-[sdp-chapter-in_.6s_ease-out_both]">
              <p className="mt-4 font-accent text-[clamp(64px,7vw,112px)] leading-none text-ochre">{item[0]}</p>
              <h3 className="mt-5 font-display text-[clamp(24px,2.55vw,38px)] leading-[1.16] tracking-[-.045em]">{item[1]}</h3>
              <p className="mt-4 text-[10px] uppercase tracking-[.18em] text-ochre/80">{item[2]}</p>
              <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-ivory/70">{item[3]}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 hidden lg:block" aria-label="Journey milestone navigation">
          <div className="relative h-[3px] bg-ivory/15">
            <div className="absolute inset-y-0 left-0 bg-ochre" style={{ width: (progress * 100) + "%" }} />
          </div>
          <nav className="mt-4 grid grid-cols-6 gap-2" aria-label="Choose a milestone">
            {milestones.map((milestone, index) => (
              <button key={milestone[0]} type="button" onClick={() => choose(index)}
                aria-current={index === active ? "step" : undefined}
                className={"group text-left transition-colors " + (index === active ? "text-ochre" : "text-ivory/45 hover:text-ivory")}>
                <span className="block font-accent text-[clamp(20px,2vw,28px)]">{milestone[0]}</span>
                <span className="mt-1 block max-w-[150px] text-[10px] leading-snug">{milestone[1]}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Natural scrolling and readable cards on touch devices. */}
        <div className="mt-10 space-y-10 lg:hidden">
          {milestones.map((milestone, index) => (
            <article key={milestone[0]} className="border-t border-ochre/30 pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-accent text-[50px] leading-none text-ochre">{milestone[0]}</p>
                <span className="text-[10px] tracking-[.16em] text-ochre">{String(index + 1).padStart(2, "0")} / 06</span>
              </div>
              <h3 className="mt-3 font-display text-[clamp(23px,5vw,32px)] leading-tight">{milestone[1]}</h3>
              <p className="mt-2 text-[10px] uppercase tracking-[.18em] text-ochre/80">{milestone[2]}</p>
              <p className="mt-3 text-[14px] leading-[1.8] text-ivory/70">{milestone[3]}</p>
              <img src={milestone[4]} alt={milestone[1]} loading="lazy" className="mt-5 aspect-[16/10] w-full object-cover" />
            </article>
          ))}
        </div>
      </div>
      <style>{`@keyframes sdp-chapter-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </section>
  );
}
