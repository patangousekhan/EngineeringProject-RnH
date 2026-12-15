import { PageHero } from "@/components/page-hero";
import { Contact } from "@/components/sections/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact RnH Engineering & Projects: phone, email, office addresses and an enquiry form.",
  path: "/contact",
  image: "/photos/service-project.jpg",
});

export default function ContactPage() {
  return (
    <>
      <PageHero page="contact" />
      <Contact index="01" />
    </>
  );
}
