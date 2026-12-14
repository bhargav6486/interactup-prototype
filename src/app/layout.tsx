import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://interactup.in"),
  title: {
    default: "InteractUp — Where Nervous Talkers Become National Leaders",
    template: "%s | InteractUp",
  },
  description:
    "Registered national-level youth NGO building a pan-India leadership, career, and public speaking ecosystem. 6,000+ members, 45+ campus chapters, 100% free.",
  openGraph: {
    title: "InteractUp — Where Nervous Talkers Become National Leaders",
    description:
      "Pan-India youth leadership, public speaking, live corporate projects, and campus chapters—100% free and inclusive.",
    type: "website",
    locale: "en_IN",
  },
};

import { CONTACT } from "@/data/contact";

const NGO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": `${CONTACT.siteUrl}/#organization`,
  name: CONTACT.organizationName,
  description:
    "Registered national-level youth NGO building a pan-India leadership, career, and public speaking ecosystem—100% free and inclusive.",
  url: CONTACT.siteUrl,
  logo: `${CONTACT.siteUrl}/opengraph-image`,
  telephone: CONTACT.phone,
  sameAs: [CONTACT.linkedinUrl, CONTACT.instagramUrl],
  areaServed: "IN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-transparent font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(NGO_SCHEMA) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
