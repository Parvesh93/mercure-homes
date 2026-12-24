import { SITE_IMAGES } from "../siteImages";
import { useEffect, useRef } from "react";
import gsap from "gsap";
const closing = SITE_IMAGES.experiencePhotos[1];
import { CONTACT } from "../data";
import { BrandFooter } from "./BrandFooter";
import { registerGsap, useSite } from "../motion";

/** 08 — Begin Your Project + footer. */
export function Begin() {
  const { setEnquiryOpen, setEnquirySubject } = useSite();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-bg]", { scale: 1.25, yPercent: -8 }, { scale: 1, yPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: 0.8 } });
      gsap.fromTo("[data-mark]", { yPercent: 40 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom bottom", scrub: 0.8 } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="begin" ref={root} data-chapter data-theme="dark" className="relative z-[70] bg-obsidian text-ivory">
      <div className="relative flex min-h-[360px] items-center overflow-hidden md:min-h-[560px]">
        <img data-bg src={closing} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40 will-change-transform" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/50 to-obsidian" />
        <div className="relative mx-auto w-full max-w-[1100px] px-6 py-10 text-center md:px-12 md:py-20">
          <p className="type-eyebrow">Begin your project</p>
          <h2 className="mx-auto mt-4 max-w-5xl font-display text-[clamp(30px,3.5vw,54px)] leading-[1.08] tracking-[-.055em] text-ivory">
            Let's make something personal.
          </h2>
          <p className="type-body mx-auto mt-6 max-w-2xl text-ivory/80">
            Tell us about your home, or visit our 18,000 sq ft Experience Centre in Bengaluru to see the collections in person. We respond within 24 hours.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 md:mt-9 md:gap-4">
            <button
              onClick={() => setEnquiryOpen(true)}
              data-cursor="Begin"
              className="group inline-flex items-center gap-4 bg-ochre px-5 py-3.5 type-small md:px-9 md:py-5 uppercase tracking-[0.18em] text-obsidian transition-colors duration-300 hover:bg-ivory"
            >
              Begin your project
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
            <button type="button" onClick={() => { setEnquirySubject("Experience Centre visit"); setEnquiryOpen(true); }} className="inline-flex items-center gap-3 border border-ivory/30 px-5 py-3.5 type-small md:px-9 md:py-5 uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:border-ochre hover:text-ochre">Book a visit</button>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 border border-ivory/30 px-5 py-3.5 type-small md:px-9 md:py-5 uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:border-ochre hover:text-ochre"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <BrandFooter />
    </section>
  );
}
