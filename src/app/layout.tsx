import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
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
      <body className="flex min-h-full flex-col bg-ivory font-sans text-ink">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
