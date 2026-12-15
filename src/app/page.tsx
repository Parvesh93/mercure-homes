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
export default function Page() { return <NextExperience page="home" />; }
