# Website Corrections — Implementation Register

Source: client file *Website-Corrections.docx* (26 items). Updated directly on `feature/lovable-nextjs`.

| # | Correction | Status | Implemented location / qualification |
| - | - | - | - |
| 1 | Walkthrough lightbox: no black outer frame | Code updated | `chapters/Hero.tsx` video fill, controls and close action preserved. Source video may itself contain pillarboxing if encoded that way. |
| 2 | Floating right-edge chapter labels overlap | Code updated | `ChapterRail.tsx`: hover-only labels and narrower right placement. |
| 3 | Featured Projects: remove image captions and open lightbox | Code updated | `chapters/Projects.tsx`: both desktop strip and mobile swipe gallery clickable. |
| 4 | SDP Legacy: approved paragraph instead of changing text | Code updated | `chapters/Legacy.tsx` preserves timeline image changes and replaces text block. |
| 4b | SDP images taller, counters more prominent | Code updated | Enlarged image to 290–470px and added gold accent counter dividers. |
| 5 | Gap after Process before Partnerships | Code updated | `chapters/Process.tsx`: shortened pinned scroll runway. Verify on actual viewport. |
| 6 | Testimonials displayed as three columns | Code updated; content pending | `chapters/Testimonials.tsx`: three photo cards; unapproved quotes never fabricated. |
| 7 | Closing section background and spacing | Code updated | `chapters/Begin.tsx`: different real Experience Centre image and more compact spacing. |
| 8 | Menu real corresponding photographs | Code updated | `data.ts` PAGES menu preview mapping. |
| 9 | About real photographs, avoid repetition | Code updated | `InnerPages.tsx` changes About milestones/centre photos. |
| 10 | About map location | Code updated | Embedded map for Axis Inspiron BTM 4th Stage and supplied directions link. |
| 11 | Remove category image strip | Code updated | `CollectionsArchive.tsx`. |
| 12 | Correct product photography across Collections | Awaiting exact product assets | Removed textures and sample video; shows category reference image instead. No individual /Products folder appears in this branch. |
| 13 | Collections Turnkey heading: same colour, no italics | Code updated | `CollectionsArchive.tsx`. |
| 13b | Remove texture hero/image from collections | Code updated | Using client collection and project photography. |
| 14 | Collections banner image | Updated, approval pending | Real `collections/lighting.jpg` substituted. Confirm if different intended original. |
| 15 | Corresponding project photos | Code updated | `ClientCaseStudies.tsx` gallery and Brief plus data mappings. |
| 16 | Client story quote too large | Code updated | Restrained font size and 760px line width. |
| 17 | Case study form lacks styling | Code updated | `ClientBriefShared.tsx` labels, inputs, select/textarea, focus treatment. |
| 18 | Process page hero and illustrations: no texture imagery | Code updated | `InnerStories.tsx` real imagery for stages and hero. |
| 19 | FAQ no italics | Code updated | `InnerStories.tsx`. |
| 20 | SDP Group photos from sdp-legacy | Code updated | `InnerStories.tsx` images by milestone. |
| 21 | Stone becomes home title one colour/no italics | Code updated | `InnerStories.tsx`. |
| 22 | Experience Centre hero wider, two-line heading | Code updated; responsive visual check pending | Shared HeroBrief title max width increased, typography reduced. |
| 23 | Remove film description | Code updated | `ClientContactExperience.tsx`. |
| 24 | Experience gallery gaps and lightbox | Code updated | `PhotoGallery.tsx` and `ClientContactExperience.tsx`; 1px-style gutters. |
| 25 | FAQ section full width | Code updated | `ClientBriefShared.tsx`. |
| 26 | Contact form styling | Code updated | Shared `InlineEnquiry` form. |

## Verification and outstanding assets

- GitHub CI and deployed screenshots should be reviewed before sign-off.
- Product-specific catalog photography is **not** in the connected repo tree under `public/images/products` or any `Products` folder. Category images are references, not verified images of each named product.
- Three genuine, client-approved testimonial quotes are required to replace the clearly labeled pending cards.
- The original intended Collections hero photograph needs confirmation if `collections/lighting.jpg` is not the desired shot.
- The enquiry forms continue to open an email draft; no server-backed submission handling is configured in this change set.
