import { PageHero } from "@/components/page-hero";
import { Portfolio } from "@/components/sections/portfolio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Project References",
  description:
    "RnH Engineering & Projects was incorporated in November 2026. Project references are being compiled and will be published here.",
  path: "/projects",
  image: "/photos/service-erection.jpg",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero page="projects" />
      <Portfolio index="01" />
    </>
  );
}
