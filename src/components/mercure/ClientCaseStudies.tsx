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
  {project.quote&&<Section title="Client story" className="bg-ivory">
   <blockquote className="mx-auto max-w-[760px] font-display text-[clamp(22px,2.6vw,38px)] not-italic leading-[1.45]">“{project.quote}”</blockquote>
   <p className="mx-auto mt-7 max-w-[760px] text-sm text-walnut/65">— {project.attribution}</p>
  </Section>}
  <InlineEnquiry defaultType={project.formType} title={project.closeTitle} intro={project.closeLine} />
  <div className={frame+" flex flex-wrap gap-8 py-8 text-xs uppercase tracking-[.14em]"}>
   {project.secondary&&<Link href={project.secondary.href} className="border-b border-ochre pb-2">{project.secondary.label} →</Link>}
   <Link href="/projects" className="border-b border-ochre pb-2">Back to all projects →</Link>
  </div>
 </InnerLayout>;
}
