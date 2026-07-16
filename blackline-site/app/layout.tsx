import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { metropolis, montserrat } from "./fonts";
import "./globals.css";

const siteUrl = "https://blacklineme.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Blackline Business Solutions — Technology & Supplies across the Middle East",
  description:
    "Blackline Business Solutions is a diversified partner across enterprise IT & cybersecurity, construction supplies and industrial supplies, serving buyers and vendors across the Middle East.",
  keywords: [
    "Blackline Business Solutions",
    "cybersecurity Middle East",
    "enterprise IT",
    "construction supplies",
    "industrial supplies",
    "MRO",
    "procurement",
  ],
  openGraph: {
    title: "Blackline Business Solutions",
    description:
      "Diversified strength across enterprise technology and essential supplies — cybersecurity, construction and industrial, for the Middle East.",
    url: siteUrl,
    siteName: "Blackline Business Solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blackline Business Solutions",
    description:
      "Diversified strength across enterprise technology and essential supplies for the Middle East.",
  },
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Blackline Business Solutions",
  url: siteUrl,
  email: "info@blacklineme.com",
  areaServed: "Middle East",
  description:
    "Diversified partner across enterprise IT & cybersecurity, construction supplies and industrial supplies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${metropolis.variable} ${montserrat.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
