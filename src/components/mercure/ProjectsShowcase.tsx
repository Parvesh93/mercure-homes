"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { registerGsap } from "./motion";

type ShowcaseProject = {
  slug: string;
  name: string;
  category: string;
  location: string;
  scope: string;
  size: string;
  image: string;
  description: string;
};

const projects: ShowcaseProject[] = [
  {
    slug: "hello-bali",
    name: "Hello Bali",
    category: "Hospitality",
    location: "Tamil Nadu",
    scope: "Turnkey",
    size: "20,000 sq ft",
    image: "/lovable/assets/project-hello-bali.jpg",
    description: "A Bali-inspired sanctuary shaped around openness, warm materials, and a considered relationship with nature.",
  },
  {
    slug: "shriyaamvita",
    name: "Shriyaamvita",
    category: "Residential",
    location: "Kanakapura",
    scope: "Modular · Furniture · Lighting",
    size: "50,000 sq ft",
    image: "/lovable/assets/project-shriyaamvita.jpg",
    description: "A quiet dialogue between timeless sensibility and contemporary living, composed through material, proportion and light.",
  },
  {
    slug: "grand-pavilion",
    name: "The Grand Pavilion",
    category: "Turnkey",
    location: "Chandapura",
    scope: "Turnkey",
    size: "40,000 sq ft",
    // Awaiting final approved Grand Pavilion imagery.
    image: "/lovable/assets/legacy-experience.jpg",
    description: "Warm contemporary interiors, where every room is considered as its own chapter in a coherent architectural story.",
  },
  {
    slug: "model-flat-marketing-offices",
    name: "Model Flat & Marketing Offices",
    category: "Turnkey",
    location: "Bengaluru",
    scope: "Turnkey · Furniture · Styling",
    size: "Varies by unit",
    image: "/lovable/assets/legacy-experience.jpg",
    description: "Considered show spaces designed to communicate a way of living through architecture, furniture, and detail.",
  },
  {
    slug: "mercure-studio",
    name: "The Mercure Studio",
    category: "Experience Centre",
    location: "Bengaluru",
    scope: "Experience Centre",
    size: "18,000 sq ft",
    image: "/lovable/assets/legacy-experience.jpg",
    description: "The Bengaluru atelier and Experience Centre — a material expression of the Mercure point of view.",
  },
];

function number(index: number) {
  return String(index + 1).padStart(2, "0");
}


