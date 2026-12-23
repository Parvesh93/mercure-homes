"use client";
import { CASE_STUDIES } from "./clientBriefData";
import { useEnquire, HeroBrief, Section, InlineEnquiry, frame, eyebrow, prose, sectionTitle } from "./ClientBriefShared";
import { InnerLayout } from "./InnerPages";
import Link from "next/link";
export function CaseStudyBrief({slug}:{slug:string}) {
 const project=CASE_STUDIES[slug];
 const enquire=useEnquire();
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
   <nav aria-label="Breadcrumb" className="text-xs text-ivory/70"><Link href="/">Home</Link> <span>›</span> <Link href="/projects">Projects</Link> <span>›</span> {project.name}</nav>
   <p className="mt-5 text-xs uppercase tracking-[.13em] text-ivory/85">{project.facts}</p>
   <p aria-hidden="true" className="mt-5 font-accent text-2xl italic text-ochre md:text-3xl">{project.displayLine}</p>
  </HeroBrief>
  <button type="button" onClick={()=>enquire(project.formType)} className="fixed right-0 top-[46%] z-[65] border border-ochre bg-obsidian px-4 py-4 text-[11px] font-semibold uppercase tracking-[.15em] text-ivory shadow-lg hover:bg-walnut" aria-label={"Enquire about "+project.name}>Enquire</button>
  <Section title="The brief" kicker="01 — Project story" className="bg-ivory">
   <div className="grid gap-10 lg:grid-cols-[.6fr_.4fr]">
    <div className={prose+" max-w-[820px] space-y-7"}>{project.brief.map(p=><p key={p}>{p}</p>)}</div>
    <div className="flex min-h-[220px] items-center justify-center border border-ochre/25 bg-alabaster p-8 text-center text-sm text-walnut/55">Moodboard photography pending from client</div>
   </div>
  </Section>
  <Section title="Challenges and solutions" className="bg-alabaster">
   <div className={"grid gap-x-14 gap-y-10 "+(project.challenges.length>1?"md:grid-cols-2":"max-w-[900px]")}>
    {project.challenges.map(c=><article key={c.title} className="border-t border-ochre/50 pt-7"><h3 className="font-display text-2xl">{c.title}</h3><p className={prose+" mt-5"}>{c.copy}</p></article>)}
   </div>
  </Section>
  <Section title="Project details" className="bg-ivory">
   <dl className="max-w-[950px] divide-y divide-walnut/15">{project.details.map(([label,value])=><div key={label} className="grid gap-3 py-5 sm:grid-cols-[190px_1fr]"><dt className="text-sm font-semibold text-bronze">{label}</dt><dd className={prose}>{value}</dd></div>)}</dl>
  </Section>
  <Section title="Gallery" className="bg-alabaster">
   {project.gallery?.length ? (
    <div className="grid gap-5 sm:grid-cols-2">
      {project.gallery.map((image, index) => (
       <figure key={image} className={index % 5 === 0 ? "sm:col-span-2" : ""}>
         <img src={image} alt={project.name + " · Project photograph " + (index + 1)} loading="lazy" className={"w-full object-cover " + (index % 5 === 0 ? "aspect-[16/9]" : "aspect-[4/3]")} />
       </figure>
      ))}
    </div>
   ) : <p className={prose+" max-w-3xl"}>Project gallery photography pending from client.</p>}
  </Section>
  {project.quote&&<Section title="Client story" className="bg-ivory">
   <blockquote className="max-w-5xl font-accent text-[clamp(25px,3.5vw,52px)] italic leading-[1.28]">“{project.quote}”</blockquote>
   <p className="mt-7 text-sm text-walnut/65">— {project.attribution}</p>
  </Section>}
  <InlineEnquiry defaultType={project.formType} title={project.closeTitle} intro={project.closeLine} />
  <div className={frame+" flex flex-wrap gap-8 py-8 text-xs uppercase tracking-[.14em]"}>
   {project.secondary&&<Link href={project.secondary.href} className="border-b border-ochre pb-2">{project.secondary.label} →</Link>}
   <Link href="/projects" className="border-b border-ochre pb-2">Back to all projects →</Link>
  </div>
 </InnerLayout>;
}
