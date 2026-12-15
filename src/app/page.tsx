import type { Metadata } from "next";
import NextExperience from "@/components/mercure/NextExperience";
export const metadata: Metadata = {
  title: "Luxury Interior Designers in Bangalore | Mercure Homes",
  description: "Luxury interior designers in Bangalore specialising in custom furniture and decorative lighting. Part of the SDP Group. See our 18,000 sq ft Experience Centre.",
  alternates: { canonical: "https://mercurehomes.com/" },
  openGraph: {
    title: "Luxury Interior Designers in Bangalore | Mercure Homes",
    description: "Luxury interior designers in Bangalore specialising in custom furniture and decorative lighting. Part of the SDP Group. See our 18,000 sq ft Experience Centre.",
    url: "https://mercurehomes.com/",
    type: "website"
  }
};
const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://mercurehomes.com/#organization",
      "name": "Mercure Homes",
      "url": "https://mercurehomes.com/",
      "logo": "https://mercurehomes.com/brand/logos/mercure-full-white.svg",
      "description": "Mercure Homes is a luxury interior atelier in Bengaluru, India, specialising in custom furniture and decorative lighting, and part of the SDP Group.",
      "foundingDate": "2023",
      "email": "info@mercurehomes.com",
      "telephone": "+91-84310-01900",
      "parentOrganization": {
        "@type": "Organization",
        "name": "SDP Group",
        "subOrganization": [
          {
            "@type": "Organization",
            "name": "SDP Machines",
            "url": "https://sdpmachines.com/"
          },
          {
            "@type": "Organization",
            "name": "SDP Stones",
            "url": "https://sdpstones.com/"
          }
        ]
      },
      "sameAs": [
        "https://www.instagram.com/mercurehomes/",
        "https://www.youtube.com/@MercureHomes"
      ]
    },
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://mercurehomes.com/#experience-centre",
      "name": "Mercure Homes Experience Centre",
      "url": "https://mercurehomes.com/experience-centre",
      "parentOrganization": {
        "@id": "https://mercurehomes.com/#organization"
      },
      "telephone": "+91-84310-01900",
      "email": "info@mercurehomes.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "1st and 3rd Floor, Axis Inspiron, BTM 4th Stage",
        "addressLocality": "Bengaluru",
        "addressRegion": "Karnataka",
        "postalCode": "560076",
        "addressCountry": "IN"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "10:00",
          "closes": "19:00"
        }
      ],
      "areaServed": "IN"
    },
    {
      "@type": "WebSite",
      "@id": "https://mercurehomes.com/#website",
      "url": "https://mercurehomes.com/",
      "name": "Mercure Homes",
      "publisher": {
        "@id": "https://mercurehomes.com/#organization"
      }
    }
  ]
};
export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema).replace(/</g, "\\u003c") }} /><NextExperience page="home" /></>; }
