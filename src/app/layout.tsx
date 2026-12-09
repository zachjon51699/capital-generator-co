import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { TagManager } from "@/components/analytics/TagManager";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/config/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `Generator Installation Baton Rouge, LA | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Whole-home generator installation in Baton Rouge, Prairieville, Gonzales and surrounding areas. Contact Capitol Generators for a free generator quote.",
  applicationName: site.name,
  keywords: [
    "whole home generator installation",
    "whole-home generator installation Louisiana",
    "generator installation Louisiana",
    "standby generator installation",
    "generator installation Baton Rouge",
    "whole-home generators Baton Rouge",
    "standby generator installation Baton Rouge",
    "Generac generators Baton Rouge",
    "standby generators Louisiana",
    "residential generator installation",
    "hurricane backup power",
    "Generac generators Louisiana",
    "Briggs and Stratton standby generators",
    "Kohler generators Louisiana",
  ],
  openGraph: {
    siteName: site.name,
    locale: site.locale,
    type: "website",
    url: site.domain,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-sans text-navy">
        <TagManager />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        {children}
      </body>
    </html>
  );
}
