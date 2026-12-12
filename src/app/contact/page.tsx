import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Contact } from "@/components/sections/contact";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact RnH Engineering & Projects — phone, email, office addresses and an enquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero page="contact" />
      <Contact index="01" />
      <CtaBand />
    </>
  );
}
