import { SITE_IMAGES } from "../siteImages";
const objMirae = SITE_IMAGES.collections.lighting;
const objSculpt = "/lovable/assets/obj-sculpt.webp";
const objTerrain = "/lovable/assets/obj-terrain.webp";
const objModular = "/lovable/assets/obj-modular.webp";
const objTurnkey = "/lovable/assets/obj-turnkey.webp";
const lineMirae = "/lovable/assets/line-mirae.webp";
const lineSculpt = "/lovable/assets/line-sculpt.webp";
const lineTerrain = "/lovable/assets/line-terrain.webp";
const lineModular = "/lovable/assets/line-modular.webp";
const lineTurnkey = "/lovable/assets/line-turnkey.webp";
export type CollectionId = "mirae" | "sculpt" | "terrain" | "modular" | "turnkey";

export type Collection = {
  id: CollectionId;
  name: string;
  word: string;
  kind: string;
  teaser: string;
  href: string;
  /** Active backdrop (Design Flow §5) — CSS colour expression from brand tokens */
  backdrop: string;
  theme: "light" | "dark";
  object: string;
  model: string;
  line: string;
  /** visual aspect of the object image (w/h) */
  aspect: number;
};

export const COLLECTIONS: Collection[] = [
  {
    id: "mirae",
    name: "Miraé",
    word: "MIRAÉ",
    kind: "Decorative lighting",
    teaser: "Lighting designed as part of the interior: statement pieces in Alba Miraé, everyday ambient light in Miraé.",
    href: "/collections?c=lighting",
    backdrop: "var(--ivory)",
    theme: "light",
    object: objMirae,
    model: "/images/home/collection-section/Meshy_AI_Leaf_Pattern_Table_Lamp_20261207_generate.glb",
    line: lineMirae,
    aspect: 0.58,
  },
  {
    id: "sculpt",
    name: "Sculpt",
    word: "SCULPT",
    kind: "Indoor furniture",
    teaser: "Sofas, chairs, tables and beds, sized and finished for the room they are made for.",
    href: "/collections?c=sculpt",
    backdrop: "var(--alabaster)",
    theme: "light",
    object: objSculpt,
    model: "/images/home/collection-section/Meshy_AI_Woven_Serenity_Chair_20261207_generate.glb",
    line: lineSculpt,
    aspect: 1.06,
  },
  {
    id: "terrain",
    name: "Terrain",
    word: "TERRAIN",
    kind: "Outdoor furniture",
    teaser: "Outdoor furniture built for Indian sun, monsoon and coastal air.",
    href: "/collections?c=terrain",
    backdrop: "color-mix(in oklab, var(--alabaster) 85%, var(--bronze))",
    theme: "light",
    object: objTerrain,
    model: "/images/home/collection-section/Meshy_AI_Ocean_Breeze_Chaise_20261207_generate.glb",
    line: lineTerrain,
    aspect: 1.1,
  },
  {
    id: "modular",
    name: "Modular Solutions",
    word: "MODULAR",
    kind: "Kitchens and wardrobes",
    teaser: "Kitchens and wardrobes planned around your space and what you own, built in our own factories.",
    href: "/collections/modular-kitchens-wardrobes",
    backdrop: "var(--ivory)",
    theme: "light",
    object: objModular,
    model: "/images/home/collection-section/Meshy_AI_Luminous_Balance_20261207_generate.glb",
    line: lineModular,
    aspect: 1.62,
  },
  {
    id: "turnkey",
    name: "Turnkey",
    word: "TURNKEY",
    kind: "Complete interiors",
    teaser: "One team for the whole home: design, modular, furniture, lighting, carpets and soft furnishings, styling and handover.",
    href: "/collections/turnkey-interiors",
    backdrop: "var(--walnut)",
    theme: "dark",
    object: objTurnkey,
    model: "/images/home/collection-section/Meshy_AI_Golden_Glow_Loop_20261207_generate.glb",
    line: lineTurnkey,
    aspect: 0.4,
  },
];
