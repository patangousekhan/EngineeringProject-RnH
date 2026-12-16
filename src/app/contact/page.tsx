import { PageHero } from "@/components/page-hero";
import { Contact } from "@/components/sections/contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us – Bellary, Karnataka",
  description:
    "Contact RnH Engineering & Projects Pvt. Ltd. in Kampli, Hospet and Tornagallu, Bellary, Karnataka: phone, email, office addresses and an enquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero page="contact" />
      <Contact index="01" />
    </>
  );
}
