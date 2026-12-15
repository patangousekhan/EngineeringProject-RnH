import { LegalPage, type LegalSection } from "@/components/legal-page";
import { company } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "The terms and conditions that apply when you use the RnH Engineering & Projects website or send us an enquiry.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    heading: "Acceptance of Terms",
    body: [
      `By accessing or using ${company.website} (the "Website"), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use the Website. These terms apply to all visitors, including businesses and individuals who browse the Website or send us an enquiry.`,
    ],
  },
  {
    heading: "About Us",
    body: [
      `The Website is operated by ${company.name} ("RnH", "we", "us" or "our"), a private limited company incorporated in India (CIN ${company.cin}), with its head office in Kampli, Hospet, Bellary, Karnataka. We provide engineering, fabrication, erection, testing and maintenance services for industrial and commercial clients.`,
    ],
  },
  {
    heading: "Use of the Website",
    body: [
      "You may use the Website only for lawful purposes and in a way that does not affect anyone else's use of it. You must not:",
      [
        "Attempt to gain unauthorised access to the Website, its servers or any connected system",
        "Introduce viruses, malware or any other harmful code",
        "Copy, scrape or harvest content or contact details from the Website by automated means",
        "Send false, misleading or spam enquiries, or impersonate any person or company",
        "Use the Website in any way that breaks any applicable law or regulation",
      ],
    ],
  },
  {
    heading: "Information on the Website",
    body: [
      "Content on the Website, including descriptions of our services, capabilities, industries and processes, is provided for general information only. It is not professional engineering advice and should not be relied on for design, safety or purchasing decisions without a specific assessment of your site and requirement.",
      "We make reasonable efforts to keep the information accurate and up to date, but we do not guarantee that it is complete, current or free of errors. Images on the Website are for representation only.",
    ],
  },
  {
    heading: "Quotations, Orders & Contracts",
    body: [
      "Nothing on the Website is an offer to supply goods or services. Any work we carry out is governed only by a written quotation, purchase order or contract agreed by both parties.",
      [
        "Scope, specifications, price, schedule, payment terms and warranties are as stated in that written document",
        "Quotations are valid for the period stated on them and may depend on a site survey or approved drawings",
        "Prices are exclusive of GST and other applicable taxes unless stated otherwise",
        "If the written contract differs from anything on the Website, the written contract prevails",
      ],
    ],
  },
  {
    heading: "Enquiries & Submissions",
    body: [
      "When you contact us through the enquiry form, email, phone or WhatsApp, you agree to give accurate information. Please do not send confidential drawings, specifications or commercial documents through the enquiry form; we will request them separately and can sign a non-disclosure agreement where needed.",
      "Sending an enquiry does not create a contract or any obligation on either party. We may decline any enquiry at our discretion.",
    ],
  },
  {
    heading: "Intellectual Property",
    body: [
      `The RnH name, logo, text, layout and design of the Website are owned by or licensed to ${company.name} and are protected by Indian intellectual property laws. You may view and print pages for your own reference, but you may not copy, reproduce, modify or use them for any commercial purpose without our prior written permission.`,
    ],
  },
  {
    heading: "Third-Party Links & Services",
    body: [
      "The Website links to or uses third-party services such as LinkedIn, WhatsApp, Google Maps and our form provider. These are provided for convenience only. We do not control and are not responsible for their content, availability or privacy practices, and your use of them is governed by their own terms.",
    ],
  },
  {
    heading: "Disclaimer of Warranties",
    body: [
      'The Website is provided on an "as is" and "as available" basis. To the fullest extent permitted by law, we make no warranties of any kind about the Website, including that it will be uninterrupted, secure or free of viruses or errors.',
    ],
  },
  {
    heading: "Limitation of Liability",
    body: [
      "To the fullest extent permitted by law, RnH will not be liable for any direct, indirect, incidental or consequential loss or damage arising from your use of, or inability to use, the Website or reliance on its content. This does not limit our obligations under any written contract we sign with you, or any liability that cannot be excluded under Indian law.",
    ],
  },
  {
    heading: "Indemnity",
    body: [
      "You agree to indemnify RnH against any claim, loss or expense arising from your misuse of the Website or your breach of these terms.",
    ],
  },
  {
    heading: "Privacy",
    body: [
      "Your use of the Website is also governed by our Privacy Policy, which explains how we collect, use and protect the personal data you share with us.",
    ],
  },
  {
    heading: "Changes to These Terms",
    body: [
      "We may update these terms from time to time. The updated version will be posted on this page with a new \"Last updated\" date. Continued use of the Website after changes are posted means you accept the updated terms.",
    ],
  },
  {
    heading: "Governing Law & Jurisdiction",
    body: [
      "These terms are governed by the laws of India. Any dispute arising from or relating to the Website is subject to the exclusive jurisdiction of the competent courts at Bellary (Ballari), Karnataka.",
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" updated="15 December 2026" sections={sections} />;
}
