"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerGsap, smoothstep } from "../motion";
import { STATS } from "../data";

const milestones = [
  { year: "1972", title: "Where precision began.", description: "The Shankar Iron Foundry in Ajmer established a foundation in engineering, material knowledge, and the discipline of making." },
  { year: "1993", title: "A deeper understanding of stone.", description: "With Shree Dee Pee Marbles and Granites in Kishangarh, the Group expanded into stone processing and natural materials." },
  { year: "2002", title: "Engineering the possibilities.", description: "SDP Machines brought the Group's manufacturing and engineering experience into specialist stone-processing machinery." },
  { year: "2023", title: "The story arrives home.", description: "Mercure Homes brings that heritage of precision and material expertise into furniture, interiors, and considered spaces." },
] as const;

export function Legacy() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  useEffect(() => {
    registerGsap();
    const root = rootRef.current;
    if (!root) return;
    const update = (p: number) => {
      if (lineRef.current) lineRef.current.style.width = (p * 100) + "%";
      const index = Math.min(milestones.length - 1, Math.floor(p * milestones.length));
      setActive(previous => previous === index ? previous : index);
      STATS.forEach((item, i) => {
        const node = numberRefs.current[i];
        if (node) node.textContent = Math.round(item.value * smoothstep(i / STATS.length, (i + 1) / STATS.length, p)).toLocaleString("en-IN");
      });
    };
    if (window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches) {
      update(1);
      setActive(0);
      if (lineRef.current) lineRef.current.style.width = "0%";
      return;
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: "bottom bottom",
        end: () => "+=" + Math.round(window.innerHeight * (window.innerWidth < 768 ? 1.1 : 1.5)),
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: self => update(self.progress),
      });
    }, root);
    update(0);
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => { window.clearTimeout(refresh); ctx.revert(); };
  }, []);

  const milestone = milestones[active];
  const stat = STATS[active];

  return (
    <section id="legacy" ref={rootRef} data-chapter data-theme="light" className="marble relative z-40 bg-ivory text-obsidian">
      <div className="mx-auto max-w-[1680px] px-6 pb-7 pt-12 md:px-12 lg:px-20 lg:pb-9 lg:pt-14">
        <div className="grid gap-3 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14">
          <div><p className="type-eyebrow">The SDP Group</p>
          <h2 className="mt-3 flex flex-col gap-1 text-obsidian">
            <span className="block font-display text-[clamp(25px,3.43vw,55px)] leading-[1.13] tracking-[-0.05em]">Backed by the SDP Group,</span>
            <span className="block font-accent text-[clamp(26px,2.8vw,46px)] italic leading-[1.13] tracking-[-0.04em] text-bronze">in stone and manufacturing since 1972.</span>
          </h2>
          </div>
          <p className="max-w-[560px] text-[14px] leading-[1.6] text-obsidian/70 lg:pb-1">
            Mercure Homes is the interiors house of the SDP Group, built on more than fifty years in stone and steel. The story began in 1972, with an iron foundry in Ajmer. Today SDP Machines is South Asia's leading manufacturer of stone-processing machinery. SDP Stones sources exotic marble and quartz from across the world, selected slab by slab. Mercure inherits both, the stone and the precision to shape it, and brings them to every interior it creates.
          </p>
        </div>

        <div className="mt-6 lg:mt-7" aria-label="SDP Group history">
          <div className="w-full pb-1" role="group" aria-label="Scroll to explore the timeline">
            <div className="relative grid grid-cols-4 pt-3">
              <div aria-hidden="true" className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[18px] h-[3px] rounded-full bg-bronze/20"><div ref={lineRef} className="h-full w-0 rounded-full bg-ochre shadow-[0_0_9px_rgba(202,165,68,0.45)]" /></div>
              {milestones.map((item, index) => (
                <button type="button" key={item.year} onClick={() => { if (window.matchMedia("(max-width: 767px)").matches) setActive(index); }} aria-current={index === active ? "step" : undefined} aria-label={`View ${item.year} milestone`} className="group relative flex min-h-[72px] flex-col items-center px-1 text-center md:px-3"
                >
                  <span aria-hidden="true" className={"relative z-10 block h-[13px] w-[13px] rounded-full border-2 border-ochre transition-[background-color,transform] duration-300 " + (index <= active ? "scale-125 bg-ochre shadow-[0_0_0_3px_rgba(202,165,68,0.14)]" : "bg-ivory")} />
                  <span className={"mt-4 font-accent text-[clamp(18px,2.4vw,38px)] leading-none transition-colors " + (index === active ? "text-bronze" : "text-obsidian/55")}>{item.year}</span>
                  <span className={"mt-2 font-display text-[12px] leading-snug transition-colors md:text-[13px] " + (index === active ? "text-obsidian" : "text-obsidian/60")}>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-1 grid items-center gap-4 border-t border-ochre/35 pt-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8">
            <div aria-live="polite" className="lg:pr-5">
              <p className="type-eyebrow text-bronze">{String(active + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")} — {milestone.year}</p>
              <h3 className="mt-3 font-display text-[clamp(23px,2.25vw,34px)] leading-[1.2] tracking-[-0.035em]">{milestone.title}</h3>
              <p className="type-body mt-3 max-w-xl text-obsidian/70">{milestone.description}</p>
              <a href="/sdp-group" className="mt-6 inline-flex w-fit border-b border-ochre pb-2 text-xs uppercase tracking-[.16em] text-bronze">Discover the SDP Group ↗</a>
            </div>
            <figure className="min-w-0">
              <div className="h-[250px] w-full overflow-hidden bg-alabaster sm:h-[300px] lg:h-[320px]">
                <img key={stat.image} src={stat.image} alt={stat.caption} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-2 text-xs tracking-[.04em] text-obsidian/55">{stat.caption}</figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-4 border-t border-ochre/25 pt-3 sm:grid-cols-4">
          {STATS.map((item) => (
            <div key={item.label}>
              <p className="font-display text-[clamp(23px,2vw,32px)] leading-none">
                <span ref={(node) => { numberRefs.current[STATS.indexOf(item)] = node; }}>0</span><span className="text-ochre">{item.suffix}</span>
                {item.unit && <span className="ml-1 text-[.42em] text-obsidian/60">{item.unit}</span>}
              </p>
              <p className="type-eyebrow mt-2 text-[.58rem] text-bronze">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
