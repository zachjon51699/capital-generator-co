export type OperatingMode = "prelaunch" | "operational";

export const site = {
  name: "Capital Generator Co.",
  legalName: "Capital Generator Co.",
  slogan: "Power When It Matters Most",
  domain: "https://www.capitalgeneratorco.com",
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
    phone: "",
    phoneHref: "",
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
  announcement: {
    enabled: true,
    prelaunch:
      "Request a free consultation for whole-home generator installation across South Louisiana.",
    operational:
      "Request a free consultation for whole-home generator installation across South Louisiana.",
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
    primary: { label: "Request a Free Consultation", href: "/free-consultation/" },
    secondary: { label: "How Generator Sizing Works", href: "/generators/sizing/" },
    nav: { label: "Request a Free Consultation", href: "/free-consultation/" },
    mobile: { label: "Request a Free Consultation", href: "/free-consultation/" },
    formTitle: "Request a free consultation",
    formSubmit: "Request a Free Consultation",
    success:
      "Thank you. We received your request and will follow up using the contact details you provided.",
    interestLabel: "Request a Free Consultation",
  };
}

export const prelaunchDisclosure =
  "Submitting this form requests a follow-up about residential standby generator installation. It does not create a contract or require a deposit. License, insurance, and authorized-dealer claims appear on this site only after they are independently verified.";
