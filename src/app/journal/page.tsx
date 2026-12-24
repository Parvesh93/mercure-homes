import type { Metadata } from "next";
import NextExperience from "@/components/mercure/NextExperience";

export const metadata: Metadata = {
  title: "Journal | Materials, Design & Craft | Mercure Homes",
  description: "Discover notes from the Mercure Homes atelier on luxury interiors, considered materials, project planning and craftsmanship in Bengaluru.",
};

export default function Page() {
  return <NextExperience page="journal" />;
}
