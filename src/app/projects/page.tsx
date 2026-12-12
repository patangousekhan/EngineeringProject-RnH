import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Process } from "@/components/sections/process";
import { Portfolio } from "@/components/sections/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "How RnH delivers projects from enquiry to handover, and how to request project references.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero page="projects" />
      <Process index="01" />
      <Portfolio index="02" />
    </>
  );
}
