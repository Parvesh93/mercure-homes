import { SITE_IMAGES } from "./siteImages";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { CONTACT, PROJECTS, PROCESS, type Project } from "./data";
import { COLLECTIONS } from "./wheel/collections";
import { registerGsap, useSite } from "./motion";
import { BrandFooter } from "./chapters/BrandFooter";
const heroPhoto = SITE_IMAGES.experienceHero;
const foundry = SITE_IMAGES.legacy.foundry;
const machine = SITE_IMAGES.legacy.machines;
const quarry = SITE_IMAGES.legacy.stones;
const marble = SITE_IMAGES.materials.stone;
const walnut = SITE_IMAGES.materials.wood;
const brass = SITE_IMAGES.materials.metal;
const linen = SITE_IMAGES.materials.textile;
const teak = SITE_IMAGES.materials.wood;
const stone = SITE_IMAGES.materials.stone;
const asset = { marble, walnut, brass, linen, teak, stone };
const fade = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: 0.75 } };
const frame = "mx-auto w-full max-w-[1680px] px-6 md:px-12 lg:px-20";
const editorial = "font-display text-[clamp(35px,4.84vw,81px)] leading-[1.08] tracking-[-.055em]";
const paragraph = "text-[15px] leading-[1.9] text-walnut/75 md:text-[17px]";
const goldLabel = "type-eyebrow text-ochre";
const anchor = "inline-flex items-center gap-5 border-b border-ochre pb-3 text-xs font-semibold uppercase tracking-[.18em] transition-colors hover:text-bronze";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <motion.div {...fade} className={className}>{children}</motion.div>;
}
export function PageHero({ eyebrow, title, lead, image, dark = false }: { eyebrow: string; title: string; lead: string; image?: string; dark?: boolean }) {
  return <section data-chapter data-header-theme={dark || image ? "dark" : "light"} data-theme={dark || image ? "dark" : "light"} className={"relative flex min-h-[clamp(350px,54svh,470px)] items-end overflow-hidden pb-9 pt-24 md:min-h-[88svh] md:pt-40 md:pb-24 " + (dark || image ? "bg-obsidian text-ivory" : "bg-ivory text-obsidian")}>
    {image && <><img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/55 to-obsidian/20" /></>}
    <div className={frame + " relative z-10"}>
      <Reveal><p className={goldLabel}>{eyebrow}</p><h1 className="mt-4 max-w-[1150px] font-display text-[clamp(30px,7.8vw,38px)] leading-[1.1] tracking-[-.055em] md:mt-8 md:text-[clamp(35px,4.84vw,81px)] md:leading-[1.08]">{title}</h1><p className={"mt-4 max-w-[750px] text-[14px] leading-[1.65] md:mt-8 md:text-[16px] md:leading-[1.8] " + (dark || image ? "text-ivory/80" : "text-walnut/70")}>{lead}</p></Reveal>
    </div>
  </section>;
}
export type EndBandAction =
  | { label: string; onClick: () => void }
  | { label: string; href: string; external?: boolean };

export function EndBand({
  title = "Ready to begin?",
  lead,
  kicker = "Mercure Homes · Bengaluru",
  actions,
}: {
  title?: string;
  lead?: string;
  kicker?: string;
  actions?: EndBandAction[];
}) {
  const { setEnquiryOpen, setEnquirySubject } = useSite();
  const buttons: EndBandAction[] = actions ?? [{
    label: "Begin your project",
    onClick: () => { setEnquirySubject(""); setEnquiryOpen(true); },
  }];
  return (
    <section data-chapter data-theme="dark" className="bg-walnut px-6 py-12 text-center text-ivory md:px-12 md:py-20">
      <p className={goldLabel}>{kicker}</p>
      <h2 className="mx-auto mt-4 max-w-5xl font-display text-[clamp(30px,3.5vw,54px)] font-normal not-italic leading-[1.12] tracking-[-.045em]">{title}</h2>
      {lead && <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[1.8] text-ivory/75 md:text-base">{lead}</p>}
      <div className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-3 sm:gap-4">
        {buttons.map((action, index) => {
          const className = "group inline-flex min-h-[48px] max-w-full items-center justify-center gap-3 border px-6 py-4 text-[11px] font-semibold uppercase tracking-[.15em] text-ivory transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ochre sm:px-8 " +
            (index === 0 ? "border-ochre hover:bg-ochre hover:text-obsidian" : "border-ivory/40 hover:border-ochre hover:text-ochre");
          const content = <>{action.label}<span aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5">↗</span></>;
          return "href" in action ? (
            action.external ? <a key={action.label} href={action.href} className={className} target="_blank" rel="noopener noreferrer">{content}</a> : <Link key={action.label} href={action.href} className={className}>{content}</Link>
          ) : (
            <button key={action.label} type="button" className={className} onClick={action.onClick}>{content}</button>
          );
        })}
      </div>
    </section>
  );
}
export function InnerLayout({ children, showEndBand = true }: { children: ReactNode; showEndBand?: boolean }) {
  const { setIntroDone } = useSite();
  useEffect(()=>{setIntroDone(true); window.scrollTo({top:0,behavior:"auto"});},[setIntroDone]);
  return <main className="bg-ivory text-obsidian">{children}{showEndBand && <EndBand/>}<BrandFooter/></main>;
}

const values = [
  ["Craftsmanship","Quiet mastery, made visible in every detail."],
  ["Personalisation","Tailored to your space and the way you live."],
  ["Integrity","Transparent in process."],
  ["Guidance","Mentoring rather than selling."],
  ["Confidence","Assured without excess."],
];

export function AboutPage() {
  const { setEnquiryOpen } = useSite();
  const storyRef=useRef<HTMLDivElement>(null);
  const trackRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    registerGsap();
    const media=gsap.matchMedia();
    media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{
      const story=storyRef.current, track=trackRef.current;
      if(!story||!track) return;
      const ctx=gsap.context(()=>{
        gsap.to(track,{x:()=>-(track.scrollWidth-window.innerWidth),ease:"none",scrollTrigger:{
          trigger:story,start:"top top",end:()=>"+="+Math.max(1,track.scrollWidth-window.innerWidth),pin:true,scrub:0.8,invalidateOnRefresh:true,
        }});
      },story);
      return ()=>ctx.revert();
    });
    return ()=>media.revert();
  },[]);
  return <InnerLayout>
    <PageHero eyebrow="About · Mercure Homes" title="A home is never simply furnished; it is composed." lead="Italian contemporary design meets Indian craftsmanship." image={heroPhoto}/>
    <section ref={storyRef} className="overflow-hidden bg-alabaster py-14 md:py-24 lg:py-0">
      <div ref={trackRef} className="flex w-full flex-col gap-14 px-6 md:px-12 lg:h-screen lg:w-max lg:flex-row lg:items-center lg:gap-28 lg:px-[8vw]">
        <div className="w-full lg:w-[55vw]"><p className={goldLabel}>The atelier</p><h2 className={editorial+" mt-8"}>Every decision <em className="font-accent text-bronze">deliberate.</em></h2><p className={paragraph+" mt-8 max-w-xl"}>Mercure Homes is a luxury interior atelier based in Bengaluru, India, where Italian contemporary design meets Indian craftsmanship. We believe a home is never simply furnished; it is composed. Every decision is deliberate, nothing is ornamental for its own sake, and every piece that leaves our atelier carries the story of the family it was made for.</p></div>
        <img className="h-[360px] w-full object-cover lg:h-[72vh] lg:w-[35vw]" src={SITE_IMAGES.experiencePhotos[4]} alt="Mercure Homes Experience Centre interior"/>
        <div className="w-full lg:w-[51vw]"><p className={goldLabel}>1972 — The beginning</p><h2 className="mt-7 font-accent text-[clamp(50px,8.58vw,82px)] leading-none text-bronze">1972</h2><p className={paragraph+" mt-8 max-w-xl"}>We are the newest chapter of the SDP Group, a fifty-year-old family of companies built on stone, precision engineering and material mastery. What began as a foundry in Ajmer became a marble house in Kishangarh, then a machine manufacturer competing with global giants, then a stone importer curating from thirty-eight countries. Mercure Homes is where all of that expertise finally arrives at the home itself.</p></div>
        <div className="flex w-full flex-col gap-6 lg:w-[43vw]"><img className="h-56 w-full object-cover" src={foundry} alt="SDP foundry"/><img className="h-56 w-full object-cover" src={SITE_IMAGES.legacy.machines} alt="SDP precision machinery"/></div>
      </div>
    </section>
    <section className={frame+" py-14 md:py-32"}><div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5"><Reveal><p className={goldLabel}>The Experience Centre</p><h2 className={editorial+" mt-6"}>18,000 <span className="font-accent italic text-bronze">sq ft.</span></h2><p className={paragraph+" mt-7"}>Our 18,000 sq ft Experience Centre in Bengaluru is where the Mercure world is meant to be walked through, not just described. Kitchens, wardrobes, furniture, lighting and carpets are staged as lived-in spaces rather than showroom displays — every material within arm’s reach, every finish visible in daylight.</p><button className={anchor+" mt-8"} onClick={()=>setEnquiryOpen(true)}>Schedule a visit ↗</button></Reveal></div>
      <div className="lg:col-span-7"><div className="relative aspect-video overflow-hidden bg-alabaster"><img src={SITE_IMAGES.experiencePhotos[3]} className="h-full w-full object-cover" alt="Experience Centre interior"/></div></div>
    </div></section>
    <section className="bg-alabaster py-14 md:py-24"><div className={frame}><p className={goldLabel}>Visit by appointment</p><div className="mt-8 grid gap-8 lg:grid-cols-2"><div><h2 className="font-accent text-3xl text-obsidian">Find our atelier.</h2><p className={paragraph+" mt-5"}>{CONTACT.address}</p><a className={anchor+" mt-7"} href="https://share.google/vGOtdEqAQjiubA23Y" target="_blank" rel="noreferrer">Open Google Maps ↗</a></div><div className="min-h-[260px] overflow-hidden bg-ivory"><iframe title="Mercure Homes Experience Centre location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[260px] w-full" src="https://maps.google.com/maps?q=Axis%20Inspiron%20BTM%204th%20Stage%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed" /></div></div></div></section>
    <section className={frame+" py-14 md:py-32"}><p className={goldLabel}>Part of the SDP Group</p><div className="mt-9 grid gap-5 md:grid-cols-3">
      {[["SDP Machines","Based in Ajmer, Rajasthan, South Asia’s leading stone-processing machine manufacturer, exported globally.",machine],["SDP Stones","Importers and processors of exotic natural stone, sourced from thirty-eight countries — Diamond Sponsors of the IIID.",quarry],["Mercure Homes","The group’s interior atelier, where every material and machine the SDP Group has mastered finally becomes a home.",SITE_IMAGES.experiencePhotos[5]]].map(([name,copy,image])=><a href="/sdp-group" key={name} className="group block bg-alabaster"><img src={image} alt="" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"/><div className="p-6"><h3 className="font-display text-2xl">{name}</h3><p className={paragraph+" mt-4 !text-sm"}>{copy}</p><span className="mt-6 block text-xs text-bronze">Discover the group ↗</span></div></a>)}
    </div></section>
    <section className="bg-alabaster py-14 md:py-24"><div className={frame}><p className={goldLabel}>Our values</p><div className="mt-8 grid gap-3 md:grid-cols-5">{values.map(([name,meaning])=><div className="group min-h-40 border-t border-ochre/40 py-5"><h3 className="font-display text-lg">{name}</h3><p className="mt-5 text-sm leading-7 text-walnut/65 opacity-100 transition-opacity lg:opacity-0 lg:group-hover:opacity-100">{meaning}</p></div>)}</div></div></section>
  </InnerLayout>;
}

export type Item = { name:string; category:string; kind:string; description:string; image:string; gallery?:string[] };
type ProductRow = [name:string, category:string, kind:string, description:string, image:string, gallery?:string[]];

function terrainRow(name:string, description:string, references:number[]): ProductRow {
  const gallery = references.map(SITE_IMAGES.terrainPhoto);
  return [name, "terrain", "Outdoor", description + " Enquire about made-to-order finishes and dimensions.", gallery[0], gallery];
}

const productRows:ProductRow[] = [
  ["Marmo Island Kitchen","modular","Kitchen","An island kitchen built around a single slab of stone, engineered for the way a home actually gathers around food.",SITE_IMAGES.collections.modular],
  ["Vetro Handleless Kitchen","modular","Kitchen","Clean, handle-free cabinetry in soft-close precision — designed to disappear into the architecture around it.",SITE_IMAGES.collections.modular],
  ["Custodia Walk-In Wardrobe","modular","Wardrobe","A walk-in wardrobe planned around what you actually own, not a standard module stretched to fit.",SITE_IMAGES.collections.modular],
  ["Linea Sliding Wardrobe","modular","Wardrobe","Slim-profile sliding wardrobes for rooms where every centimetre of floor space matters.",SITE_IMAGES.collections.modular],
  ["Miraé Light 71","lighting","Miraé Lighting","Miraé decorative lighting · reference 71. Available for custom enquiries.",SITE_IMAGES.miraeLights[0]],
  ["Miraé Light 72","lighting","Miraé Lighting","Miraé decorative lighting · reference 72. Available for custom enquiries.",SITE_IMAGES.miraeLights[1]],
  ["Miraé Light 80","lighting","Miraé Lighting","Miraé decorative lighting · reference 80. Available for custom enquiries.",SITE_IMAGES.miraeLights[2]],
  ["Miraé Light 84","lighting","Miraé Lighting","Miraé decorative lighting · reference 84. Available for custom enquiries.",SITE_IMAGES.miraeLights[3]],
  ["Miraé Light 85","lighting","Miraé Lighting","Miraé decorative lighting · reference 85. Available for custom enquiries.",SITE_IMAGES.miraeLights[4]],
  ["Miraé Light 86","lighting","Miraé Lighting","Miraé decorative lighting · reference 86. Available for custom enquiries.",SITE_IMAGES.miraeLights[5]],
  ["Miraé Light 88","lighting","Miraé Lighting","Miraé decorative lighting · reference 88. Available for custom enquiries.",SITE_IMAGES.miraeLights[6]],
  ["Miraé Light 89","lighting","Miraé Lighting","Miraé decorative lighting · reference 89. Available for custom enquiries.",SITE_IMAGES.miraeLights[7]],
  ["Miraé Light 93","lighting","Miraé Lighting","Miraé decorative lighting · reference 93. Available for custom enquiries.",SITE_IMAGES.miraeLights[8]],
  ["Miraé Light 95","lighting","Miraé Lighting","Miraé decorative lighting · reference 95. Available for custom enquiries.",SITE_IMAGES.miraeLights[9]],
  ["Miraé Light 96","lighting","Miraé Lighting","Miraé decorative lighting · reference 96. Available for custom enquiries.",SITE_IMAGES.miraeLights[10]],
  ["Miraé Light 98","lighting","Miraé Lighting","Miraé decorative lighting · reference 98. Available for custom enquiries.",SITE_IMAGES.miraeLights[11]],
  terrainRow("Terrain Rocking Lounge Chair 1948","A curved lounge chair with a generous seated profile.",[1948,1954]),
  terrainRow("Terrain Lounge Chair 1960","A lounge chair with broad arms and a cushioned seat.",[1960,1963]),
  terrainRow("Terrain Sofa 1969","A low-profile sofa with deep seating and a streamlined silhouette.",[1969]),
  terrainRow("Terrain Rocking Lounger 1981","A low rocking lounger with a gently curved frame.",[1981,1984]),
  terrainRow("Terrain Lounge Seat 1990","A relaxed low seat with a rounded upholstered profile.",[1990,1993]),
  terrainRow("Terrain Armchair 2005","An inviting armchair with generous cushioning.",[2005]),
  terrainRow("Terrain Sofa 2008","A relaxed sofa with loose cushions and a substantial silhouette.",[2008,2011]),
  terrainRow("Terrain Striped Lounge Chair 2017","A lounge chair with distinctive striped upholstery.",[2017,2020]),
  terrainRow("Terrain Dining Chair 2023","An open-frame chair with a compact seating profile.",[2023,2026]),
  terrainRow("Terrain Cushioned Chair 2035","A compact chair with a cushioned seat and enveloping arms.",[2035,2038]),
  terrainRow("Terrain Woven Chair 2041","A dark-toned chair with an open woven silhouette.",[2041]),
  terrainRow("Terrain Curved Chair 2044","A sculpted chair with a curved seat and slender legs.",[2044,2047]),
  terrainRow("Terrain Lounge Sofa 2059","A low lounge sofa with a contemporary framed silhouette.",[2059,2062]),
  ["Sculpt Sofa","sculpt","Indoor","A sofa built to the proportion of your living room, upholstered in fabrics and leathers chosen with you.",SITE_IMAGES.collections.softFurnishings],
  ["Sculpt Armchair","sculpt","Indoor","A single accent chair, sculpted for reading corners and quiet rooms.",SITE_IMAGES.collections.furniture],
  ["Sculpt Coffee Table","sculpt","Indoor","A coffee table in stone or wood, sized to sit at the centre of a considered living space.",SITE_IMAGES.collections.furniture],
  ["Sculpt Console","sculpt","Indoor","An entryway or media console, finished to complement the metals and stones used elsewhere in the home.",SITE_IMAGES.collections.modular],
  ["Bespoke Bed","sculpt","Loose Furniture","A custom bed frame and headboard, upholstered or in solid wood, sized to your room.",SITE_IMAGES.collections.softFurnishings],
  ["Custom Dining Table","sculpt","Loose Furniture","A dining table in stone or wood, seated to the number your family actually gathers.",SITE_IMAGES.collections.furniture],
  ["Occasional Console","sculpt","Loose Furniture","A standalone console for entryways, landings or media walls.",SITE_IMAGES.collections.modular],
  ["Accent Bench","sculpt","Loose Furniture","A single upholstered bench, made to sit at the foot of a bed or along a hallway.",SITE_IMAGES.collections.softFurnishings],
  ["Hand-Knotted Silk Rug","soft-furnishings","Carpet","A fine hand-knotted silk rug, woven to your room’s exact dimensions and palette.",SITE_IMAGES.collections.softFurnishings],
  ["Hand-Tufted Wool Rug","soft-furnishings","Carpet","A hand-tufted wool rug in custom pattern and scale, built for daily, family-home use.",SITE_IMAGES.collections.softFurnishings],
  ["Custom Dhurrie","soft-furnishings","Carpet","A flat-weave dhurrie for casual and outdoor-adjacent spaces, made to measure.",SITE_IMAGES.collections.softFurnishings],
];
export const products:Item[] = productRows.map(([name,category,kind,description,image,gallery])=>({name,category,kind,description,image,gallery}));
const filters=[["all","All"],["modular","Modular"],["lighting","Miraé"],["sculpt","Sculpt"],["terrain","Terrain"],["soft-furnishings","Soft Furnishings"],["turnkey","Turnkey"]];
export function CollectionsPage(){
  const {setEnquiryOpen,setEnquirySubject}=useSite();
  const getFilter=()=>{
    const query=typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("c");
    return filters.some(f=>f[0]===query)?query!:"all";
  };
  const [filter,setFilter]=useState("all");
  useEffect(()=>{setFilter(getFilter())},[]);
  const [selected,setSelected]=useState<Item|null>(null);
  const [photo,setPhoto]=useState(0);
  useEffect(()=>{const fn=()=>setFilter(getFilter());window.addEventListener("popstate",fn);return()=>window.removeEventListener("popstate",fn)},[]);
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="Escape")setSelected(null)};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[]);
  const change=(f:string)=>{setFilter(f);history.replaceState(null,"",f==="all"?"/collections":"/collections?c="+f)};
  const result=filter==="all"?products:products.filter(p=>p.category===filter);
  return <InnerLayout>
    <PageHero eyebrow="Collections" title="A mood board of forms, materials and details." lead="Each piece is made to order, allowing the design to evolve around your space. Take a closer look. If something catches your eye, let’s make it yours." image={marble}/>
    <div className="sticky top-16 z-40 overflow-x-auto border-b border-walnut/15 bg-ivory/95 px-6 py-5 backdrop-blur-md md:px-12"><div className="mx-auto flex w-max max-w-[1600px] gap-7">{filters.map(([id,name])=><button key={id} onClick={()=>change(id)} className={"border-b-2 pb-2 text-[11px] uppercase tracking-[.15em] transition-colors "+(filter===id?"border-ochre text-obsidian":"border-transparent text-walnut/55 hover:text-obsidian")}>{name}</button>)}</div></div>
    <section className={frame+" py-16 md:py-24"}>
      <div className="flex items-center justify-between gap-5"><p className={goldLabel}>Products · Made in-house</p><span className="text-xs text-walnut/50">{result.length} pieces</span></div>
      <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-7">
        {result.map((item,index)=><motion.button layout key={item.name} type="button" onClick={()=>{setPhoto(0);setSelected(item)}} className="group block text-left">
          <div className={"overflow-hidden bg-alabaster "+(index%5===0?"aspect-[3/4]":"aspect-square")}><img className="h-full w-full object-contain p-3 saturate-75 transition-all duration-500 group-hover:scale-[1.04] group-hover:saturate-100" src={item.image} alt={"Visual reference for "+item.name}/></div>
          <h3 className="mt-4 font-display text-[clamp(15px,1.5vw,22px)]">{item.name}</h3><p className="mt-2 text-[10px] uppercase tracking-[.13em] text-bronze">{item.category} · {item.kind}</p><p className="mt-3 text-xs leading-6 text-walnut/60">{item.description}</p>
        </motion.button>)}
      </div>
      {!result.length && <p className="py-20 text-walnut/60">This is a service rather than an individual product. See the Turnkey offering below.</p>}
    </section>
    <section className="bg-walnut py-24 text-ivory"><div className={frame+" grid gap-12 md:grid-cols-2"}><div><p className={goldLabel}>Services · Turnkey</p><h2 className={editorial+" mt-6"}>One considered <em className="font-accent italic text-ochre">journey.</em></h2></div><div><p className="text-lg leading-9 text-ivory/80">From the first conversation to the final styled detail, we manage it all — design consultation, execution and styling — as one continuous process, under one roof.</p><p className="mt-5 text-ivory/65">No fragmented vendors. No dilution between stages. Just a single, considered journey from concept to completion.</p><button onClick={()=>setEnquiryOpen(true)} className={anchor+" mt-8"}>Schedule consultation ↗</button></div></div></section>
    <section className={frame+" py-24"}><p className={goldLabel}>Material stories</p><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[["Italian marble",marble],["Imported linens",linen],["Italian leather",walnut],["Ethically sourced wood",teak]].map(([name,img])=><a key={name} href="/sdp-group" className="group"><img src={img} alt="" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"/><h3 className="mt-4 font-display text-lg">{name} ↗</h3></a>)}</div></section>
    {selected&&<div className="fixed inset-0 z-[120] bg-obsidian/70 backdrop-blur-sm" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><aside role="dialog" aria-modal="true" aria-label={selected.name} className="absolute bottom-0 right-0 top-auto max-h-[95svh] w-full overflow-y-auto bg-ivory p-7 text-obsidian md:bottom-0 md:top-0 md:w-[min(680px,90vw)] md:p-12"><button className="absolute right-6 top-6 text-2xl" onClick={()=>setSelected(null)} aria-label="Close">×</button><p className={goldLabel}>Quick view · {selected.category}</p><h2 className="mt-5 font-display text-3xl">{selected.name}</h2><img className="mt-8 aspect-[4/3] w-full bg-alabaster object-contain" src={[selected.image,marble,linen,brass,walnut][photo]} alt={"Detail for "+selected.name}/><div className="mt-3 flex flex-wrap gap-2">{[selected.image,marble,linen,brass,walnut].map((src,i)=><button key={i} onClick={()=>setPhoto(i)} aria-label={"View material reference "+(i+1)} className={"h-14 w-14 border "+(photo===i?"border-ochre":"border-walnut/15")}><img src={src} className="h-full w-full object-cover" alt=""/></button>)}</div><p className={paragraph+" mt-7"}>{selected.description}</p><p className="mt-5 text-xs text-walnut/60">Materials and finishes: confirmed for each made-to-order project. Images are material references pending approved product photography.</p><button onClick={()=>{setEnquirySubject(selected.name);setSelected(null);setEnquiryOpen(true)}} className="mt-8 bg-obsidian px-7 py-4 text-xs uppercase tracking-[.18em] text-ivory">Enquire about this piece ↗</button></aside></div>}
  </InnerLayout>;
}
