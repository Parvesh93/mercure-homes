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
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!section || !stage || !track) return;

    registerGsap();
    const media = gsap.matchMedia();

    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const getTravel = () => Math.max(0, track.scrollWidth - stage.clientWidth);
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            pin: true,
            start: "top top",
            end: () => "+=" + Math.max(window.innerHeight * (projects.length - 1) * 0.9, getTravel()),
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1)));
              setActive((old) => old === index ? old : index);
            },
          },
        });

        // Hold the first panel in place while the circular image opens.
        // Only start moving the horizontal track after the opening reveal.
        timeline.fromTo(
          track,
          { x: 0 },
          { x: () => -getTravel(), ease: "none", duration: 0.82 },
          0.18,
        );

        // Animate photographic depth within the same pinned timeline.
        // One scroll owner prevents nested triggers from fighting pinning.
        const cards = gsap.utils.toArray<HTMLElement>("[data-project-panel]");
        // A circular opening gives the first project a spatial, gallery-like
        // reveal before the horizontal narrative takes over.
        if (cards[0]) {
          const firstPhoto = cards[0].querySelector<HTMLElement>("[data-project-photo]");
          if (firstPhoto) {
            // Mask only the photograph, NEVER the complete article:
            // titles and descriptions must remain fully visible.
            timeline.fromTo(
              firstPhoto,
              { clipPath: "circle(28% at 50% 50%)" },
              { clipPath: "circle(150% at 50% 50%)", duration: 0.18, ease: "none" },
              0,
            );
          }
        }
        cards.forEach((card, index) => {
          const photo = card.querySelector<HTMLElement>("[data-project-photo]");
          if (!photo) return;
          gsap.set(photo, { scale: 1.055 });
          timeline.to(photo, {
            scale: 1,
            ease: "none",
            duration: 1 / (projects.length - 1),
          }, index / (projects.length - 1));
        });
      }, section);
      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  const filtered = filter === "All" ? projects : projects.filter((project) => project.category === filter);
  const categories = ["All", "Residential", "Hospitality", "Turnkey", "Experience Centre"];

  return (
    <div className="bg-[#FFF9F1] text-[#1A1A1A]">
      <section
        ref={sectionRef}
        className="relative isolate overflow-hidden"
        data-chapter
        data-theme="dark"
      >
        <div className="relative flex min-h-[86svh] items-end overflow-hidden bg-[#1A1A1A] pb-[11vh] pt-40 text-[#FFF9F1]">
          <img
            src="/lovable/assets/project-shriyaamvita.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/30 to-[#1A1A1A]/55" />
          <div className="relative z-10 mx-auto w-full max-w-[1680px] px-6 md:px-12 lg:px-20">
            <p className="text-[11px] font-semibold uppercase tracking-[.28em] text-[#CAA544]">Mercure Homes / Selected Projects</p>
            <h1 className="mt-9 max-w-[1150px] font-display text-[clamp(60px,9vw,154px)] leading-[.97] tracking-[-.07em]">
              Spaces of <span className="font-accent italic font-normal text-[#CAA544]">distinction.</span>
            </h1>
            <div className="mt-10 flex max-w-3xl flex-col justify-between gap-5 border-t border-white/30 pt-7 sm:flex-row sm:items-end">
              <p className="max-w-xl text-[15px] leading-[1.9] text-white/75">
                Every space begins with its own story. Explore a selection of residences, hospitality interiors and bespoke environments.
              </p>
              <a href="#project-journey" className="shrink-0 text-[10px] uppercase tracking-[.2em] text-[#CAA544]">Scroll to explore ↓</a>
            </div>
          </div>
        </div>

        <div id="project-journey" ref={stageRef} className="relative hidden h-[100svh] overflow-hidden bg-[#171715] text-[#FFF9F1] lg:block">
          <div ref={trackRef} className="flex h-full w-max will-change-transform">
            {projects.map((project, index) => (
              <article
                data-project-panel
                key={project.slug}
                className="relative flex h-full w-[100vw] shrink-0 items-end overflow-hidden pb-[10vh] pt-32"
                aria-label={project.name}
              >
                <div data-project-photo className="absolute inset-0 will-change-transform">
                  <img src={project.image} alt={project.name} className="h-full w-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-black/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
                <div data-project-copy className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-12 items-end gap-10 px-12 lg:px-20">
                  <div className="col-span-7">
                    <p className="text-[10px] uppercase tracking-[.26em] text-[#CAA544]">{number(index)} / {number(projects.length)} · {project.location}</p>
                    <p className="mt-9 font-accent text-[clamp(30px,4vw,68px)] italic leading-none text-[#CAA544]">{project.category}</p>
                    <h2 className="mt-2 max-w-[850px] font-display text-[clamp(52px,6.5vw,110px)] leading-[1.05] tracking-[-.065em]">{project.name}</h2>
                  </div>
                  <div className="col-span-5 max-w-lg">
                    <p className="text-[15px] leading-[1.85] text-white/80">{project.description}</p>
                    <div className="mt-8 flex justify-between gap-6 border-t border-white/35 pt-5 text-[11px] uppercase tracking-[.12em] text-white/70">
                      <span>{project.size}</span><span>{project.scope}</span>
                    </div>
                    <a href={"/projects/" + project.slug} className="mt-10 inline-flex items-center gap-8 border-b border-[#CAA544] pb-3 text-xs uppercase tracking-[.22em] text-white">Discover project <span className="text-[#CAA544]">↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="pointer-events-none absolute bottom-7 left-12 right-12 z-20 flex items-center gap-5 lg:left-20 lg:right-20">
            <span className="text-[10px] tracking-[.2em] text-[#CAA544]">{number(active)}</span>
            <div className="h-px flex-1 bg-white/25"><div className="h-full bg-[#CAA544] transition-[width] duration-300" style={{ width: ((active + 1) / projects.length * 100) + "%" }} /></div>
            <span className="text-[10px] tracking-[.2em] text-white/65">{number(projects.length)}</span>
          </div>
        </div>

        <section className="bg-[#FFF9F1] px-6 py-20 md:px-12 lg:hidden">
          <p className="text-[10px] uppercase tracking-[.24em] text-[#855B2B]">The portfolio</p>
          <div className="mt-10 space-y-16">
            {projects.map((project, index) => (
              <article key={project.slug}>
                <a href={"/projects/" + project.slug} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#EFE8D9]">
                    <img src={project.image} alt={project.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <span className="absolute bottom-5 left-5 text-[11px] uppercase tracking-[.17em] text-white">{number(index)} / {number(projects.length)}</span>
                  </div>
                  <p className="mt-7 text-[10px] uppercase tracking-[.18em] text-[#855B2B]">{project.category} · {project.location}</p>
                  <h2 className="mt-3 font-display text-[clamp(36px,7vw,66px)] leading-[1.07] tracking-[-.055em]">{project.name}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#462B16]/70">{project.description}</p>
                  <span className="mt-5 inline-block border-b border-[#CAA544] pb-2 text-[11px] uppercase tracking-[.15em]">Discover project ↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>
      </section>

      <section className="bg-[#FFF9F1] px-6 py-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-[1680px]">
          <div className="flex flex-col gap-6 border-b border-[#462B16]/20 pb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[.24em] text-[#855B2B]">Selected work</p>
              <h2 className="mt-6 font-accent text-[clamp(42px,5vw,82px)] italic leading-none">Explore the collection.</h2>
            </div>
            <nav className="flex flex-wrap gap-2" aria-label="Project filters">
              {categories.map((category) => (
                <button
                  key={category}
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
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE8D9]"><img src={project.image} alt={project.name} className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.05]" /></div>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <div><p className="text-[10px] uppercase tracking-[.13em] text-[#855B2B]">{project.location} · {project.category}</p><h3 className="mt-2 font-display text-2xl">{project.name}</h3></div>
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
