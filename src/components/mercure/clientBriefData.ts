import { SITE_IMAGES } from "./siteImages";
export type CaseStudy = {
  slug: string; name: string; location: string; metaTitle: string; metaDescription: string;
  eyebrow: string; h1: string; displayLine: string; outcome: string; facts: string;
  image?: string; imageAlt?: string; gallery?: readonly string[]; brief: [string,string];
  challenges: {title:string; copy:string}[]; details: [string,string][];
  formType: string; closeTitle: string; closeLine: string; quote?: string; attribution?: string;
  secondary?: {label:string;href:string};
};
export const CASE_STUDIES: Record<string,CaseStudy> = {
  "hello-bali-tamil-nadu": {
    slug:"hello-bali-tamil-nadu",name:"Hello Bali",location:"Tamil Nadu",
    metaTitle:"Hello Bali Villa Interiors, Tamil Nadu | Mercure Homes",
    metaDescription:"See how Mercure Homes, interior designers in Bangalore, created turnkey Tropical Modern interiors for Hello Bali, a 20,000 sq ft villa project in Tamil Nadu.",
    eyebrow:"Case study · Turnkey",h1:"Hello Bali, Tamil Nadu",displayLine:"Balinese / SANCTUARY",
    outcome:"Turnkey interiors for a 20,000 sq ft villa project, designed so that coming home feels like arriving in Ubud.",
    facts:"90 mins from Electronic City · 20,000 sq ft · Turnkey · 2024",
    image:encodeURI("/images/projects/Hello Bali/Renders- Design Phase/reelScene 15.png"),imageAlt:"Hello Bali villa poolside architectural render, Tamil Nadu",gallery:SITE_IMAGES.helloBali,
    brief:[
      "For people who live at the pace of the city, silence has become the ultimate luxury. The brief for Hello Bali was a home that answers it: you shouldn’t need a flight to find paradise. You should come home to it. Mercure Homes delivered turnkey interiors for both villa types, from the floors to the final styling.",
      "Tropical Modernism with a Balinese soul, made for slow living. Indoors and outdoors run together in open-plan rooms, so the garden is part of every day, not just a view. The palette follows the tropics. Textured travertine and honed limestone stay cool underfoot. Warm timber softens them, and custom metal accents, made in-house, give the rooms their strength."
    ],
    challenges:[
      {title:"A site 90 minutes from the city.",copy:"Hello Bali sits 90 minutes from Electronic City, so every trip to site counted. Deliveries and installation ran to an airtight schedule with no margin for error, so no day on site was lost."},
      {title:"Two months, start to finish.",copy:"The interiors for both villa types were completed in two months. One team carried the work from the floors to the final styling, which kept design, making and installation moving in step."},
      {title:"A tropical climate.",copy:"Heat and humidity shaped the palette. Textured travertine and honed limestone stay cool underfoot through the warmest months, warm timber softens them, and metal accents made in-house give the rooms their strength."},
      {title:"Designing for slow living.",copy:"Every element was made with slow living in mind: private gazebos for meditation or a candlelit dinner, and expansive outdoor decks for yoga, sunrise views or time with family."}
    ],
    details:[["Project Name","Hello Bali"],["Property","Premium Gated Villa community with two villa types"],["Rooms","2 BHK and 3 BHK, private pool included"],["Built-up area","20,000 sq ft"],["Scope","Turnkey interiors"],["Theme","Textured travertine, honed limestone, warm timber, metal accents made in-house, balinese-themed luxury villa"],["Location","90 mins from Electronic City, Bengaluru"],["Ecology","3000+ trees, low dense community"],["Status","Launched in 2024"],["Design lead","Mercure Homes"]],
    formType:"Complete home (Turnkey)",closeTitle:"Plan a home like this",closeLine:"Tell us about your home, and we’ll respond within 24 hours.",
    quote:"From the first sketch to the final cushion, Mercure Homes made Hello Bali feel effortless. Their design sensibility is rare and their execution impeccable. Having everything designed and crafted under one roof meant fewer handoffs, quicker decisions and villas finished with remarkable speed.",
    attribution:"TBC Homes Infra Corp.",secondary:{label:"Explore Turnkey interiors",href:"/collections/turnkey-interiors"}
  },
  "shriyaamvita-kanakapura": {
    slug:"shriyaamvita-kanakapura",name:"Shriyaamvita",location:"Kanakapura",
    metaTitle:"Shriyaamvita Residence, Kanakapura | Mercure Homes",
    metaDescription:"See how Mercure Homes, interior designers in Bangalore, furnished Shriyaamvita, a 50,000 sq ft Kerala-inspired residence in Kanakapura, with custom pieces.",
    eyebrow:"Case study · Modular · Sculpt · Miraé",h1:"Shriyaamvita, Kanakapura",displayLine:"Kerala-inspired / RESIDENCE",
    outcome:"A 50,000 sq ft residence where Kerala’s timeless sensibility meets contemporary Bangalore.",
    facts:"Kanakapura, near Bengaluru · 50,000 sq ft · Modular · Sculpt · Miraé · 2026",
    image:SITE_IMAGES.shriyaamvita[0],imageAlt:"Shriyaamvita residence in Kanakapura, interiors by Mercure Homes",gallery:SITE_IMAGES.shriyaamvita,
    brief:[
      "Shriyaamvita is a 50,000 sq ft Kerala-inspired residence in Kanakapura, Bengaluru. The brief was a home shaped by warmth, restraint and an affinity with nature, where Kerala’s traditional architecture, with carved wooden pillars, conical roofs and a central inner courtyard, could sit easily beside contemporary interiors. Mercure Homes answered it with three disciplines under one roof: modular systems, Sculpt furniture and Miraé lighting.",
      "Earthy hues and softened pastels echo the greenery outside, while linen blends, tactile materials and expressive prints bring depth and intimacy. Traditional references show through proportion, material and mood rather than imitation, so the home feels collected rather than constructed."
    ],
    challenges:[{title:"Balancing traditional and contemporary.",copy:"Interiors that leaned too far into tradition would have turned the house into a period piece; too modern, and they would have fought the building. The answer was to let the architecture carry the tradition and keep the interiors quietly contemporary, so the two read as one home rather than a museum or a showroom."}],
    details:[["Project Name","Shriyaamvita"],["Property","Private Residence"],["Build up Area","50,000 sq. ft."],["Theme","Kerala-inspired contemporary: earthy hues, softened pastels, linen blends and expressive prints"],["Location","Kanakapura, near Bengaluru"],["Scope","Modular Systems, Sculpt furniture, Miraé lighting"],["Status","February 2026"],["Design lead","Mercure Homes"]],
    formType:"",closeTitle:"Plan a home like this",closeLine:"Tell us about your home, and we’ll respond within 24 hours."
  },
  "grand-pavilion-chandapura": {
    slug:"grand-pavilion-chandapura",name:"The Grand Pavilion",location:"Chandapura",
    metaTitle:"The Grand Pavilion, Chandapura | Mercure Homes",
    metaDescription:"See how Mercure Homes, interior designers in Bangalore, delivered The Grand Pavilion, a 40,000 sq ft turnkey interior project in Chandapura, end to end.",
    eyebrow:"Case study · Turnkey",h1:"The Grand Pavilion, Chandapura",displayLine:"Effortless / ELEGANCE",
    image:SITE_IMAGES.grandPavilion[0],imageAlt:"The Grand Pavilion interior, Chandapura",gallery:SITE_IMAGES.grandPavilion,
    outcome:"A 40,000 sq ft project designed to celebrate openness, sophistication and effortless elegance, delivered end to end.",
    facts:"Chandapura, Bengaluru · 40,000 sq ft · Turnkey · 2025",
    brief:[
      "The Grand Pavilion is a 40,000 sq ft turnkey project in Chandapura, Bengaluru. The villa is a study in warm contemporary living, where every room is treated as its own considered chapter rather than a repeated formula. The design celebrates openness, sophistication and effortless elegance, and Mercure Homes delivered it end to end.",
      "The palette stays quietly consistent: travertine and marble surfaces, walnut-toned wood panelling and soft leathers. Curved sofas, rounded coffee tables and cocoon-like seating soften the architecture and keep the rooms tactile rather than rigid. It is contemporary design built on restraint and craft rather than ornament: quiet luxury, with texture."
    ],
    challenges:[{title:"Sourcing the materials.",copy:"A palette built on travertine, marble, walnut-toned wood and soft leathers asked for materials of real quality, in quantities to match 40,000 sq ft. Much of the leather is pure leather sourced from Tuscany, so the curved sofas and cocoon-like seating feel as considered as they look."}],
    details:[["Project Name","The Grand Pavilion"],["Property","Private Residence"],["Built-up area","40,000 sq. ft."],["Theme","Warm contemporary, quiet luxury"],["Location","Chandapura, Bengaluru"],["Scope","Turnkey interiors"],["Status","June 2025"],["Design lead","Mercure Homes"]],
    formType:"Complete home (Turnkey)",closeTitle:"Plan a home like this",closeLine:"Tell us about your home, and we’ll respond within 24 hours."
  },
  "ivory-court-sadashivanagar": {
    slug:"ivory-court-sadashivanagar",name:"The Ivory Court",location:"Sadashivanagar",
    metaTitle:"The Ivory Court, Sadashivanagar | Mercure Homes",
    metaDescription:"See how Mercure Homes designed the furniture and lighting for The Ivory Court, a 40,000 sq ft luxury office in Sadashivanagar, Bangalore, in just 20 days.",
    eyebrow:"Case study · Furniture · Lighting",h1:"The Ivory Court, Sadashivanagar, Bangalore",displayLine:"Quiet / GRANDEUR",
    outcome:"Loose furniture and decorative lighting for a 40,000 sq ft corporate office, designed in 20 days to the architect’s intent.",
    image:SITE_IMAGES.ivoryCourt[0],imageAlt:"The Ivory Court luxury corporate office interiors in Sadashivanagar, Bengaluru",gallery:SITE_IMAGES.ivoryCourt,
    facts:"Sadashivanagar, Bengaluru · 40,000 sq ft · Furniture · Lighting · 2026",
    brief:[
      "The Ivory Court is a 40,000 sq ft corporate office in Sadashivanagar, Bengaluru, running from an arrival lobby to a rooftop terrace. The architect’s intent was quiet grandeur: ivory marble floors traced with bronze inlay, book-matched stone walls, warm timber panelling and champagne-bronze screens. Mercure Homes designed and delivered the loose furniture and decorative lighting to that intent.",
      "Every space was given its own character. Curved, softly upholstered sofas and cocoon chairs make the lounges feel like a private residence, while sculptural tables and tailored executive seating set the tone in the boardroom and the leadership cabins. Overhead, cascading glass chandeliers and sculptural pendants bring light and movement to the ceilings."
    ],
    challenges:[{title:"Twenty days, design to installation.",copy:"Mercure Homes had 20 days to design, execute and install every piece of loose furniture and decorative lighting to the architect’s intent. Working from the architect’s references, one team kept design, production and installation moving in step, so each space received pieces made for it rather than stock substitutes. The office was complete in October 2026, furnished and lit as the architect imagined it."}],
    details:[["Project Name","The Ivory Court"],["Property","Corporate office"],["Built-up area","40,000 sq ft"],["Theme","Quiet grandeur: ivory marble with bronze inlay, book-matched stone, warm timber and champagne-bronze screens"],["Location","Sadashivanagar, Bengaluru"],["Scope","Loose furniture and decorative lighting, from design to installation"],["Status","Completed October 2026"],["Design lead","The project architect"]],
    formType:"Architect or designer partnership",closeTitle:"Plan a project like this",closeLine:"Architects and interior designers: your name on the project, our hands behind it."
  }
};
export const CASE_SLUGS = Object.keys(CASE_STUDIES);
