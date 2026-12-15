import type { Metadata } from "next";
import { Radio_Canada, Radio_Canada_Big, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { serializeJsonLd } from "@/lib/json-ld";
import "./globals.css";

const THEME_INIT_SCRIPT = `(function(){try{var key="interactup-theme";var stored=localStorage.getItem(key);var theme=stored==="light"||stored==="dark"?stored:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var root=document.documentElement;root.dataset.theme=theme;root.classList.toggle("dark",theme==="dark");root.style.colorScheme=theme;}catch(e){}})();`;

const radioCanada = Radio_Canada({
  subsets: ["latin"],
  variable: "--font-radio-canada",
  display: "swap",
});

const radioCanadaBig = Radio_Canada_Big({
  subsets: ["latin"],
  variable: "--font-radio-canada-big",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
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
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${radioCanada.variable} ${radioCanadaBig.variable} ${playfair.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-transparent font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(NGO_SCHEMA) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
