import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteName, getSiteUrl } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const siteName = getSiteName();
  const siteUrl = await getSiteUrl();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${siteName} | Northwest Louisiana Home Services`,
      template: `%s | ${siteName}`,
    },
    description:
      "Independent matching and quote network for construction, HVAC, electrical, plumbing, roofing, restoration, tree work, pest control, and fencing or concrete in Shreveport, Bossier City, and nearby Northwest Louisiana cities.",
    applicationName: siteName,
    alternates: { canonical: "/" },
    other: {
      "p:domain_verify": "2a9922c877cd533e853076616e0916bd",
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${sourceSans.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
