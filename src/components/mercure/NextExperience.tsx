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
import { AboutPage, InnerLayout } from "./InnerPages";
import CollectionsArchive from "./CollectionsArchive";
import ProjectsShowcase from "./ProjectsShowcase";
import { ProjectDetailPage, ProcessPage, TeamPage, SDPGroupPage, ContactPage } from "./InnerStories";

type Page = "home" | "about" | "collections" | "projects" | "project" | "process" | "team" | "sdp-group" | "contact";
export default function NextExperience({ page = "home", slug }: { page?: Page; slug?: string }) {
  return (
    <SmoothScroll>
      {page === "home" && <Preloader />}
      <Header />
      {page === "home" && <ChapterRail />}
      <Cursor />
      {page === "home" ? (
        <main>
          <Hero /><Statement /><CollectionsWheel /><Projects /><Legacy /><Process /><Testimonials /><Journal /><Begin />
        </main>
      ) : page === "about" ? <AboutPage />
        : page === "collections" ? <CollectionsArchive />
        : page === "projects" ? <InnerLayout><ProjectsShowcase /></InnerLayout>
        : page === "project" ? <ProjectDetailPage slug={slug ?? ""} />
        : page === "process" ? <ProcessPage />
        : page === "team" ? <TeamPage />
        : page === "sdp-group" ? <SDPGroupPage />
        : <ContactPage />}
      <EnquiryModal />
    </SmoothScroll>
  );
}