export default function ProjectsShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const frameSlotRef = useRef<HTMLDivElement>(null);
  const introTextRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    const intro = introRef.current;
    const frame = frameRef.current;
    const slot = frameSlotRef.current;
    const text = introTextRef.current;
    if (!stage || !track || !intro || !frame || !slot || !text) return;

    registerGsap();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        // One pinned timeline owns the entire sequence. The opening frame
        // grows to full screen before the gallery begins moving horizontally.
        const travel = () => Math.max(0, track.scrollWidth - stage.clientWidth);
        const introTime = 1.15;
        const slideTime = projects.length - 1;
        const totalTime = introTime + slideTime;

        gsap.set(track, { x: 0 });
        gsap.set(intro, { autoAlpha: 1 });
        // Position the animated photograph over an actual slot in the
        // centered content stack, so the title can never overlap the image.
        const initialFrame = () => {
          const bounds = slot.getBoundingClientRect();
          const host = stage.getBoundingClientRect();
          return {
            left: bounds.left - host.left,
            top: bounds.top - host.top,
            width: bounds.width,
            height: bounds.height,
          };
        };
        gsap.set(frame, { ...initialFrame(), xPercent: 0, yPercent: 0 });
        gsap.set(text, { autoAlpha: 1, y: 0 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => "+=" + Math.round(
              window.innerHeight * (1.35 + (projects.length - 1) * 0.95)
            ),
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: (trigger) => {
              const fraction = Math.max(
                0,
                Math.min(1, (trigger.progress * totalTime - introTime) / slideTime)
              );
              const next = Math.min(
                projects.length - 1,
                Math.round(fraction * (projects.length - 1))
              );
              setActive((previous) => previous === next ? previous : next);
            },
          },
        });

        // Phase 1: slow camera push into the architectural image.
        timeline
          .to(text, { autoAlpha: 0, y: -45, duration: 0.36, ease: "power2.in" }, 0.10)
          .to(
            frame,
            {
              left: 0,
              top: 0,
              width: "100%",
              height: "100%",
              ease: "power2.inOut",
              duration: 0.82,
            },
            0.20
          )
          // Reveal the matching first project scene under the opening image.
          .to(intro, { autoAlpha: 0, duration: 0.12, ease: "none" }, 1.03);

        // Phase 2: uninterrupted horizontal camera move controlled by wheel scroll.
        timeline.to(
          track,
          { x: () => -travel(), ease: "none", duration: slideTime },
          introTime
        );
      }, stage);
      return () => context.revert();
    });

    return () => mm.revert();
  }, []);

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);
  const categories = ["All", "Residential", "Hospitality", "Turnkey", "Experience Centre"];

  return (
    <div className="bg-[#FFF9F1] text-[#1A1A1A]">
      <section data-chapter data-theme="light" data-header-theme="light">
        {/* Desktop: one continuous pinned zoom -> horizontal sequence. */}
        <div
          id="project-journey"
          ref={stageRef}
          className="relative hidden h-[100svh] w-full overflow-hidden bg-[#1A1A1A] lg:block motion-reduce:lg:hidden"
        >
          <div ref={trackRef} className="relative flex h-full w-max will-change-transform">
            {projects.map((project, index) => (
              <article
                key={project.slug}
                data-project-panel
                className="relative flex h-full w-[100vw] shrink-0 items-end overflow-hidden pb-[12vh] pt-32 text-[#FFF9F1]"
                aria-label={project.name}
              >
                <div className="absolute inset-0">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#171715]/75 via-[#171715]/25 to-[#171715]/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171715]/75 via-transparent to-[#171715]/25" />
                <div className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-12 items-end gap-10 px-12 lg:px-20">
                  <div className="col-span-7 min-w-0">
                    <p className="text-[11px] uppercase tracking-[.25em] text-[#CAA544]">
                      {number(index)} / {number(projects.length)} · {project.location}
                    </p>
                    <p className="mt-7 font-accent text-[clamp(28px,3.7vw,63px)] italic leading-[1.15] text-[#CAA544]">
                      {project.category}
                    </p>
                    <h2 className="mt-3 max-w-[890px] font-display text-[clamp(48px,5.7vw,96px)] leading-[1.12] tracking-[-.055em]">
                      {project.name}
                    </h2>
                  </div>
                  <div className="col-span-5 max-w-lg pb-2">
                    <p className="text-[15px] leading-[1.85] text-white/85">{project.description}</p>
                    <div className="mt-7 flex flex-wrap justify-between gap-5 border-t border-white/35 pt-5 text-[11px] uppercase tracking-[.13em] text-white/75">
                      <span>{project.size}</span>
                      <span>{project.scope}</span>
                    </div>
                    <a
                      href={"/projects/" + project.slug}
                      className="mt-9 inline-flex items-center gap-8 border-b border-[#CAA544] pb-3 text-[11px] uppercase tracking-[.2em] text-white"
                    >
                      Discover project <span className="text-[#CAA544]">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Opening composition: white editorial space over the first project. */}
          <div
            ref={introRef}
            className="absolute inset-0 z-30 overflow-hidden bg-[#FFF9F1] text-[#1A1A1A]"
          >
            <div className="pointer-events-none absolute inset-0 bg-[url('/lovable/assets/detail-marble.jpg')] bg-cover bg-center opacity-[0.09]" />
            {/* The text and image now have separate rows in one centered stack. */}
            <div
              ref={introTextRef}
              className="pointer-events-none relative z-20 mx-auto flex h-full w-full max-w-[820px] flex-col items-center justify-center gap-[clamp(18px,3vh,32px)] px-6 pt-20 pb-8 text-center"
            >
              <div className="w-full shrink-0">
                <p className="text-[10px] uppercase tracking-[.24em] text-[#855B2B]">
                  Mercure Homes / Selected Projects
                </p>
                <h1 className="mt-3 font-display text-[clamp(42px,4.2vw,70px)] leading-[1.12] tracking-[-.055em]">
                  Designed to <span className="font-accent italic text-[#855B2B]">belong.</span>
                </h1>
              </div>
              <div
                ref={frameSlotRef}
                aria-hidden="true"
                className="w-full max-w-[550px] shrink-0 aspect-[16/9]"
              />
              <div className="w-full max-w-[550px] shrink-0 border-t border-[#855B2B]/35 pt-4 text-[14px] leading-[1.65] text-[#462B16]">
                <p>A collection of spaces shaped by materials, proportion and the way people live.</p>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[.19em] text-[#855B2B]">
                  Scroll to enter ↓
                </p>
              </div>
            </div>
            <div
              ref={frameRef}
              className="pointer-events-none absolute z-10 overflow-hidden bg-[#EFE8D9] will-change-[width,height,top,left]"
            >
              <img
                src={projects[0].image}
                alt=""
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-7 left-12 right-12 z-20 flex items-center gap-5 lg:left-20 lg:right-20">
            <span className="text-[10px] tracking-[.2em] text-[#CAA544]">{number(active)}</span>
            <div className="h-px flex-1 bg-white/25">
              <div
                className="h-full bg-[#CAA544] transition-[width] duration-300"
                style={{ width: ((active + 1) / projects.length * 100) + "%" }}
              />
            </div>
            <span className="text-[10px] tracking-[.2em] text-white/65">{number(projects.length)}</span>
          </div>
        </div>

        {/* Small screens & reduced-motion desktop: readable normal-flow version. */}
        <div className="bg-[#FFF9F1] px-6 pb-20 pt-40 md:px-12 lg:hidden motion-reduce:lg:block">
          <p className="text-[11px] uppercase tracking-[.22em] text-[#855B2B]">
            Mercure Homes / Selected Projects
          </p>
          <h1 className="mt-6 font-display text-[clamp(48px,9vw,86px)] leading-[1.12] tracking-[-.055em]">
            Designed to <span className="font-accent italic text-[#855B2B]">belong.</span>
          </h1>
          <p className="mt-7 max-w-xl text-[15px] leading-[1.8] text-[#462B16]/75">
            Explore residences, hospitality interiors and bespoke spaces, each shaped around its own story.
          </p>
          <div className="mt-12 space-y-16">
            {projects.map((project, index) => (
              <a key={project.slug} href={"/projects/" + project.slug} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EFE8D9]">
                  <img src={project.image} alt={project.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <p className="mt-6 text-[10px] uppercase tracking-[.17em] text-[#855B2B]">
                  {number(index)} / {number(projects.length)} · {project.category} · {project.location}
                </p>
                <h2 className="mt-3 font-display text-[clamp(34px,7vw,65px)] leading-[1.12] tracking-[-.055em]">{project.name}</h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#462B16]/70">{project.description}</p>
                <span className="mt-5 inline-block border-b border-[#CAA544] pb-2 text-[11px] uppercase tracking-[.15em]">Discover project ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFF9F1] px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1680px]">
          <div className="flex flex-col gap-6 border-b border-[#462B16]/20 pb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[.24em] text-[#855B2B]">Selected work</p>
              <h2 className="mt-6 font-accent text-[clamp(42px,5vw,82px)] italic leading-[1.12]">Explore the collection.</h2>
            </div>
            <nav className="flex flex-wrap gap-2" aria-label="Project filters">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={category === filter}
                  className={"border px-4 py-3 text-[10px] uppercase tracking-[.1em] transition-colors " + (category === filter ? "border-[#855B2B] bg-[#462B16] text-white" : "border-[#462B16]/20 hover:border-[#855B2B]")}
                >
                  {category}
                </button>
              ))}
            </nav>
          </div>
          <div className="mt-14 grid gap-9 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((project) => (
              <a key={project.slug} href={"/projects/" + project.slug} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE8D9]">
                  <img src={project.image} alt={project.name} className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]" />
                </div>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[.13em] text-[#855B2B]">{project.location} · {project.category}</p>
                    <h3 className="mt-2 font-display text-2xl">{project.name}</h3>
                  </div>
                  <span className="text-xl text-[#855B2B]">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
