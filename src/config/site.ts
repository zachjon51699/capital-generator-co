export type OperatingMode = "prelaunch" | "operational";

export const site = {
  name: "Capitol Generators",
  legalName: "Capitol Generators",
  slogan: "Power When It Matters Most",
  domain: "https://capitolgenerators.com",
  anticipatedLaunch: "",
  operatingMode: "operational" as OperatingMode,
  publicAdvertisingEnabled: false,
  locale: "en_US",
  regionLabel: "South Louisiana",
  primaryMarket: "Greater Baton Rouge",
  secondaryMarkets: [
    "New Orleans",
    "Northshore",
    "Lafayette",
    "Houma",
    "Thibodaux",
  ],
  colors: {
    navy: "#10263D",
    orange: "#F97316",
    paper: "#F4F6F8",
  },
  contact: {
    phone: "225-475-9305",
    phoneHref: "tel:+12254759305",
    email: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "LA",
    postalCode: "",
  },
  social: {
    facebook: "",
    instagram: "",
    googleBusiness: "",
  },
  licensing: {
    verified: false,
    licenseNumber: "",
    insured: false,
  },
  manufacturers: {
    generac: { published: false, authorizedDealer: false },
    briggsStratton: { published: false, authorizedDealer: false },
    kohler: { published: false, authorizedDealer: false },
  },
  trust: {
    testimonialsEnabled: false,
    projectGalleryEnabled: false,
    financingEnabled: false,
    warrantiesEnabled: false,
  },
  pricing: {
    publishedRanges: false,
    ranges: [] as { item: string; range: string; notes: string }[],
  },
  announcement: {
    enabled: true,
    prelaunch:
      "Get a free generator quote for whole-home generator installation in Greater Baton Rouge.",
    operational:
      "Get a free generator quote for whole-home generator installation in Greater Baton Rouge.",
  },
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  },
  crm: {
    provider: "gohighlevel",
    webhookUrl: process.env.GHL_WEBHOOK_URL ?? "",
    webhookSecret: process.env.GHL_WEBHOOK_SECRET ?? "",
  },
} as const;

export function isPrelaunch() {
  return site.operatingMode === "prelaunch";
}

export function hasPhone() {
  return Boolean(site.contact.phone && site.contact.phoneHref);
}

export function hasEmail() {
  return Boolean(site.contact.email);
}

export function hasAddress() {
  return Boolean(site.contact.addressLine1 && site.contact.city);
}

export function canShowLocalBusinessSchema() {
  return (
    site.operatingMode === "operational" &&
    hasAddress() &&
    site.licensing.verified
  );
}

export function canShowClickToCall() {
  return site.operatingMode === "operational" && hasPhone();
}

export function ctas() {
  return {
    primary: { label: "Get a Free Generator Quote", href: "/free-consultation/" },
    secondary: { label: "Find the Right Generator for Your Home", href: "/generators/sizing/" },
    nav: { label: "Request a Free Consultation", href: "/free-consultation/" },
    mobile: { label: "Get a Free Generator Quote", href: "#register" },
    formTitle: "Get a free generator quote",
    formSubmit: "Get My Generator Estimate",
    success:
      "Thank you. We received your request and will follow up using the contact details you provided.",
    interestLabel: "Get a Free Generator Quote",
  };
}

export const prelaunchDisclosure =
  "Submitting this form requests a follow-up about residential standby generator installation. It does not create a contract or require a deposit.";
