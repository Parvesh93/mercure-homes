import { SITE_IMAGES } from "./siteImages";
/**
 * Homepage content. Copy from the Design Flow / Content Draft where available.
 * Items marked PLACEHOLDER are clearly replaceable.
 */
const shriyaamvita = SITE_IMAGES.shriyaamvita[0];
const helloBali = SITE_IMAGES.helloBali[0];
const dMarble = SITE_IMAGES.materials.stone;
const dWalnut = SITE_IMAGES.materials.wood;
const dBrass = SITE_IMAGES.materials.metal;
const dLinen = SITE_IMAGES.materials.textile;
const dTeak = SITE_IMAGES.materials.wood;
const dStone = SITE_IMAGES.materials.stone;
const lFoundry = SITE_IMAGES.legacy.foundry;
const lQuarry = SITE_IMAGES.legacy.stones;
const lMachine = SITE_IMAGES.legacy.machines;
const lExperience = SITE_IMAGES.legacy.centre;
export const CHAPTERS = [
  { id: "top", num: "01", name: "Entrance" },
  { id: "statement", num: "02", name: "Statement" },
  { id: "wheel", num: "03", name: "Collections" },
  { id: "projects", num: "04", name: "Projects" },
  { id: "legacy", num: "05", name: "Legacy" },
  { id: "process", num: "06", name: "Process" },
  { id: "begin", num: "09", name: "Begin" },
] as const;

/** Full inner-page navigation in the approved sitemap order. */
export const PAGES = [
  { num: "01", label: "About", href: "/about", material: SITE_IMAGES.experienceHero },
  { num: "02", label: "Collections", href: "/collections", material: SITE_IMAGES.collections.lighting },
  { num: "03", label: "Projects", href: "/projects", material: SITE_IMAGES.shriyaamvita[0] },
  { num: "04", label: "Process", href: "/process", material: SITE_IMAGES.experiencePhotos[2] },
  { num: "05", label: "Team", href: "/team", material: SITE_IMAGES.teamHero },
  { num: "06", label: "The SDP Group", href: "/sdp-group", material: SITE_IMAGES.legacy.machines },
  { num: "07", label: "Experience Centre", href: "/experience-centre", material: SITE_IMAGES.experiencePhotos[0] },
  { num: "08", label: "Contact", href: "/contact", material: SITE_IMAGES.contactHero },
] as const;

export const CONTACT = {
  phone: "+91 84310 01900",
  phoneHref: "tel:+918431001900",
  whatsapp: "https://wa.me/918431001900",
  email: "info@mercurehomes.com",
  instagram: "https://www.instagram.com/mercurehomes/",
  address:
    "1st and 3rd Floor, Axis Inspiron, BTM 4th Stage, Bengaluru, Karnataka 560076",
};

export type Project = {
  slug: string;
  accent: string;
  caps: string;
  name: string;
  location: string;
  sqft: string;
  copy: string;
  image: string;
  details: { src: string; caption: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "shriyaamvita-kanakapura",
    accent: "A Kerala",
    caps: "Residence",
    name: "Shriyaamvita",
    location: "Kanakapura",
    sqft: "50,000",
    copy:
      "A Kerala-inspired residence in Kanakapura, furnished with Mercure\'s Modular Solutions, Sculpt furniture and Miraé lighting. Earthy hues, softened pastels and linen blends echo the greenery outside, and traditional references show through proportion and material rather than imitation.",
    image: shriyaamvita,
    details: [
      ...SITE_IMAGES.shriyaamvita.slice(1, 5).map((src, i) => ({ src, caption: `Shriyaamvita · Project photograph ${i + 2}` })),
    ],
  },
  {
    slug: "hello-bali-tamil-nadu",
    accent: "Balinese",
    caps: "Sanctuary",
    name: "Hello Bali",
    location: "Tamil Nadu",
    sqft: "20,000",
    copy:
      "A 20,000 sq ft villa project in Tamil Nadu, designed in Tropical Modernism so that coming home feels like arriving in Ubud. Open-plan rooms dissolve into the gardens, finished in textured travertine, honed limestone, warm timber and metal accents made in-house.",
    image: encodeURI("/images/projects/Hello Bali/Renders- Design Phase/reelScene 15.png"),
    details: [
      ...SITE_IMAGES.helloBali.slice(1, 5).map((src, i) => ({ src, caption: `Hello Bali · Project photograph ${i + 2}` })),
    ],
  },
];

export const STATS = [
  { label: "Years of precision", value: 50, suffix: "+", unit: "", image: lFoundry, caption: "The foundry, Ajmer" },
  { label: "Countries sourced", value: 38, suffix: "", unit: "", image: lQuarry, caption: "Marble, at the quarry" },
  { label: "Machine installations", value: 1000, suffix: "+", unit: "", image: lMachine, caption: "SDP Machines" },
  { label: "Experience Centre", value: 18000, suffix: "", unit: "sq ft", image: lExperience, caption: "Bengaluru" },
];

export const PROCESS = [
  { name: "Discover", line: "An introduction to Mercure." },
  { name: "Understand", line: "A conversation before a concept." },
  { name: "Curate", line: "A direction shaped around you." },
  { name: "Define", line: "Clarity in every detail." },
  { name: "Make", line: "Crafted with intention." },
  { name: "Deliver", line: "Made for its final setting." },
];

/** PLACEHOLDER testimonials — replace with approved client quotes. */
export const TESTIMONIALS = [
  {
    quote:
      "They didn't sell us furniture. They listened, guided, and somehow understood the home we hadn't yet been able to describe.",
    name: "Client name",
    project: "Private residence, Bengaluru",
    image: shriyaamvita,
  },
  {
    quote:
      "Every piece arrived as if it had always belonged there — the marble, the joinery, the light. Quiet, assured, and entirely ours.",
    name: "Client name",
    project: "Hello Bali, Tamil Nadu",
    image: helloBali,
  },
  {
    quote:
      "From the first sketch to the final cushion, nothing was left to chance. Our guests still ask who made the dining table.",
    name: "Client name",
    project: "Farmhouse retreat, Kanakapura",
    image: lExperience,
  },
];
