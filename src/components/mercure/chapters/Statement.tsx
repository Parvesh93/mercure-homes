import { useEffect, useRef } from "react";
import gsap from "gsap";
import { registerGsap, useSite } from "../motion";

const WORDS = "Considered into every detail. Your home is where the next story begins.".split(" ").map(w => ({ w }));

/** 02 — Brand Statement. Rises over the hero; words light up as you scroll. */
export function Statement() {
  const root = useRef<HTMLElement>(null);
  const { scrollTo } = useSite();

  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-word]",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: "[data-sentence]", start: "top 78%", end: "bottom 45%", scrub: 0.8 },
        },
      );
      gsap.fromTo(
        "[data-line]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-line]", start: "top 95%", end: "top 40%", scrub: 0.8 } },
      );
      gsap.fromTo(
        "[data-side]",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 60%", end: "top 10%", scrub: 0.8 } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="statement"
      ref={root}
      data-chapter
      data-theme="light"
      className="marble relative z-10 lg:-mt-[100vh] bg-ivory shadow-[0_-40px_80px_-20px_oklch(0.215_0_0/0.35)]"
    >
      <div className="mx-auto grid grid-cols-12 gap-x-6 px-6 pb-12 pt-20 md:px-12 lg:px-20 lg:pb-14 lg:pt-32">
        <div data-side className="col-span-12 mb-7 flex items-start justify-between lg:col-span-2 lg:mb-0 lg:flex-col">
          <p className="type-eyebrow">Mercure Homes</p>
        </div>
        <div className="col-span-12 lg:col-span-10">
          <h2 className="mb-5 max-w-[1200px] font-display text-[clamp(25px,3.1vw,47px)] font-normal leading-[1.22] tracking-[-0.01em] text-obsidian">Fifty years of precision, where Italian design meets Indian hands</h2>
          <p data-sentence className="max-w-[1200px] font-display text-[clamp(25px,3.1vw,47px)] font-normal leading-[1.22] tracking-[-0.01em] text-obsidian">
            {WORDS.map((x, i) => (
              <span key={i}>
                <span data-word>
                  {x.w}
                </span>{" "}
              </span>
            ))}
          </p>
          <div className="mt-8 flex flex-col items-start gap-7 md:mt-12">
            <p data-side className="w-full max-w-[1050px] text-[clamp(0.95rem,1.05vw,1.06rem)] leading-[1.8] text-obsidian/70">
              Mercure Homes is a luxury interior atelier in Bengaluru, India, specialising in custom furniture and decorative lighting. The same care carries through the whole home: exotic natural stone floors, modular kitchens and wardrobes, doors and windows, and soft furnishings, each personalised to its owner. The atelier is part of the SDP Group, whose companies have worked in stone and precision manufacturing since 1972.
            </p>
            <div data-side className="flex items-start">
              <button onClick={() => scrollTo("/about")} className="group inline-flex items-center gap-3 type-small uppercase tracking-[0.16em] text-obsidian">
                <span className="link-underline">Read our story</span>
                <span className="text-ochre transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Center the credentials against the full section, not only the 10-column text area. */}
      <p className="mx-auto mb-8 flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 px-6 text-center text-[clamp(10px,1.1vw,14px)] font-semibold uppercase tracking-[.08em] text-bronze sm:gap-x-5 sm:tracking-[.14em]">
        <span>In-house</span><span aria-hidden="true" className="text-ochre">·</span>
        <span>Pan-India</span><span aria-hidden="true" className="text-ochre">·</span>
        <span>6–8 weeks</span>
      </p>
      {/* the gold line that curls into the wheel rim */}
      <div className="px-6 md:px-12 lg:px-20">
        <div data-line className="hairline-gold origin-left" />
      </div>
    </section>
  );
}

