"use client";

import { useState } from "react";
import { STATS } from "../data";

const milestones = [
  { year: "1972", title: "Where precision began.", description: "The Shankar Iron Foundry in Ajmer established a foundation in engineering, material knowledge, and the discipline of making." },
  { year: "1993", title: "A deeper understanding of stone.", description: "With Shree Dee Pee Marbles and Granites in Kishangarh, the Group expanded into stone processing and natural materials." },
  { year: "2002", title: "Engineering the possibilities.", description: "SDP Machines brought the Group's manufacturing and engineering experience into specialist stone-processing machinery." },
  { year: "2023", title: "The story arrives home.", description: "Mercure Homes brings that heritage of precision and material expertise into furniture, interiors, and considered spaces." },
] as const;

export function Legacy() {
  const [active, setActive] = useState(0);
  const milestone = milestones[active];
  const stat = STATS[active];

  return (
    <section id="legacy" data-chapter data-theme="light" className="marble relative z-40 bg-ivory text-obsidian">
      <div className="mx-auto max-w-[1680px] px-6 py-16 md:px-12 lg:px-20 lg:py-20">
        <div className="max-w-4xl">
          <p className="type-eyebrow">05 — The SDP Group Legacy</p>
          <h2 className="mt-3 flex flex-col gap-1 text-obsidian">
            <span className="block font-display text-[clamp(29px,3.43vw,55px)] leading-[1.13] tracking-[-0.05em]">Fifty years of precision,</span>
            <span className="block font-accent text-[clamp(29px,3.43vw,55px)] italic leading-[1.13] tracking-[-0.04em] text-bronze">now shaping homes.</span>
          </h2>
          <p className="type-body mt-4 max-w-2xl text-obsidian/70">
            Mercure Homes is the residential house of the SDP Group — a family of engineers,
            machine makers and material specialists. That discipline lives in every joint,
            every finish, every detail.
          </p>
        </div>

        <div className="mt-10" aria-label="SDP Group history">
          <div className="-mx-6 overflow-x-auto px-6 pb-3 md:mx-0 md:px-0" role="group" aria-label="Choose a year to explore">
            <div className="relative grid min-w-[600px] grid-cols-4 pt-4">
              <div aria-hidden="true" className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[22px] h-px bg-ochre/40" />
              {milestones.map((item, index) => (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={index === active}
                  aria-label={item.year + ": " + item.title}
                  className="group relative flex min-h-[94px] flex-col items-center px-3 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ochre"
                >
                  <span aria-hidden="true" className={"relative z-10 block h-[13px] w-[13px] rounded-full border-2 border-ochre transition-[background-color,transform] duration-300 " + (index === active ? "scale-125 bg-ochre" : "bg-ivory group-hover:bg-ochre/50")} />
                  <span className={"mt-4 font-accent text-[clamp(25px,2.4vw,38px)] leading-none transition-colors " + (index === active ? "text-bronze" : "text-obsidian/55")}>{item.year}</span>
                  <span className={"mt-2 font-display text-[12px] leading-snug transition-colors md:text-[13px] " + (index === active ? "text-obsidian" : "text-obsidian/60")}>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid items-center gap-6 border-t border-ochre/35 pt-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
            <div aria-live="polite" className="lg:pr-5">
              <p className="type-eyebrow text-bronze">{String(active + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")} — {milestone.year}</p>
              <h3 className="mt-3 font-display text-[clamp(23px,2.25vw,34px)] leading-[1.2] tracking-[-0.035em]">{milestone.title}</h3>
              <p className="type-body mt-3 max-w-xl text-obsidian/70">{milestone.description}</p>
              <a href="/sdp-group" className="mt-6 inline-flex w-fit border-b border-ochre pb-2 text-xs uppercase tracking-[.16em] text-bronze">Discover the SDP Group ↗</a>
            </div>
            <figure className="min-w-0">
              <div className="aspect-[16/8] max-h-[290px] overflow-hidden bg-alabaster">
                <img key={stat.image} src={stat.image} alt={stat.caption} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-2 text-xs tracking-[.04em] text-obsidian/55">{stat.caption}</figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-5 border-t border-ochre/25 pt-5 sm:grid-cols-4">
          {STATS.map((item) => (
            <div key={item.label}>
              <p className="font-display text-[clamp(23px,2vw,32px)] leading-none">
                {item.value.toLocaleString("en-IN")}<span className="text-ochre">{item.suffix}</span>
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
