import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Barlow_Condensed, IBM_Plex_Mono, Manrope } from "next/font/google";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import "./globals.css";

const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description =
  "RnH Engineering & Projects Private Limited — integrated engineering, fabrication, erection, testing and maintenance from concept to commissioning. Turnkey, EPC, LSTK, BOT/BOOT and Man-days contracts. Headquartered in Kampli, Hospet, Bellary, Karnataka.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rnheprojects.com"),
  title: {
    default: "RnH Engineering & Projects | Where Engineering Meets Execution",
    template: "%s | RnH Engineering & Projects",
  },
  description,
  applicationName: "RnH Engineering & Projects",
  keywords: [
    "RnH Engineering & Projects",
    "engineering company Karnataka",
    "fabrication",
    "erection and commissioning",
    "industrial maintenance",
    "EPC contractor",
    "LSTK",
    "turnkey projects",
    "rotating equipment",
    "static equipment",
    "piping fabrication",
    "structural steel",
    "NDT testing",
    "Hospet",
    "Bellary",
    "Karnataka",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "RnH Engineering & Projects — Where Engineering Meets Execution",
    description:
      "Engineering | Fabrication | Erection | Testing | Maintenance — one accountable partner from concept to commissioning.",
    type: "website",
    url: "/",
    siteName: "RnH Engineering & Projects",
    locale: "en_IN",
    images: [{ url: "/photos/hero.jpg", width: 3240, height: 2160 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RnH Engineering & Projects",
    description: "Where Engineering Meets Execution.",
    images: ["/photos/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f4c5c",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RnH Engineering & Projects Private Limited",
  url: "https://www.rnheprojects.com",
  logo: "https://www.rnheprojects.com/logo.jpeg",
  email: "info.rnheprojects@gmail.com",
  telephone: "+91 9187808100",
  taxID: "29AAQCR5847P1Z5",
  identifier: [
    { "@type": "PropertyValue", propertyID: "CIN", value: "U71100KA2026PTC232138" },
    { "@type": "PropertyValue", propertyID: "GSTIN", value: "29AAQCR5847P1Z5" },
  ],
  foundingDate: "2026-11-27",
  sameAs: ["https://www.linkedin.com/company/rnheprojects"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ground Floor, PID No. 20-527-13, Ashraya Colony, Kampli",
    addressLocality: "Hospet, Bellary",
    postalCode: "583132",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <div className="intro-curtain" aria-hidden>
          <div className="intro-curtain__inner">
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={72}
              height={72}
              className="rounded-sm bg-white p-1.5"
              loading="eager"
            />
            <span className="font-mono text-[11px] tracking-[0.3em] text-white/60 uppercase">
              Engineering meets execution
            </span>
            <span className="intro-curtain__bar" />
          </div>
        </div>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:bg-amber focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-950"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Providers>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
