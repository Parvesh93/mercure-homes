import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NextExperience from "@/components/mercure/NextExperience";
const pages:Record<string,{title:string;description:string;page:"modular"|"turnkey"}>={
 "modular-kitchens-wardrobes":{title:"Luxury Modular Kitchens and Wardrobes in Bangalore | Mercure Homes",description:"Explore made-to-measure kitchens and wardrobes, designed and manufactured in-house by Mercure Homes in Bengaluru.",page:"modular"},
 "turnkey-interiors":{title:"Turnkey Interior Design in Bangalore | Mercure Homes",description:"One Mercure team designs, makes and installs your whole home, from first sketch to handover.",page:"turnkey"},
};
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const entry=pages[slug];return entry?{title:entry.title,description:entry.description,alternates:{canonical:"https://mercurehomes.com/collections/"+slug}}:{};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const entry=pages[slug];if(!entry)return <NextExperience page="collections"/>;return <NextExperience page={entry.page}/>;}
