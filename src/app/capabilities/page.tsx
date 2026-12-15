import { PageHero } from "@/components/page-hero";
import { Capabilities } from "@/components/sections/capabilities";
import { Testing } from "@/components/sections/testing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Capabilities",
  description:
    "Technical scope across engineering, fabrication, electrical and site work, rotating and static equipment, and mechanical, electrical and NDT testing.",
  path: "/capabilities",
  image: "/photos/service-fabrication.jpg",
});

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero page="capabilities" />
      <Capabilities index="01" />
      <Testing />
    </>
  );
}
