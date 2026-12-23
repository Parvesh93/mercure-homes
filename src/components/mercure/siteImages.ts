/** Real project photography provided in public/images. Paths retain source filenames. */
const url = (path: string) => encodeURI("/images/" + path);
const shriBase = "projects/Shriyaamvita/";
const baliBase = "projects/Hello Bali/Project Images/";
const pavilionBase = "projects/The Grand Pavillion/";
export const SITE_IMAGES = {
  homeHero: url("home/Hero.jpeg"),
  contactHero: url("contact/hero.jpeg"),
  teamHero: url("team/team-hero-2.jpg"),
  experienceHero: url("experience-center/Hero.jpeg"),
  experiencePhotos: [
    url("experience-center/WhatsApp Image 2025-12-30 at 1.07.41 PM.jpeg"),
    url("experience-center/WhatsApp Image 2025-12-30 at 1.07.41 PM (2).jpeg"),
    url("experience-center/WhatsApp Image 2025-12-30 at 1.07.42 PM.jpeg"),
    url("experience-center/WhatsApp Image 2025-12-30 at 1.07.45 PM.jpeg"),
    url("experience-center/WhatsApp Image 2025-12-30 at 1.07.46 PM.jpeg"),
    url("experience-center/WhatsApp Image 2025-12-30 at 1.07.47 PM.jpeg"),
  ],
  shriyaamvita: [
    "file_0000000035c87207bd06d5b9f0f59926.png",
    "file_00000000398c71fa841344d6cf9e1453.png",
    "file_000000003a4472079c6054a5d3095e75.png",
    "file_000000007d5c72088a6b2848131d7470.png",
    "file_0000000097c471fabe37d307e6ceeb3a.png",
    "file_00000000b59071faa1fcc78e8977688c.png",
    "file_00000000de807207958e6df7da09a9f1.png",
    "file_00000000f8c07207a2815a7d205e5b58.png",
  ].map(name=>url(shriBase+name)),
  helloBali: [
    "file_0000000024287207ae7ac83fb5818b1d.png",
    "file_0000000028d87207a9f5d396d4225d4a.png",
    "file_000000009cf47207917df07f16af2eee.png",
    "file_00000000b6547207a3bd40690f0e451f.png",
    "file_00000000b65c7207810019cc1c034e98.png",
    "file_00000000c2e4720993770f3b2e8b7865.png",
    "file_00000000f82c7207b827616bff952400.png",
  ].map(name=>url(baliBase+name)),
  helloBaliRenders: ["0001.png","0006.png","0156.png","0606.png","1632.png"].map(name=>url("projects/Hello Bali/Renders- Design Phase/"+name)),
  grandPavilion: [
    url(pavilionBase+"file_0000000089607208beb17c0d7402c06a.png"),
    url(pavilionBase+"file_0000000090307208b4d698e0faeca16c.png"),
  ],
  // December refresh: only Miraé lighting files are present in the new
  // collections folder. Other category covers use real completed-project
  // photography until matching category-specific files are uploaded.
  miraeLights: [
    "71.jpg", "72.jpg", "80.jpg", "84.jpg", "85.jpg", "86.jpg",
    "88.jpg", "89.jpg", "93.jpg", "95.jpg", "96.jpg", "98.jpg",
  ].map(name => url("collections/Mirae- Lights/" + name)),
  collections: {
    furniture: url(shriBase + "file_0000000035c87207bd06d5b9f0f59926.png"),
    lighting: url("collections/Mirae- Lights/85.jpg"),
    modular: url(pavilionBase + "file_0000000089607208beb17c0d7402c06a.png"),
    softFurnishings: url(baliBase + "file_0000000024287207ae7ac83fb5818b1d.png"),
  },
  materials: {
    stone: url("materials/stone.jpg"),
    wood: url("materials/wood.jpg"),
    metal: url("materials/metal.jpg"),
    textile: url("materials/textile.jpg"),
  },
  legacy: {
    foundry: url("sdp-legacy/foundary.jpg"),
    stones: url("sdp-legacy/SDP Stones .jpg"),
    machines: url("sdp-legacy/SDP Machines (1).JPG"),
    centre: url("sdp-legacy/Experience Center.png"),
    marble: url("sdp-legacy/Italian Marble.png"),
    quarry: url("sdp-legacy/Quarry in Carrara.jpeg"),
  },
  walkthrough: url("home/Experience Center Walk-through Video/Virtual Walkthough edited version.mp4"),
} as const;
