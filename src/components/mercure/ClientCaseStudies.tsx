"use client";
import { CASE_STUDIES } from "./clientBriefData";
import { HeroBrief, Section, InlineEnquiry, frame, eyebrow, prose, sectionTitle } from "./ClientBriefShared";
import { InnerLayout } from "./InnerPages";
import Link from "next/link";
import { PhotoGallery } from "./PhotoGallery";
export function CaseStudyBrief({slug}:{slug:string}) {
 const project=CASE_STUDIES[slug];
 if(!project)return <InnerLayout showEndBand={false}><div className={frame+" py-40"}><h1 className={sectionTitle}>Project not found</h1><Link href="/projects">All projects →</Link></div></InnerLayout>;
 const title=project.h1;
 const schema={
  "@context":"https://schema.org","@graph":[
   {"@type":"CreativeWork",name:title,description:project.outcome,creator:{"@type":"Organization",name:"Mercure Homes"},locationCreated:project.location,...(project.image?{image:new URL(project.image,"https://mercurehomes.com").href}:{})},
   {"@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"Home",item:"https://mercurehomes.com/"},
    {"@type":"ListItem",position:2,name:"Projects",item:"https://mercurehomes.com/projects"},
    {"@type":"ListItem",position:3,name:project.name,item:"https://mercurehomes.com/projects/"+slug}
   ]}
  ]
 };
 return <InnerLayout showEndBand={false}>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
  <HeroBrief eyebrowText={project.eyebrow} title={title} lead={project.outcome} image={project.image} alt={project.imageAlt}>
   <p className="mt-5 text-xs uppercase tracking-[.13em] text-ivory/85">{project.facts}</p>
   <p aria-hidden="true" className="mt-5 font-accent text-2xl italic text-ochre md:text-3xl">{project.displayLine}</p>
  </HeroBrief>
  <section data-chapter data-theme="light" className="bg-ivory py-16 md:py-24">
   <div className={frame+" grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-16"}>
    <div className="min-w-0">
     <p className={eyebrow}>Project story</p>
     <h2 className={sectionTitle+" mt-5"}>The brief</h2>
     <div className={prose+" mt-8 max-w-[820px] space-y-6 md:mt-10"}>
      {project.brief.map(p=><p key={p}>{p}</p>)}
     </div>
    </div>
    {project.gallery?.length ? <img src={project.gallery[Math.min(1,project.gallery.length-1)]} alt={project.name+" interior"} className="aspect-[5/4] w-full object-cover" loading="lazy"/> : null}
   </div>
  </section>
  {slug === "grand-pavilion-chandapura" && (
   <section data-chapter data-theme="dark" aria-labelledby="grand-pavilion-film-title" className="bg-obsidian py-16 text-ivory md:py-24">
    <div className={frame}>
     <div className="mb-8 flex flex-col gap-5 border-b border-ochre/30 pb-7 md:mb-10 md:flex-row md:items-end md:justify-between">
      <div>
       <p className="text-[11px] uppercase tracking-[0.22em] text-ochre">The Grand Pavilion · Film</p>
       <h2 id="grand-pavilion-film-title" className="mt-4 font-display text-[clamp(32px,4.5vw,64px)] leading-[1.1] tracking-[-0.04em]">A closer look inside.</h2>
      </div>
      <p className="max-w-[290px] text-sm leading-relaxed text-ivory/65">Explore the interiors, materials and details of The Grand Pavilion in motion.</p>
     </div>
     <video
      controls
      playsInline
      preload="none"
      poster={project.image}
      aria-label="The Grand Pavilion interior walkthrough film"
      className="aspect-video w-full bg-black object-contain"
     >
      <source src="/images/projects/The%20Grand%20Pavillion/gp-video.mp4" type="video/mp4" />
      Your browser does not support video playback.
     </video>
    </div>
   </section>
  )}
  <Section title="Challenges and solutions" className="bg-alabaster">
   <div className={"grid gap-x-14 gap-y-10 "+(project.challenges.length>1?"md:grid-cols-2":"max-w-[900px]")}>
    {project.challenges.map(c=><article key={c.title} className="border-t border-ochre/50 pt-7"><h3 className="font-display text-2xl">{c.title}</h3><p className={prose+" mt-5"}>{c.copy}</p></article>)}
   </div>
  </Section>
  <Section title="Project details" className="bg-ivory">
   <dl className="max-w-[950px] divide-y divide-walnut/15">{project.details.map(([label,value])=><div key={label} className="grid gap-3 py-5 sm:grid-cols-[190px_1fr]"><dt className="text-sm font-semibold text-bronze">{label}</dt><dd className={prose}>{value}</dd></div>)}</dl>
  </Section>
  <Section title="Gallery" className="bg-alabaster">
   {project.gallery?.length ? <PhotoGallery images={project.gallery} alt={project.name+" interiors"} /> : <p className={prose}>Approved project photographs pending.</p>}
  </Section>
  {project.quote&&(
   <section data-theme="light" className="bg-ivory py-16 md:py-24" aria-labelledby="project-client-story">
    <div className={frame}>
     <div className="border-t border-walnut/20 pt-8 md:pt-12">
      <p className={eyebrow}>In their words</p>
      <h2 id="project-client-story" className={sectionTitle+" mt-5 mb-10 md:mb-12"}>Client story</h2>
      <blockquote className="w-full font-display text-[clamp(21px,2.15vw,32px)] leading-[1.55] tracking-[-0.025em] text-obsidian">
       “{project.quote}”
      </blockquote>
      <p className="mt-8 border-l-2 border-ochre pl-5 text-sm tracking-[0.025em] text-walnut/70 md:mt-10">— {project.attribution}</p>
     </div>
    </div>
   </section>
  )}
  <InlineEnquiry defaultType={project.formType} title={project.closeTitle} intro={project.closeLine} />
  <div className={frame+" flex flex-wrap gap-8 py-8 text-xs uppercase tracking-[.14em]"}>
   {project.secondary&&<Link href={project.secondary.href} className="border-b border-ochre pb-2">{project.secondary.label} →</Link>}
   <Link href="/projects" className="border-b border-ochre pb-2">Back to all projects →</Link>
  </div>
 </InnerLayout>;
}
