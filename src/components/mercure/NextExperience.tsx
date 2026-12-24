"use client";
import { SmoothScroll } from "./motion";
import { Header } from "./Header";
import { Cursor } from "./Cursor";
import { Preloader } from "./Preloader";
import { ChapterRail } from "./ChapterRail";
import { EnquiryModal } from "./EnquiryModal";
import { Hero } from "./chapters/Hero";
import { Statement } from "./chapters/Statement";
import { CollectionsWheel } from "./wheel/CollectionsWheel";
import { Projects } from "./chapters/Projects";
import { Legacy } from "./chapters/Legacy";
import { Process } from "./chapters/Process";
import { Testimonials } from "./chapters/Testimonials";
import { Journal } from "./chapters/Journal";
import { Begin } from "./chapters/Begin";
import { ProfessionalPartnerships, ModularPage, TurnkeyPage } from "./ClientCollections";
import { ContactBrief, ExperienceCentreBrief } from "./ClientContactExperience";
import { CaseStudyBrief } from "./ClientCaseStudies";
import { CASE_STUDIES } from "./clientBriefData";
import { AboutPage, InnerLayout } from "./InnerPages";
import CollectionsArchive from "./CollectionsArchive";
import ProjectsShowcase from "./ProjectsShowcase";
import ArtOfMaking from "./ArtOfMaking";
import JournalPage from "./JournalPage";
import { ProjectDetailPage, ProcessPage, TeamPage, SDPGroupPage, ContactPage } from "./InnerStories";

type Page = "home" | "about" | "collections" | "projects" | "project" | "process" | "process-art-of-making" | "journal" | "team" | "sdp-group" | "contact" | "experience-centre" | "modular" | "turnkey";
export default function NextExperience({ page = "home", slug }: { page?: Page; slug?: string }) {
  return (
    <SmoothScroll>
      {page === "home" && <Preloader />}
      <Header />
      {page === "home" && <ChapterRail />}
      <Cursor />
      {page === "home" ? (
        <main>
          <Hero /><Statement /><CollectionsWheel /><Projects /><Legacy /><Process /><ProfessionalPartnerships /><Testimonials /><Journal /><Begin />
        </main>
      ) : page === "about" ? <AboutPage />
        : page === "collections" ? <CollectionsArchive />
        : page === "projects" ? <InnerLayout><ProjectsShowcase /></InnerLayout>
        : page === "project" ? (slug && CASE_STUDIES[slug] ? <CaseStudyBrief slug={slug} /> : <ProjectDetailPage slug={slug ?? ""} />)
        : page === "process" ? <ProcessPage />
        : page === "process-art-of-making" ? <ArtOfMaking />
        : page === "journal" ? <JournalPage />
        : page === "team" ? <TeamPage />
        : page === "sdp-group" ? <SDPGroupPage />
        : page === "modular" ? <ModularPage />
        : page === "turnkey" ? <TurnkeyPage />
        : page === "experience-centre" ? <ExperienceCentreBrief />
        : <ContactBrief />}
      <EnquiryModal />
    </SmoothScroll>
  );
}
