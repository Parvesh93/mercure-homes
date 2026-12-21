import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CASE_STUDIES } from "@/components/mercure/clientBriefData";
import NextExperience from "@/components/mercure/NextExperience";
const legacy:Record<string,string>={"hello-bali":"hello-bali-tamil-nadu","shriyaamvita":"shriyaamvita-kanakapura","grand-pavilion":"grand-pavilion-chandapura","ivory-court":"ivory-court-sadashivanagar"};
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
 const {slug}=await params; const data=CASE_STUDIES[legacy[slug]??slug];
 if(!data)return {};
 return {title:data.metaTitle,description:data.metaDescription,alternates:{canonical:"https://mercurehomes.com/projects/"+data.slug},
   openGraph:{title:data.metaTitle,description:data.metaDescription,...(data.image?{images:[data.image]}:{})}};
}
export default async function Page({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;
 if(legacy[slug])redirect("/projects/"+legacy[slug]);
 if(!CASE_STUDIES[slug] && !["model-flat-marketing-offices","mercure-studio"].includes(slug))notFound();
 return <NextExperience page="project" slug={slug}/>;
}
