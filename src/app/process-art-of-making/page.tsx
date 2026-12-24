import type { Metadata } from "next";
import NextExperience from "@/components/mercure/NextExperience";

export const metadata: Metadata = {
  title: "The Art of Making | Mercure Homes — Process Concept Preview",
  description: "Explore the Art of Making, a cinematic alternative for the Mercure Homes process page.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <NextExperience page="process-art-of-making" />;
}
