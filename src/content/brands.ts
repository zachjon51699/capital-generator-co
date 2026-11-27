import { site } from "@/config/site";
import type { BrandPage } from "@/types/content";

export const brands: BrandPage[] = [
  {
    slug: "generac",
    name: "Generac",
    path: "/generators/generac/",
    published: site.manufacturers.generac.published,
    authorizedDealer: false,
    title: "Generac home standby generators (educational)",
    metaTitle: "Generac Generators — Educational Overview | Capital Generator Co.",
    metaDescription:
      "Educational overview of Generac home standby generators. Capital Generator Co. is not an authorized Generac dealer.",
    h1: "Generac home standby generators",
    lede: "Generac is a widely known manufacturer of residential standby generators. This page is educational. Capital Generator Co. is not an authorized Generac dealer and does not sell, warrant, or install Generac products at this time.",
    sections: [
      {
        heading: "What homeowners usually mean",
        paragraphs: [
          "In residential search, “Generac” often stands in for the whole category of automatic standby generators. The company popularized air-cooled home standby units in the United States. Name recognition is not the same as a dealer relationship.",
          "If you are comparing models, read the manufacturer’s current specifications for the fuel you will actually use, the transfer equipment listed with that model, and the installation clearances. Do not treat a third-party website as a spec sheet.",
        ],
      },
      {
        heading: "Our status",
        paragraphs: [
          "This page is noindexed until a verified manufacturer relationship exists. We will not display Generac logos, “authorized dealer” badges, or certification claims. If that relationship is established later, this page can be updated from site configuration without a redesign.",
        ],
      },
    ],
  },
  {
    slug: "briggs-stratton",
    name: "Briggs & Stratton",
    path: "/generators/briggs-stratton/",
    published: site.manufacturers.briggsStratton.published,
    authorizedDealer: false,
    title: "Briggs & Stratton standby generators (educational)",
    metaTitle: "Briggs & Stratton Generators — Educational Overview | Capital Generator Co.",
    metaDescription:
      "Educational overview of Briggs & Stratton home standby generators. Capital Generator Co. is not an authorized dealer.",
    h1: "Briggs & Stratton home standby generators",
    lede: "Briggs & Stratton manufactures standby generators used on residential properties. This page is educational. Capital Generator Co. is not an authorized Briggs & Stratton dealer.",
    sections: [
      {
        heading: "Read the manufacturer, not a sales badge",
        paragraphs: [
          "As with any brand, fuel ratings, enclosure type, and listed transfer switches have to come from current manufacturer literature. Educational mentions on this site are not a product catalog and not an offer to sell.",
        ],
      },
      {
        heading: "Our status",
        paragraphs: [
          "This page stays unpublished in the sitemap and is served with noindex until a verified relationship exists. We do not use manufacturer logos without permission.",
        ],
      },
    ],
  },
  {
    slug: "kohler",
    name: "Kohler",
    path: "/generators/kohler/",
    published: site.manufacturers.kohler.published,
    authorizedDealer: false,
    title: "Kohler home standby generators (educational)",
    metaTitle: "Kohler Generators — Educational Overview | Capital Generator Co.",
    metaDescription:
      "Educational overview of Kohler residential standby generators. Capital Generator Co. is not an authorized Kohler dealer.",
    h1: "Kohler home standby generators",
    lede: "Kohler (including the broader Kohler/Rehlko power organization) manufactures residential standby generators. This page is educational. Capital Generator Co. is not an authorized Kohler dealer.",
    sections: [
      {
        heading: "Educational only",
        paragraphs: [
          "Kohler units are often discussed for homeowners comparing premium standby options. Comparison shopping should use manufacturer specifications, local fuel, and a load calculation — not a dealer badge on a website that has not earned it.",
        ],
      },
      {
        heading: "Our status",
        paragraphs: [
          "No authorized-dealer, certified-installer, or partner language applies. This route is noindexed until configuration says otherwise.",
        ],
      },
    ],
  },
];

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}
