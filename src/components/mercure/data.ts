/**
 * Homepage content. Copy from the Design Flow / Content Draft where available.
 * Items marked PLACEHOLDER are clearly replaceable.
 */
const shriyaamvita = "/lovable/assets/project-shriyaamvita.jpg";
const helloBali = "/lovable/assets/project-hello-bali.jpg";
const dMarble = "/lovable/assets/detail-marble.jpg";
const dWalnut = "/lovable/assets/detail-walnut.jpg";
const dBrass = "/lovable/assets/detail-brass.jpg";
const dLinen = "/lovable/assets/detail-linen.jpg";
const dTeak = "/lovable/assets/detail-teak.jpg";
const dStone = "/lovable/assets/detail-stone.jpg";
const lFoundry = "/lovable/assets/legacy-foundry.jpg";
const lQuarry = "/lovable/assets/legacy-quarry.jpg";
const lMachine = "/lovable/assets/legacy-machine.jpg";
const lExperience = "/lovable/assets/legacy-experience.jpg";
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
  { num: "01", label: "About", href: "/about", material: dMarble },
  { num: "02", label: "Collections", href: "/collections", material: dWalnut },
  { num: "03", label: "Projects", href: "/projects", material: dBrass },
  { num: "04", label: "Process", href: "/process", material: dLinen },
  { num: "05", label: "Team", href: "/team", material: dTeak },
  { num: "06", label: "The SDP Group", href: "/sdp-group", material: dStone },
  { num: "07", label: "Experience Centre", href: "/experience-centre", material: lExperience },
  { num: "08", label: "Contact", href: "/contact", material: dMarble },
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
      { src: dMarble, caption: "Calacatta, book-matched" },
      { src: dWalnut, caption: "Walnut, hand-dovetailed" },
      { src: dBrass, caption: "Brushed brass inlay" },
      { src: dLinen, caption: "Imported linen, piped" },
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
    image: helloBali,
    details: [
      { src: dTeak, caption: "Teak & woven rope" },
      { src: dStone, caption: "Honed coastal stone" },
      { src: dLinen, caption: "Outdoor-grade linen" },
      { src: dWalnut, caption: "Oiled hardwood joinery" },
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
