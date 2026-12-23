import { useEffect, useRef, useState } from "react";
import { PROCESS } from "../data";
import { clamp, useMedia } from "../motion";
import { cn } from "@/lib/utils";

/** How we work. Pinned horizontal track; a gold line draws through six stages. */
export function Process() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(-1);
  const desktop = useMedia("(min-width: 1024px)");

  useEffect(() => {
    const onScroll = () => {
      const el = root.current;
      const tr = track.current;
      if (!el || !tr) return;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      // The pinned duration is section height minus one viewport. Using two
      // viewports here made the horizontal track finish halfway through the
      // scroll and left a long empty brown region before the next section.
      const span = r.height - vh;
      const p = clamp(-r.top / Math.max(1, span));
      if (desktop) {
        const max = tr.scrollWidth - window.innerWidth;
        tr.style.transform = `translate3d(${-p * max}px,0,0)`;
        if (line.current) line.current.style.transform = `scaleX(${p})`;
        setLit(Math.min(PROCESS.length - 1, Math.floor(p * PROCESS.length + 0.15)));
      } else {
        tr.style.transform = "";
        const rr = tr.getBoundingClientRect();
        const q = clamp((vh * 0.6 - rr.top) / rr.height);
        if (line.current) line.current.style.transform = `scaleY(${q})`;
        setLit(Math.floor(q * PROCESS.length + 0.1) - 1);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [desktop]);

  return (
    <section
      id="process"
      ref={root}
      data-chapter
      data-theme="dark"
      className={cn("relative z-50 bg-walnut text-ivory", desktop && "h-[175svh]")}
    >
      <div className={cn("overflow-hidden", desktop && "sticky top-0 h-[100svh]")}>
        <div className="grain pointer-events-none absolute inset-0 overflow-hidden" />
        <div className="relative mx-auto max-w-[1680px] px-6 pt-14 md:px-12 lg:pt-[clamp(60px,8vh,105px)] lg:px-20">
          <p className="type-eyebrow">06 — Our Process</p>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(1.7rem,3.4vw,3.2rem)] leading-[1.08] text-ivory">
            Six steps from <span className="font-display not-italic text-ochre">first conversation to handover.</span>
          </h2>
        </div>

        <p className="relative z-10 mx-6 mt-4 max-w-2xl text-[14px] leading-relaxed text-ivory/75 md:mx-12 lg:mx-auto lg:w-[calc(100%-160px)] lg:max-w-[1520px]">Our standard lead time is 6–8 weeks, and the relationship continues after handover.</p>
        <a href="/process" className="relative z-10 ml-6 mt-7 inline-block border-b border-ochre pb-2 text-xs uppercase tracking-[.15em] text-ivory md:ml-12 lg:ml-20">See how we work ↗</a>
        <div className={cn("relative", desktop ? "mt-[clamp(40px,8vh,95px)]" : "mt-10 px-6 pb-16")}>
          <div ref={track} className={cn("relative will-change-transform", desktop ? "flex w-max items-start pl-20 pr-[20vw]" : "flex flex-col gap-10 pl-10")}>
            {/* the connecting line */}
            <div className={cn("pointer-events-none absolute bg-ivory/15", desktop ? "left-20 right-[20vw] top-[9px] h-px" : "bottom-0 left-[9px] top-0 w-px")}>
              <div ref={line} className={cn("absolute inset-0 bg-ochre", desktop ? "origin-left" : "origin-top")} style={{ transform: "scale(0)" }} />
            </div>
            {PROCESS.map((s, i) => (
              <div key={s.name} className={cn("relative", desktop ? "w-[clamp(280px,30vw,450px)] pr-12" : "")}>
                <span
                  className={cn(
                    "absolute block h-[19px] w-[19px] rounded-full border transition-all duration-700",
                    desktop ? "left-0 top-0" : "-left-10 top-1",
                    i <= lit ? "border-ochre bg-ochre shadow-[0_0_24px_var(--ochre)]" : "border-ivory/30 bg-walnut",
                  )}
                />
                <div className={cn("transition-all duration-700", desktop ? "pt-14" : "", !desktop || i <= lit ? "opacity-100" : "opacity-35")}>
                  <p className="type-eyebrow text-[0.65rem]">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-[clamp(1.75rem,2.7vw,2.8rem)] leading-[1.12] text-ivory">{s.name}</h3>
                  <p className="mt-3 max-w-[310px] font-display text-[clamp(16px,1.5vw,21px)] leading-[1.5] not-italic text-ivory/75">{s.line}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
