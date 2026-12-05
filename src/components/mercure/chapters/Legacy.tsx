"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "../data";
import { clamp, smoothstep } from "../motion";

const milestones = [
  {
    year: "1972",
    title: "Where precision began.",
    description:
      "The Shankar Iron Foundry in Ajmer established a foundation in engineering, material knowledge, and the discipline of making.",
  },
  {
    year: "1993",
    title: "A deeper understanding of stone.",
    description:
      "With Shree Dee Pee Marbles and Granites in Kishangarh, the Group expanded into stone processing and natural materials.",
  },
  {
    year: "2002",
    title: "Engineering the possibilities.",
    description:
      "SDP Machines brought the Group's manufacturing and engineering experience into specialist stone-processing machinery.",
  },
  {
    year: "2023",
    title: "The story arrives home.",
    description:
      "Mercure Homes brings that heritage of precision and material expertise into furniture, interiors, and considered spaces.",
  },
] as const;

/**
 * The SDP Group Legacy — scrollable vertical timeline.
 * Desktop imagery and counters remain sticky while the timeline progresses.
 * The existing 4 scroll-driven counters and their media are preserved.
 */
export function Legacy() {
  const rootRef = useRef<HTMLElement>(null);
  const milestoneRefs = useRef<(HTMLLIElement | null)[]>([]);
  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const root = rootRef.current;
      if (!root) return;

      const viewport = window.innerHeight;
      const rect = root.getBoundingClientRect();
      const total = Math.max(1, rect.height - viewport);
      const progress = clamp(-rect.top / total);
      const position = progress * STATS.length;

      // Preserve the original smoothstep counting behaviour. The final
      // values remain visible when the visitor finishes the timeline.
      STATS.forEach((stat, index) => {
        const current = Math.round(
          stat.value * smoothstep(index, index + 0.75, position),
        );
        if (countRefs.current[index]) {
          countRefs.current[index]!.textContent = current.toLocaleString("en-IN");
        }
      });

      // Draw gold directly on the existing vertical timeline as the
      // reading line (42% of the viewport) moves through its milestones.
      const probe = viewport * 0.42;
      const track = timelineRef.current;
      if (track && progressRef.current) {
        const bounds = track.getBoundingClientRect();
        const fill = Math.max(0, Math.min(bounds.height, probe - bounds.top));
        progressRef.current.style.height = `${fill}px`;
      }

      let index = 0;
      milestoneRefs.current.forEach((milestone, i) => {
        if (!milestone) return;
        const bounds = milestone.getBoundingClientRect();
        if (bounds.top + bounds.height / 2 <= probe) index = i;
      });
      setActive((previous) => (previous === index ? previous : index));
    };

    const requestUpdate = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="legacy"
      ref={rootRef}
      data-chapter
      data-theme="light"
      className="marble relative z-40 bg-ivory text-obsidian"
    >
      <div className="mx-auto max-w-[1680px] px-6 pb-20 pt-16 md:px-12 lg:px-20 lg:pb-24 lg:pt-20">
        <div className="max-w-4xl">
          <p className="type-eyebrow">05 — The SDP Group Legacy</p>
          <h2 className="mt-3 flex flex-col gap-1 text-obsidian">
            <span className="block font-display text-[clamp(29px,3.43vw,55px)] leading-[1.13] tracking-[-0.05em]">
              Fifty years of precision,
            </span>
            <span className="block font-accent text-[clamp(29px,3.43vw,55px)] italic leading-[1.13] tracking-[-0.04em] text-bronze">
              now shaping homes.
            </span>
          </h2>
          <p className="type-body mt-4 max-w-2xl text-obsidian/70">
            Mercure Homes is the residential house of the SDP Group — a family
            of engineers, machine makers and material specialists. That
            discipline lives in every joint, every finish, every detail.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-[5vw]">
          {/* Left: real vertically scrolling milestone timeline */}
          <ol ref={timelineRef} className="relative ml-2 pl-8 [--timeline-indent:2rem] md:pl-12 md:[--timeline-indent:3rem] lg:pl-14 lg:[--timeline-indent:3.5rem]">\n            <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-full w-[2px] bg-ochre/25" />
            <div
              ref={progressRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-[1] h-0 w-[2px] bg-ochre shadow-[0_0_10px_rgba(202,165,68,0.25)]"
            />

            {milestones.map((milestone, index) => (
              <li
                key={milestone.year}
                ref={(element) => {
                  milestoneRefs.current[index] = element;
                }}
                className="relative flex min-h-[44vh] flex-col justify-center border-b border-obsidian/10 py-8 last:border-0 last:pb-12 lg:min-h-[56vh] lg:last:pb-16"
              >
                <span
                  aria-hidden="true"
                  className={
                    "absolute z-[2] left-[calc(1px-var(--timeline-indent))] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ochre transition-colors duration-500 " +
                    (active >= index ? "bg-ochre" : "bg-ivory")
                  }
                />
                <p className="type-eyebrow text-bronze">
                  {String(index + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}
                </p>
                <p className="mt-3 font-accent text-[clamp(53px,6.24vw,82px)] leading-none text-bronze">
                  {milestone.year}
                </p>
                <h3 className="mt-3 max-w-xl font-display text-[clamp(24px,2.34vw,36px)] leading-[1.12] tracking-[-0.04em]">
                  {milestone.title}
                </h3>
                <p className="type-body mt-4 max-w-lg text-obsidian/70">
                  {milestone.description}
                </p>

                {/* On mobile, show the corresponding image in normal flow. */}
                <figure className="mt-9 lg:hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-alabaster">
                    <img
                      src={STATS[index].image}
                      alt={STATS[index].caption}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs text-obsidian/55">
                    {STATS[index].caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>

          {/* Right: sticky images and the original animated counters */}
          <aside className="self-stretch">
            <div className="lg:sticky lg:top-[12vh]">
              <div className="relative hidden h-[min(43vh,490px)] overflow-hidden bg-alabaster lg:block">
                {STATS.map((stat, index) => (
                  <div
                    key={stat.caption}
                    className={
                      "absolute inset-0 transition-[opacity,transform] duration-700 ease-out " +
                      (index === active
                        ? "z-10 scale-100 opacity-100"
                        : "pointer-events-none scale-[1.035] opacity-0")
                    }
                  >
                    <img
                      src={stat.image}
                      alt={stat.caption}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
                <div className="pointer-events-none absolute inset-0 z-20 ring-1 ring-inset ring-ochre/30" />
              </div>
              <p className="mt-3 hidden min-h-5 text-xs tracking-[0.06em] text-obsidian/60 lg:block">
                {STATS[active]?.caption}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-7 border-t border-ochre/35 pt-7 lg:mt-5">
                {STATS.map((stat, index) => (
                  <div key={stat.label}>
                    <p className="font-display text-[clamp(27px,2.5vw,41px)] leading-none text-obsidian">
                      <span ref={(element) => { countRefs.current[index] = element; }}>0</span>
                      <span className="text-ochre">{stat.suffix}</span>
                      {stat.unit && (
                        <span className="ml-2 text-[0.35em] tracking-[0.1em] text-obsidian/60">
                          {stat.unit}
                        </span>
                      )}
                    </p>
                    <p className="type-eyebrow mt-2 text-[0.58rem] text-bronze">{stat.label}</p>
                  </div>
                ))}
              </div>
              <a
                href="/sdp-group"
                className="mt-8 inline-flex w-fit border-b border-ochre pb-2 text-xs uppercase tracking-[.18em] text-bronze"
              >
                Discover the SDP Group ↗
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
