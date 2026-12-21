"use client";
import Link from "next/link";
import { InnerLayout } from "./InnerPages";
import { Action, HeroBrief, Section, FAQ, Closing, frame, prose, eyebrow, sectionTitle, useEnquire } from "./ClientBriefShared";
const photo="/lovable/assets/legacy-experience.jpg";
const modularFaq:[string,string][]=[
 ["What makes a Mercure modular kitchen different from a standard one?","A Mercure modular kitchen is planned and made in-house by Mercure Homes, sized to the room rather than assembled from standard modules, and finished to match the furniture and lighting around it. Countertops can be cut from natural stone sourced through SDP Stones from 38+ countries."],
 ["How long does a modular kitchen or wardrobe take?","The standard lead time for Mercure Homes’ made-to-order units is 6–8 weeks."],
 ["What does a Mercure kitchen or wardrobe cost?","The cost depends entirely on the scope and design direction: the layout, materials and fittings you choose. Mercure Homes quotes once these are agreed, in the Define stage, before anything is made."],
 ["Can Mercure Homes make a walk-in wardrobe for my space?","Yes. A Mercure walk-in wardrobe is planned around what you own after a site visit, not built from a standard module stretched to fit."],
 ["Does Mercure Homes make kitchens and wardrobes outside Bangalore?","Yes. Mercure Homes is based in Bengaluru and delivers projects across India."]
];
const turnkeyFaq:[string,string][]=[
 ["What does a turnkey interior from Mercure Homes include?","Our service covers interior design, false ceilings, flooring, doors and windows, carpentry and panelling, painting, modular solutions, decorative lighting, loose furniture and soft furnishings. Civil work and MEP are handled separately."],
 ["How long does a turnkey project take?","A typical project takes approximately three months from design to execution, depending on its size and scope. Made-to-order furniture, lighting and modular units generally require 6–8 weeks."],
 ["Does Mercure Homes undertake projects outside Bangalore?","Yes. Based in Bengaluru, we undertake projects across India."],
 ["Can I see the materials and finished rooms before I commit?","Yes. The 18,000 sq ft Mercure Homes Experience Centre in Bengaluru shows kitchens, wardrobes, furniture, lighting and carpets as lived-in rooms, with every material within reach. It is open Monday to Saturday, 10 am–7 pm, and on Sundays by appointment."],
 ["How is a turnkey project priced?","The cost depends entirely on the project’s scope and design direction. Mercure Homes quotes each project once both are agreed, in the Define stage, before anything is made."]
];
const whatMake=[
 ["Island kitchens","built around a single slab of stone."],
 ["Handleless kitchens","clean, handle-free cabinetry that disappears into the architecture."],
 ["Walk-in wardrobes","planned around what you own."],
 ["Sliding wardrobes","slim profiles for rooms where every centimetre of floor counts."]
];
const finishes=[
 ["Carcass (the cabinet body)","the board and its grade"],
 ["Shutters","finish and profile, with handles or handleless"],
 ["Countertops","stone and edge profile. Natural marble and quartz through SDP Stones"],
 ["Hardware","hinges, drawer channels and lift systems"],
 ["Internal fittings","drawers, organisers, pull-outs and wardrobe accessories"],
 ["Lighting","lights inside units and under wall cabinets"]
];
const stages=[
 ["Discover","Your brief, budget and preferences"],["Understand","Site visit and assessment"],
 ["Curate","Layouts, concepts, material palettes"],["Define","Drawings, specifications, quotations"],
 ["Make","Built in-house while site work proceeds"],["Deliver","Installation, handover, warranty and aftercare"]
];
const services=[
 "Design","False Ceiling","Flooring","Doors & Windows","Carpentry & Panelling",
 "Paint Job","Modular","Decorative Lighting","Loose Furniture","Soft Furnishing"
];
export function ModularPage() {
 const enquire=useEnquire(); const preset="Kitchen or wardrobes (Modular Solutions)";
 return <InnerLayout showEndBand={false}>
  <HeroBrief eyebrowText="Modular Solutions · Kitchens and wardrobes" title="Luxury modular kitchens and wardrobes in Bangalore, made to measure"
   lead="Kitchens and wardrobes planned around your space and what you own, built in-house and finished with natural stone from the SDP Group." image={photo} alt="Mercure Homes interior, reference photography pending final kitchen image">
    <div className="flex flex-wrap gap-3"><Action onClick={()=>enquire(preset)}>Schedule a consultation</Action><Link href="/experience-centre" className="border border-ivory/40 px-7 py-4 text-xs uppercase tracking-[.15em]">Book a visit</Link></div>
  </HeroBrief>
  <Section title="What Mercure Modular Solutions are" className="bg-ivory">
   <p className={prose+" max-w-[850px]"}>Mercure Modular Solutions are kitchens and wardrobes designed and made in-house by Mercure Homes in Bengaluru. They are precision-engineered like modular units but planned like furniture.</p>
  </Section>
  <Section title="Kitchens and wardrobes made by Mercure" className="bg-alabaster">
   <div className="grid gap-6 md:grid-cols-2">{whatMake.map(([name,desc],i)=><article key={name} className="border-t border-ochre/50 bg-ivory p-7"><span className={eyebrow}>{String(i+1).padStart(2,"0")}</span><h3 className="mt-6 font-display text-3xl">{name}</h3><p className={prose+" mt-4"}>{desc}</p></article>)}</div>
  </Section>
  <Section title="Inside Mercure kitchens and wardrobes" className="bg-ivory"><p className={prose}>Project gallery photography pending from client.</p></Section>
  <Section title="Every layer chosen in person at the Experience Centre" className="bg-alabaster">
   <div className="grid gap-5 md:grid-cols-3">{finishes.map(([name,copy])=><article key={name} className="min-h-48 border-t border-ochre/50 bg-ivory p-7"><h3 className="font-display text-2xl">{name}</h3><p className={prose+" mt-4"}>{copy}</p></article>)}</div>
  </Section>
  <div className="border-y border-ochre/20 bg-ivory py-9"><div className={frame+" flex flex-wrap items-center justify-between gap-5"}><p className={prose}>Every Mercure project follows the same six core steps, with your sign-off at the end of each.</p><Link href="/process" className="border-b border-ochre pb-2 text-xs uppercase tracking-[.15em]">See the full process →</Link></div></div>
  <Section title="Projects with Mercure Modular Solutions" className="bg-ivory">
   <Link href="/projects/shriyaamvita-kanakapura" className="group block max-w-3xl">
    <img src="/lovable/assets/project-shriyaamvita.jpg" alt="Shriyaamvita residence, Kanakapura" className="aspect-[16/9] w-full object-cover" loading="lazy"/>
    <h3 className="mt-5 font-display text-2xl">Shriyaamvita, Kanakapura · 50,000 sq ft · Modular · Sculpt · Miraé →</h3>
   </Link>
   <div className="mt-8 flex flex-wrap gap-8 text-xs uppercase tracking-[.12em]"><Link href="/projects">See projects →</Link><Link href="/collections/turnkey-interiors">Planning the whole home? See Turnkey interiors →</Link></div>
  </Section>
  <FAQ items={modularFaq} title="Modular kitchens and wardrobes: common questions"/>
  <Closing title="Plan your kitchen or wardrobe" lead="Tell us about the space, or see kitchens and wardrobes in person at the Experience Centre. We respond within 24 hours." subject={preset}/>
 </InnerLayout>;
}
export function TurnkeyPage() {
 const enquire=useEnquire(); const preset="Complete home (Turnkey)";
 return <InnerLayout showEndBand={false}>
  <HeroBrief eyebrowText="Turnkey · Complete interiors" title="Turnkey interior design in Bangalore, from first sketch to handover"
    lead="One Mercure team designs, makes and installs your whole home." image={photo} alt="Mercure Homes finished interior, reference photography pending final turnkey image">
   <div className="flex flex-wrap gap-3"><Action onClick={()=>enquire(preset)}>Schedule a consultation</Action><a href="#turnkey-projects" className="border border-ivory/40 px-7 py-4 text-xs uppercase tracking-[.15em]">Explore projects</a></div>
  </HeroBrief>
  <Section title="One team. Every detail considered." className="bg-ivory">
   <p className={prose+" max-w-3xl"}>A turnkey interior from Mercure Homes is a complete home, designed and delivered by one team. With in-house furniture, lighting and modular manufacturing, alongside carefully selected materials, every element is considered as part of the whole.</p>
   <div className="mt-10 grid gap-5 md:grid-cols-3">{[
    ["In-house craftsmanship","Furniture, lighting and modular solutions made in-house."],
    ["Considered materials","A curated selection of materials, including natural stone through SDP Stones."],
    ["Experience Centre","Explore furniture, kitchens, wardrobes, lighting and finishes in person."]
   ].map(([name,copy])=><div key={name} className="border-t border-ochre/50 pt-6"><h3 className="font-display text-2xl">{name}</h3><p className={prose+" mt-4"}>{copy}</p></div>)}</div>
   <Link href="/sdp-group" className="mt-8 inline-block border-b border-ochre pb-2 text-xs uppercase tracking-[.15em]">Discover the SDP Group →</Link>
  </Section>
  <Section title="What a Mercure turnkey project includes" className="bg-alabaster">
   <div className="grid grid-cols-2 gap-3 md:grid-cols-5">{services.map((name,i)=>{const link=i===6?"/collections/modular-kitchens-wardrobes":i===7?"/collections?c=lighting":null;return <article key={name} className="relative flex aspect-[4/5] flex-col justify-between bg-walnut p-4 text-ivory md:p-5">
    <span className="text-2xl font-light text-ochre">{String(i+1).padStart(2,"0")}</span>
    <div>{[6,7,8].includes(i)&&<p className="mb-2 text-[10px] uppercase tracking-[.10em] text-ochre">Made in-house</p>}
    <h3 className="font-display text-[clamp(17px,1.75vw,24px)]">{name}</h3>
    {link&&<Link href={link} className="mt-3 inline-block text-xs underline">Explore →</Link>}
    {i===8&&<div className="mt-3 flex gap-3 text-xs"><Link href="/collections?c=sculpt" className="underline">Indoor</Link><Link href="/collections?c=terrain" className="underline">Outdoor</Link></div>}</div>
   </article>})}</div>
   <div className="mt-8 border-y border-ochre/40 py-6 text-sm leading-relaxed">Civil work and MEP are handled by your contractor or Mercure’s trusted partners. Mercure begins once they are complete, from flooring onwards.</div>
  </Section>
  <Section id="turnkey-projects" title="Inside our turnkey homes" className="bg-ivory">
   <div className="grid gap-6 md:grid-cols-2">
    {[["Hello Bali","Tamil Nadu","20,000 sq ft","/projects/hello-bali-tamil-nadu","/lovable/assets/project-hello-bali.jpg"],["The Grand Pavilion","Chandapura","40,000 sq ft","/projects/grand-pavilion-chandapura","/lovable/assets/legacy-experience.jpg"]].map(([name,location,size,href,image])=><Link key={name} href={href} className="group"><img src={image} alt={name+" project visual"} loading="lazy" className="aspect-[4/3] w-full object-cover"/><h3 className="mt-5 font-display text-3xl">{name} ↗</h3><p className="mt-2 text-sm">{location} · {size}</p></Link>)}
   </div><Link href="/projects" className="mt-10 inline-block border-b border-ochre pb-2 text-xs uppercase tracking-[.15em]">Explore all projects →</Link>
  </Section>
  <Section title="How a turnkey project works, from brief to handover" className="bg-alabaster">
   <p className={prose}>Each stage ends with your sign-off before the next begins.</p>
   <div className="mt-10 grid gap-5 md:grid-cols-3 lg:grid-cols-6">{stages.map(([name,desc],i)=><div key={name} className="border-t border-ochre/60 pt-5"><p className={eyebrow}>{String(i+1).padStart(2,"0")}</p><h3 className="mt-4 font-display text-2xl">{name}</h3><p className="mt-4 text-sm leading-relaxed text-walnut/70">{desc}</p></div>)}</div>
   <p className="mt-9 text-sm text-walnut/70">About three months from design to execution.</p>
   <Link href="/process" className="mt-5 inline-block border-b border-ochre pb-2 text-xs uppercase tracking-[.15em]">Explore the design process →</Link>
  </Section>
  <FAQ items={turnkeyFaq} title="Turnkey interiors: common questions"/>
  <Closing title="Let’s bring your home together." lead="Tell us about the home you’re planning. We’d love to explore it with you." subject={preset}/>
 </InnerLayout>;
}
export function ProfessionalPartnerships(){
 const enquire=useEnquire();
 return <section data-chapter data-theme="dark" className="relative z-[55] bg-walnut py-14 text-ivory"><div className={frame+" grid gap-7 lg:grid-cols-[1fr_auto] lg:items-center"}>
  <div><p className={eyebrow}>Professional Partnerships</p><h2 className="mt-4 font-display text-[clamp(28px,3.6vw,48px)]">Your vision. Our craftsmanship.</h2>
   <p className="mt-4 max-w-3xl text-sm leading-7 text-ivory/75">Mercure Homes partners with architects and interior designers as a manufacturing and execution partner, bringing the SDP Group’s experience, materials and in-house production to your projects.</p>
   <p className="mt-4 text-sm text-ivory/80"><strong>Yours:</strong> Concept, design direction and client relationship. <strong className="ml-3">Ours:</strong> Manufacturing, materials and execution to your specifications.</p>
  </div><Action onClick={()=>enquire("Architect or designer partnership")}>Partner with Mercure</Action>
 </div></section>;
}
