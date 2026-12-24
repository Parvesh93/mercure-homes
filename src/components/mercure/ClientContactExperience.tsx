"use client";
import { SITE_IMAGES } from "./siteImages";
import Link from "next/link";
import { InnerLayout } from "./InnerPages";
import { HeroBrief, Section, InlineEnquiry, Action, FAQ, frame, eyebrow, prose, sectionTitle, useEnquire, DIRECTIONS } from "./ClientBriefShared";
import { CONTACT } from "./data";
import { PhotoGallery } from "./PhotoGallery";
const experienceFaq:[string,string][]=[
 ["Do I need an appointment to visit the Mercure Homes Experience Centre?","No, not from Monday to Saturday. The Mercure Homes Experience Centre in Bengaluru is open Monday to Saturday, 10 am–7 pm, and you can walk in. Booking a time means a designer is free to take you round. On Sundays, visits are by prior appointment only: book through the website, on WhatsApp or by calling +91 84310 01900."],
 ["Where is the Mercure Homes Experience Centre?","The Mercure Homes Experience Centre is on the 1st and 3rd floors of Axis Inspiron, BTM 4th Stage, Bengaluru, Karnataka 560076. It is near IIM Bangalore, with basement parking. Use Get directions on this page to open it in Google Maps, or call +91 84310 01900 if you need help finding it."],
 ["What can I see at the Experience Centre?","The Experience Centre sets out 18,000 sq ft of Mercure Homes’ work as finished rooms: Sculpt sofas, dining and bedroom furniture, Terrain outdoor furniture, decorative lighting, full-height wardrobes and wall panelling, and a library of material samples. You can sit on the furniture, open the wardrobes and compare finishes side by side before anything is made for your home."],
 ["Can I bring my architect or interior designer?","Yes, and it helps: you can settle materials and pieces together on the spot. Architects and interior designers can also bring their own clients here. Mercure Homes works as their making partner, producing the furniture, joinery and finishes they specify, under their name. Choose “Architect or designer partnership” when you book."],
 ["What should I bring to my visit?","Bring a floor plan or your architect’s drawings, photos or a short video of the space, and pictures of rooms or pieces you like. It also helps to know which rooms are in scope and when you’d like to move in. With these, a designer can suggest pieces and finishes for your home during the visit, not just show you the rooms."]
];
export function AddressBlock(){
 return <div className="grid gap-8 md:grid-cols-[1fr_.9fr]">
   <address className={prose+" not-italic"}>
    <strong className="block font-display text-2xl text-obsidian">Mercure Homes Experience Centre</strong>
    1st and 3rd Floor, Axis Inspiron, BTM 4th Stage, Bengaluru, Karnataka 560076
    <a className="mt-3 block underline" href={CONTACT.phoneHref}>+91 84310 01900</a>
    <a className="block underline" href={"mailto:"+CONTACT.email}>{CONTACT.email}</a>
    <p className="mt-5">Monday to Saturday, 10 am–7 pm. Sundays by prior appointment only.</p>
    <p className="mt-3">Near IIM Bangalore, with basement parking. Reception is on the 1st floor.</p>
    <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className="mt-7 inline-block border-b border-ochre pb-2 text-xs uppercase tracking-[.15em]">Get directions →</a>
   </address>
   <div className="overflow-hidden border border-ochre/35 bg-alabaster">
    <iframe
     title="Map showing Mercure Homes Experience Centre at Axis Inspiron, BTM 4th Stage, Bengaluru"
     src="https://maps.google.com/maps?q=Axis%20Inspiron%2C%20BTM%204th%20Stage%2C%20Bengaluru%2C%20Karnataka%20560076%2C%20India&z=16&output=embed"
     loading="lazy"
     referrerPolicy="no-referrer-when-downgrade"
     className="h-[320px] w-full border-0 md:h-[360px]"
     allowFullScreen
    />
    <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 border-t border-ochre/25 px-5 py-4 text-xs font-semibold uppercase tracking-[.13em] text-bronze transition-colors hover:bg-ivory">
     <span>Open directions in Google Maps</span><span aria-hidden="true">↗</span>
    </a>
   </div>
 </div>;
}
export function ContactBrief(){
 return <InnerLayout showEndBand={false}>
  <HeroBrief compact eyebrowText="Contact" title="Contact Mercure Homes in Bangalore" lead="Crafting your story, one statement at a time. Let’s begin with yours." image={SITE_IMAGES.contactHero} alt="Mercure Homes contact page hero">
   <div className="flex flex-wrap gap-4 md:hidden">
    <a className="bg-ochre px-6 py-3 text-xs uppercase text-obsidian" href={CONTACT.phoneHref}>Call</a>
    <a className="border border-ivory/60 px-6 py-3 text-xs uppercase text-ivory" href="https://wa.me/918431001900?text=Hello%20Mercure%20Homes%2C%20I%27d%20like%20to%20talk%20about%20my%20home.">WhatsApp</a>
   </div>
  </HeroBrief>
  <Section title="Call, WhatsApp, write or visit" className="bg-ivory">
   <p className={prose+" mb-10"}>We respond to every enquiry within 24 hours, and take on projects across India.</p>
   <div className="grid gap-4 md:grid-cols-4">
    {[
     ["Call","+91 84310 01900, Monday to Saturday, 10 am–7 pm","tel:+918431001900"],
     ["WhatsApp","Message us, or send photos and plans, on +91 84310 01900.","https://wa.me/918431001900?text=Hello%20Mercure%20Homes%2C%20I%27d%20like%20to%20talk%20about%20my%20home."],
     ["Email","info@mercurehomes.com","mailto:info@mercurehomes.com"],
     ["Visit","The Experience Centre, BTM 4th Stage, Bengaluru.","/experience-centre"]
    ].map(([label,text,href])=><a key={label} href={href} className="flex min-h-48 flex-col justify-between border-t border-ochre/50 bg-alabaster p-6"><h3 className="font-display text-2xl">{label}</h3><p className="mt-5 text-sm leading-7 text-walnut/80">{text}</p><span className="mt-6 text-xs uppercase tracking-[.1em] text-bronze">Open →</span></a>)}
   </div>
  </Section>
  <InlineEnquiry title="Tell us about your home" intro="Tell us a little about your home." />
  <Section title="Visit the Experience Centre" className="bg-alabaster"><p className={prose+" mb-10"}>See our furniture, lighting, wardrobes and materials in person, across 18,000 sq ft in BTM 4th Stage.</p><AddressBlock/><Link href="/experience-centre" className="mt-8 inline-block border-b border-ochre pb-2 text-xs uppercase tracking-[.15em]">Plan your visit →</Link></Section>
  <Section title="Follow our work" className="bg-ivory"><p className={prose}>New projects and pieces, as they’re finished.</p><a href="https://www.instagram.com/mercurehomes/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block border-b border-ochre pb-2">Instagram (@mercurehomes) →</a></Section>
 </InnerLayout>;
}
export function ExperienceCentreBrief(){
 const enquire=useEnquire();const preset="Experience Centre visit";
 return <InnerLayout showEndBand={false}>
  <HeroBrief eyebrowText="Experience Centre · Bangalore" title="Visit our 18,000 sq ft Experience Centre in Bangalore"
   lead="Custom furniture, Miraé lighting, wardrobes and materials, set out as finished rooms you can walk through, sit in and touch."
   image={SITE_IMAGES.experienceHero} alt="Mercure Homes Experience Centre in Bengaluru">
   <div className="flex flex-wrap gap-4"><Action onClick={()=>enquire(preset)}>Book a visit</Action><a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className="border border-ivory/40 px-7 py-4 text-xs uppercase tracking-[.15em]">Get directions</a></div>
   <p className="mt-7 text-xs uppercase tracking-[.15em] text-ivory/80">18,000 sq ft · BTM 4th Stage · Open Monday to Saturday, 10 am–7 pm</p>
  </HeroBrief>
  <Section title="Walk through it before you visit" className="bg-ivory">
   <p className={prose+" mb-8"}>A four-minute film of the Experience Centre, from the entrance through its rooms and back.</p>
   <video className="aspect-video max-h-[80vh] w-full bg-obsidian object-contain" src={SITE_IMAGES.walkthrough} controls playsInline preload="metadata" poster={SITE_IMAGES.experienceHero} aria-label="Mercure Homes Experience Centre walkthrough" />
  </Section>
  <Section title="Inside the Experience Centre" className="bg-alabaster !pb-0">
    <PhotoGallery images={SITE_IMAGES.experiencePhotos} alt="Mercure Homes Experience Centre" />
  </Section>
  <Section title="Walk in, or book a time" className="bg-alabaster !pt-8 md:!pt-10"><p className={prose+" mb-8 max-w-3xl"}>Walk in any time during opening hours, or book a time so a designer is free to take you round.</p><Action onClick={()=>enquire(preset)}>Book a visit</Action></Section>
  <Section title="Hours and directions" className="bg-ivory"><AddressBlock/></Section>
  <FAQ title="Experience Centre: common questions" items={experienceFaq}/>
  <section className="bg-walnut py-20 text-ivory"><div className={frame}><h2 className={sectionTitle}>Experience Mercure in person.</h2><div className="mt-8 flex flex-wrap gap-4"><Action onClick={()=>enquire(preset)}>Book a visit</Action><Link href="/contact" className="border border-ivory/40 px-7 py-4 text-xs uppercase tracking-[.15em]">Begin your project</Link></div></div></section>
 </InnerLayout>;
}
