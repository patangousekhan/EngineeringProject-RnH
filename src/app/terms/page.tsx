import { PageHero } from "@/components/page-hero";
import { LegalPage, type LegalSection } from "@/components/legal-page";
import { company } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: "The terms that apply when you use the RnH Engineering & Projects website.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    body: [
      `These terms apply to your use of ${company.website}, operated by ${company.name}. By using the website you agree to them. If you do not agree, please do not use the website.`,
    ],
  },
  {
    heading: "Information on this website",
    body: [
      "The website describes our services and capabilities for general information. It is not an offer to contract. Scope, price, schedule and responsibilities for any job are agreed only in a written quotation, purchase order or contract signed by both parties.",
      "We try to keep the information accurate and up to date, but we do not guarantee that it is complete or free of errors. Photographs are illustrative and do not depict RnH projects or staff, except the photographs of our directors.",
    ],
  },
  {
    heading: "Enquiries",
    body: [
      "When you send an enquiry, please give accurate details and do not include confidential drawings or documents in the form. We will request them separately if needed. Sending an enquiry does not create a contract or an obligation for either party.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "The RnH name, logo and the text of this website belong to RnH Engineering & Projects Private Limited. You may not copy or reuse them for commercial purposes without our written permission.",
    ],
  },
  {
    heading: "Links to other websites",
    body: [
      "The website links to services such as LinkedIn, WhatsApp and Google Maps. We are not responsible for the content or privacy practices of those websites.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "To the extent permitted by law, we are not liable for any loss arising from use of, or reliance on, the information on this website. This does not limit our obligations under any contract we sign with you.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      "These terms are governed by the laws of India. Any dispute relating to this website is subject to the jurisdiction of the courts in Karnataka.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero page="terms" />
      <LegalPage updated="15 December 2026" sections={sections} />
    </>
  );
}
