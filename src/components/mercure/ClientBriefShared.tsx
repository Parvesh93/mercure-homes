"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { useSite } from "./motion";
import { CONTACT } from "./data";
import { SITE_IMAGES } from "./siteImages";

export const frame = "mx-auto w-full max-w-[1680px] px-6 md:px-12 lg:px-20";
export const sectionTitle = "font-display text-[clamp(30px,4vw,58px)] leading-[1.1] tracking-[-.045em]";
export const eyebrow = "type-eyebrow text-ochre";
export const prose = "text-[15px] leading-[1.9] text-walnut/80 md:text-[17px]";
export const DIRECTIONS = "https://share.google/vGOtdEqAQjiubA23Y";
export const PROJECT_TYPES = [
 "Complete home (Turnkey)", "Kitchen or wardrobes (Modular Solutions)",
 "Furniture (Sculpt or Terrain)", "Lighting (Miraé)", "Experience Centre visit",
 "Architect or designer partnership", "Something else",
];
export function Action({children,onClick}: {children:ReactNode;onClick:()=>void}) {
 return <button type="button" onClick={onClick} className="inline-flex items-center justify-center gap-3 bg-ochre px-7 py-4 text-xs font-semibold uppercase tracking-[.15em] text-obsidian transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2">{children}<span aria-hidden="true">→</span></button>;
}
export function useEnquire() {
 const {setEnquirySubject,setEnquiryOpen} = useSite();
 return (subject="")=>{setEnquirySubject(subject);setEnquiryOpen(true);};
}
export function Section({title,kicker,children,id,className=""}:{title:string;kicker?:string;children:ReactNode;id?:string;className?:string}) {
 return <section id={id} className={"py-20 md:py-28 "+className}><div className={frame}>{kicker&&<p className={eyebrow}>{kicker}</p>}<h2 className={sectionTitle+" mt-5 mb-10"}>{title}</h2>{children}</div></section>;
}
export function HeroBrief({eyebrowText,title,lead,image,alt,children,compact=false}:{eyebrowText:string;title:string;lead:string;image?:string;alt?:string;children?:ReactNode;compact?:boolean}) {
 return <section data-chapter data-theme="dark" className={"relative flex items-end overflow-hidden bg-obsidian text-ivory "+(compact?"min-h-[60svh]":"min-h-[83svh]")}>
  {image&&<img src={image} alt={alt??""} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />}
  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/50 to-obsidian/40" />
  <div className={frame+" relative z-10 pb-14 pt-36 md:pb-20"}>
   <p className={eyebrow}>{eyebrowText}</p>
   <h1 className="mt-6 max-w-[1250px] font-display text-[clamp(38px,4.8vw,74px)] leading-[1.05] tracking-[-.05em]">{title}</h1>
   <p className="mt-7 max-w-[790px] text-[15px] leading-[1.8] text-ivory/85 md:text-lg">{lead}</p>
   {children&&<div className="mt-8">{children}</div>}
  </div>
 </section>;
}
export function FAQ({items,title}:{items:[string,string][];title:string}) {
 return <Section title={title} className="bg-alabaster" kicker="Questions and answers">
  <div className="w-full divide-y divide-walnut/25">
   {items.map(([q,a])=><details key={q} className="group py-6">
    <summary className="flex cursor-pointer items-center justify-between gap-7 font-display text-[clamp(17px,2vw,24px)]">{q}<span className="shrink-0 text-ochre">+</span></summary>
    <p className={prose+" mt-5 max-w-3xl"}>{a}</p>
   </details>)}
  </div>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:items.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}).replace(/</g,"\\u003c")}} />
 </Section>;
}
export function InlineEnquiry({defaultType="",title="Tell us about your home",intro="Tell us a little about your home.",id="enquiry"}:{defaultType?:string;title?:string;intro?:string;id?:string}) {
 const [name,setName]=useState(""); const [phone,setPhone]=useState(""); const [email,setEmail]=useState("");
 const [kind,setKind]=useState(defaultType); const [source,setSource]=useState("");const [message,setMessage]=useState(""); const [error,setError]=useState("");
 const [sending,setSending]=useState(false); const [sent,setSent]=useState(false); const [website,setWebsite]=useState("");
 const submit=async(e:FormEvent<HTMLFormElement>)=>{
  e.preventDefault();
  if(sending)return;
  if(!name.trim()||phone.replace(/\D/g,"").length<10||!/^\S+@\S+\.\S+$/.test(email)||!kind){
    setError("Please complete your name, phone number, email and project type.");return;
  }
  setError("");setSending(true);
  try{
    const response=await fetch("/api/enquiry",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({name,phone,email,projectType:kind,source,message,website}),
    });
    const result=await response.json().catch(()=>({}));
    if(!response.ok||!result.ok)throw new Error(typeof result.error==="string"?result.error:"Unable to submit. Please try again.");
    setSent(true);
    setName("");setPhone("");setEmail("");setSource("");setMessage("");
  }catch(err){
    setError(err instanceof Error?err.message:"Unable to submit. Please try again.");
  }finally{setSending(false);}
 };

 const field = "mt-3 block w-full min-w-0 rounded-none border-0 border-b border-walnut/25 bg-transparent px-0 pb-3 pt-1 text-[15px] text-obsidian shadow-none outline-none transition-colors placeholder:text-walnut/35 focus:border-ochre focus:ring-0";
 const fieldLabel = "block min-w-0 text-[11px] font-medium uppercase tracking-[0.13em] text-walnut/70";
 return (
  <section id={id} data-chapter data-theme="light" aria-label="Project enquiry" className="relative scroll-mt-24 bg-[#F8F5ED] py-12 text-obsidian md:py-20">
   <div className={frame}>
    <div className="grid overflow-hidden border border-walnut/15 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
     <div className="relative flex min-h-[330px] flex-col justify-between overflow-hidden bg-walnut px-7 py-9 text-ivory sm:px-10 sm:py-12 lg:min-h-[650px] lg:px-12 lg:py-14">
      <div className="pointer-events-none absolute -bottom-16 -right-20 h-[320px] w-[320px] rounded-full border border-ochre/15" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-8 -right-8 h-[245px] w-[245px] rounded-full border border-ochre/10" aria-hidden="true" />
      <div className="relative z-10">
       <p className="text-[11px] uppercase tracking-[0.26em] text-ochre">A personal conversation</p>
       <h2 className="mt-8 max-w-[550px] font-display text-[clamp(35px,4.1vw,64px)] leading-[1.07] tracking-[-0.045em] text-ivory">{title}</h2>
       <span className="mt-8 block h-px w-16 bg-ochre" aria-hidden="true" />
       <p className="mt-7 max-w-[390px] text-[15px] leading-[1.9] text-ivory/80">{intro}</p>
      </div>
      <div className="relative z-10 mt-12 flex items-end justify-between gap-5">
       <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-ochre">Mercure Homes</p>
        <p className="mt-3 max-w-[220px] text-[13px] leading-relaxed text-ivory/70">Considered design. Made personal.</p>
       </div>
       <img src={SITE_IMAGES.experiencePhotos[0]} alt="Mercure Homes Experience Centre interior" loading="lazy" className="h-[110px] w-[125px] shrink-0 object-cover opacity-85 sm:h-[145px] sm:w-[170px]" />
      </div>
     </div>
     <div className="bg-[#FFFCF6] px-7 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
      <div className="mb-9 flex items-center justify-between gap-4 border-b border-walnut/15 pb-6">
       <div><p className="text-[10px] uppercase tracking-[0.2em] text-bronze">Your enquiry</p><h3 className="mt-2 font-display text-2xl tracking-[-0.03em] sm:text-[28px]">Tell us about your space.</h3></div>
       <span className="font-accent text-[36px] italic text-ochre" aria-hidden="true">01</span>
      </div>
      {sent ? <div role="status" className="border-l-2 border-ochre bg-ivory/50 px-7 py-8"><h4 className="font-display text-[clamp(25px,3vw,36px)]">Thank you for your enquiry.</h4><p className="mt-4 text-sm leading-relaxed text-walnut/75">Your details have been submitted to Mercure Homes. Our team will get in touch.</p><button type="button" onClick={()=>setSent(false)} className="mt-7 border-b border-ochre pb-2 text-xs uppercase tracking-[.12em]">Send another enquiry ↗</button></div> : <form onSubmit={submit} className="grid min-w-0 gap-x-7 gap-y-8 sm:grid-cols-2">
       <div className="absolute -left-[10000px]" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></label></div>
       <label className={fieldLabel}>Full name <span className="text-bronze">*</span><input required autoComplete="name" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} className={field}/></label>
       <label className={fieldLabel}>Phone <span className="text-bronze">*</span><input required type="tel" autoComplete="tel" placeholder="+91" value={phone} onChange={e=>setPhone(e.target.value)} className={field}/></label>
       <label className={fieldLabel+" sm:col-span-2"}>Email address <span className="text-bronze">*</span><input required type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} className={field}/></label>
       <label className={fieldLabel}>Project type <span className="text-bronze">*</span><select required value={kind} onChange={e=>setKind(e.target.value)} className={field+" cursor-pointer"}><option value="">Select project type</option>{PROJECT_TYPES.map(x=><option key={x} value={x}>{x}</option>)}</select></label>
       <label className={fieldLabel}>How did you find us?<select value={source} onChange={e=>setSource(e.target.value)} className={field+" cursor-pointer"}><option value="">Select (optional)</option>{["Instagram","Google search","Architect or designer","Friend or family","Experience Centre","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
       <label className={fieldLabel+" sm:col-span-2"}>Your vision <span className="normal-case tracking-normal text-walnut/45">(optional)</span><textarea value={message} onChange={e=>setMessage(e.target.value)} rows={3} placeholder="Tell us a little about the project, rooms or ideas you have in mind…" className={field+" resize-y leading-relaxed"}/></label>
       {error&&<p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
       <div className="sm:col-span-2">
        <button type="submit" disabled={sending} className="group flex w-full items-center justify-between gap-8 disabled:cursor-wait disabled:opacity-70 bg-walnut px-6 py-5 text-left text-[11px] font-semibold uppercase tracking-[0.19em] text-ivory transition-colors hover:bg-obsidian sm:w-auto sm:min-w-[260px]">
         {sending ? "Submitting…" : "Submit Enquiry"} <span className="text-xl font-normal text-ochre transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
        </button>
        <p className="mt-2 max-w-[460px] text-[11px] leading-[1.7] text-walnut/50">By submitting, you agree that Mercure Homes may contact you about your enquiry.</p>
       </div>
      </form>}
     </div>
    </div>
   </div>
  </section>
 );

}
export function Closing({title,lead,subject,visit=false}:{title:string;lead:string;subject:string;visit?:boolean}) {
 const enquire=useEnquire();
 return <section className="bg-walnut py-20 text-ivory"><div className={frame}>
  <h2 className={sectionTitle}>{title}</h2><p className="mt-5 max-w-2xl text-ivory/75">{lead}</p>
  <div className="mt-9 flex flex-wrap gap-4"><Action onClick={()=>enquire(subject)}>{visit?"Book a visit":"Schedule a consultation"}</Action>
  <a href="/experience-centre" className="border border-ivory/40 px-7 py-4 text-xs uppercase tracking-[.15em]">Book a visit</a>
  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="border border-ivory/40 px-7 py-4 text-xs uppercase tracking-[.15em]">WhatsApp us</a></div>
 </div></section>;
}
