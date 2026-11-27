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
    default: "Whole Home Generator Installation Louisiana | Capital Generator Co.",
    template: "%s | Capital Generator Co.",
  },
  description:
    "Explore whole-home standby generator solutions for South Louisiana. Learn about generator sizing, installation costs and backup power options with Capital Generator Co.",
  applicationName: site.name,
  keywords: [
    "generator installation Louisiana",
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
