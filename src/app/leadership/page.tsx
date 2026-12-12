import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Leadership } from "@/components/sections/leadership";
import { Vision } from "@/components/sections/vision";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the directors of RnH Engineering & Projects and the vision, mission and values that guide every job.",
  alternates: { canonical: "/leadership" },
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero page="leadership" />
      <Leadership index="01" />
      <Vision index="02" />
    </>
  );
}
