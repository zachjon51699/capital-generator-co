export type FaqItem = {
  question: string;
  answer: string;
};

export type CtaLink = {
  label: string;
  href: string;
};

export type ServicePage = {
  slug: string;
  path: string;
  navGroup: "generators" | "services" | "resources";
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  image: string;
  imageAlt: string;
  benefits: { title: string; body: string }[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: FaqItem[];
  related: CtaLink[];
};

export type LocationStatus = "planned" | "active";

export type LocationPage = {
  slug: string;
  name: string;
  parish: string;
  region: string;
  published: boolean;
  indexable: boolean;
  status: LocationStatus;
  summary: string;
  weather: string;
  backupBenefits: string;
  sizingNotes: string;
  costFactors: string;
  permitting: string;
  nearby: string[];
  faqs: FaqItem[];
  metaTitle: string;
  metaDescription: string;
};

export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: "cost" | "sizing" | "fuel" | "preparedness" | "ownership";
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  lede: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs?: FaqItem[];
  related: string[];
  sources?: { label: string; href: string }[];
};

export type BrandPage = {
  slug: "generac" | "briggs-stratton" | "kohler";
  name: string;
  path: string;
  published: boolean;
  authorizedDealer: false;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
};
