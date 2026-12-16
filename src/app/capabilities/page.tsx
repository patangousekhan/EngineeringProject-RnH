import { PageHero } from "@/components/page-hero";
import { Capabilities } from "@/components/sections/capabilities";
import { Testing } from "@/components/sections/testing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Capabilities – Equipment, Piping & Testing",
  description:
    "RnH Engineering & Projects' technical scope: engineering, fabrication, electrical and site work, rotating and static equipment, and mechanical, electrical and NDT testing.",
  path: "/capabilities",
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
