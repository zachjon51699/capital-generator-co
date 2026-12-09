import { site } from "@/config/site";
import type { BrandPage } from "@/types/content";

export const plannedManufacturerLineup =
  "At launch, Capitol Generators plans to represent Generac, Briggs & Stratton, and Kohler home standby generators. We are not an authorized dealer for those manufacturers today. Dealer, warranty, and certified-installer claims will appear only after those relationships are confirmed.";

export const brands: BrandPage[] = [
  {
    slug: "generac",
    name: "Generac",
    path: "/generators/generac/",
    published: site.manufacturers.generac.published,
    authorizedDealer: false,
    title: "Generac home standby generators",
    metaTitle: "Generac Generators Baton Rouge | Capitol Generators",
    metaDescription:
      "Generac home standby generators for South Louisiana homes. Capitol Generators plans to represent Generac at launch and is not an authorized dealer today.",
    h1: "Generac whole-home generator installation (educational)",
    lede: "Generac is the brand many homeowners use as a stand-in for automatic standby power. Capitol Generators plans to represent Generac home standby generators. This page is educational. We are not an authorized Generac dealer today, and we do not sell, warrant, or install Generac products until that relationship is confirmed.",
    image: "/images/generac-home-standby.jpg",
    imageAlt:
      "Beige Generac-style residential standby generator on a concrete pad beside a brick Louisiana home with live oaks",
    sections: [
      {
        heading: "What homeowners usually mean",
        paragraphs: [
          "In residential search, “Generac” often stands in for the whole category of automatic standby generators. The company popularized air-cooled home standby units in the United States. Name recognition is not the same as a dealer relationship.",
          "If you are comparing models, read the manufacturer’s current specifications for the fuel you will actually use, the transfer equipment listed with that model, and the installation clearances. Do not treat a third-party website as a spec sheet.",
        ],
      },
      {
        heading: "Planned representation",
        paragraphs: [
          "Our planned lineup includes Generac alongside Briggs & Stratton and Kohler so a home can be matched to load, fuel, and site constraints — not to a single logo. Until a verified Generac relationship exists, this URL stays noindexed, out of the sitemap, and free of authorized-dealer badges.",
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
    title: "Briggs & Stratton standby generators",
    metaTitle: "Briggs & Stratton Generators | Capitol Generators",
    metaDescription:
      "Briggs & Stratton home standby generators for South Louisiana. Capitol Generators plans to represent Briggs & Stratton at launch and is not an authorized dealer today.",
    h1: "Briggs & Stratton whole-home generator installation (educational)",
    lede: "Briggs & Stratton manufactures standby generators used on residential properties. Capitol Generators plans to represent Briggs & Stratton. This page is educational. We are not an authorized Briggs & Stratton dealer today.",
    image: "/images/briggs-stratton-home-standby.jpg",
    imageAlt:
      "Light gray Briggs & Stratton-style residential standby generator on a pad beside a painted Louisiana cottage",
    sections: [
      {
        heading: "Read the manufacturer, not a sales badge",
        paragraphs: [
          "As with any brand, fuel ratings, enclosure type, and listed transfer switches have to come from current manufacturer literature. Educational mentions on this site are not a product catalog and not an offer to sell.",
        ],
      },
      {
        heading: "Planned representation",
        paragraphs: [
          "Briggs & Stratton is part of the three-brand lineup we intend to offer with Generac and Kohler. This page stays unpublished in the sitemap and is served with noindex until a verified relationship exists. We do not use official manufacturer logos as dealer badges without permission.",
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
    title: "Kohler home standby generators",
    metaTitle: "Kohler Generators | Capitol Generators",
    metaDescription:
      "Kohler residential standby generators for South Louisiana. Capitol Generators plans to represent Kohler at launch and is not an authorized dealer today.",
    h1: "Kohler whole-home generator installation (educational)",
    lede: "Kohler (including the broader Kohler/Rehlko power organization) manufactures residential standby generators. Capitol Generators plans to represent Kohler. This page is educational. We are not an authorized Kohler dealer today.",
    image: "/images/kohler-home-standby.jpg",
    imageAlt:
      "Charcoal gray Kohler-style residential standby generator on a concrete pad beside a raised brick Louisiana home",
    sections: [
      {
        heading: "Educational only",
        paragraphs: [
          "Kohler units are often discussed for homeowners comparing premium standby options. Comparison shopping should use manufacturer specifications, local fuel, and a load calculation — not a dealer badge on a website that has not earned it.",
        ],
      },
      {
        heading: "Planned representation",
        paragraphs: [
          "Kohler is part of the planned Generac, Briggs & Stratton, and Kohler lineup. No authorized-dealer, certified-installer, or partner language applies until configuration says otherwise. This route is noindexed until then.",
        ],
      },
    ],
  },
];

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}
