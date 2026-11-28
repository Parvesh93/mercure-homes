import NextExperience from "@/components/mercure/NextExperience";
export default async function Page({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;return <NextExperience page="project" slug={slug} />;}
