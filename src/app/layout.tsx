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
    default: "Whole-Home Generator Installation in Louisiana | Capital Generator Co.",
    template: "%s | Capital Generator Co.",
  },
  description:
    "Whole-home generator installation for South Louisiana homes. Learn standby generator sizing, installation costs, and backup power options with Capital Generator Co.",
  applicationName: site.name,
    keywords: [
    "whole home generator installation",
    "whole-home generator installation Louisiana",
    "generator installation Louisiana",
    "standby generator installation",
    "whole-home generators Baton Rouge",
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
