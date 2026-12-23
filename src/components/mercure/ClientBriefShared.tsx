"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import { useSite } from "./motion";
import { CONTACT } from "./data";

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
   <h1 className="mt-6 max-w-[1080px] font-display text-[clamp(40px,5.5vw,84px)] leading-[1.05] tracking-[-.05em]">{title}</h1>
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
 const submit=(e:FormEvent<HTMLFormElement>)=>{
  e.preventDefault();
  if(!name.trim()||!/^[0-9]{10}$/.test(phone.replace(/\D/g,"").slice(-10))||!/^\S+@\S+\.\S+$/.test(email)||!kind){setError("Please complete your name, 10-digit phone number, email and project type.");return;}
  setError("");
  const subject=encodeURIComponent("Mercure Homes project enquiry — "+kind);
  const body=encodeURIComponent(["Name: "+name,"Phone: "+phone,"Email: "+email,"Project type: "+kind,"How did you hear about us?: "+(source||"Not specified"),"Message: "+(message||"Not provided")].join("\n"));
  window.location.href="mailto:"+CONTACT.email+"?subject="+subject+"&body="+body;
 };
 const input="mt-2 block min-h-12 w-full rounded-none border border-walnut/30 bg-white/80 px-4 py-3 text-base text-obsidian shadow-sm outline-none transition-colors focus:border-ochre focus:ring-1 focus:ring-ochre";
 return <section id={id} className="bg-ivory py-20 md:py-28"><div className={frame+" grid gap-10 lg:grid-cols-[.45fr_.55fr]"}>
   <div><p className={eyebrow}>Enquiry</p><h2 className={sectionTitle+" mt-5"}>{title}</h2><p className={prose+" mt-7 max-w-lg"}>{intro}</p></div>
   <form onSubmit={submit} className="grid min-w-0 gap-x-5 gap-y-6 sm:grid-cols-2">
    <label className="block min-w-0 text-sm font-medium text-obsidian">Full name *<input required autoComplete="name" value={name} onChange={e=>setName(e.target.value)} className={input}/></label>
    <label className="block min-w-0 text-sm font-medium text-obsidian">Phone *<input required type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} className={input}/></label>
    <label className="block min-w-0 text-sm font-medium text-obsidian sm:col-span-2">Email *<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className={input}/></label>
    <label className="block min-w-0 text-sm font-medium text-obsidian">Project type *<select required value={kind} onChange={e=>setKind(e.target.value)} className={input}><option value="">Choose a project type</option>{PROJECT_TYPES.map(x=><option key={x}>{x}</option>)}</select></label>
    <label className="block min-w-0 text-sm font-medium text-obsidian">How did you hear about us?<select value={source} onChange={e=>setSource(e.target.value)} className={input}><option value="">Select (optional)</option>{["Instagram","Google search","Architect or designer","Friend or family","Experience Centre","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
    <label className="block min-w-0 text-sm font-medium text-obsidian sm:col-span-2">Message<textarea value={message} onChange={e=>setMessage(e.target.value)} rows={5} className={input+" resize-y"}/></label>
    {error&&<p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
    <div className="sm:col-span-2"><button type="submit" className="bg-obsidian px-8 py-4 text-xs uppercase tracking-[.15em] text-ivory hover:bg-walnut">Send enquiry ↗</button>
    <p className="mt-3 text-xs leading-relaxed text-walnut/70">This opens your email application. Your enquiry is sent when you send that email.</p>
    <p className="mt-2 text-xs leading-relaxed text-walnut/70">By sending this form, you agree that Mercure Homes may contact you about your enquiry.</p></div>
   </form>
 </div></section>;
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
