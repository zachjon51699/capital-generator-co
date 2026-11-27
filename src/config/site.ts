export type OperatingMode = "prelaunch" | "operational";

export const site = {
  name: "Capital Generator Co.",
  legalName: "Capital Generator Co.",
  slogan: "Power When It Matters Most",
  domain: "https://www.capitalgeneratorco.com",
  anticipatedLaunch: "January 2027",
  operatingMode: "prelaunch" as OperatingMode,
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
      "Capital Generator Co. is preparing to serve South Louisiana. Register your interest for launch information. Anticipated launch: January 2027.",
    operational: "",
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
  if (site.operatingMode === "operational") {
    return {
      primary: { label: "Request a Free Estimate", href: "/contact/" },
      secondary: { label: "How Generator Sizing Works", href: "/generators/sizing/" },
      nav: { label: "Request a Free Estimate", href: "/contact/" },
      mobile: { label: "Request a Free Estimate", href: "/contact/" },
      formTitle: "Request a free estimate",
      formSubmit: "Request a Free Estimate",
      success:
        "Thank you. Your estimate request was received. A team member will follow up using the contact details you provided.",
      interestLabel: "Schedule a Free Consultation",
    };
  }

  return {
    primary: { label: "Register Your Interest", href: "/free-consultation/" },
    secondary: { label: "How Generator Sizing Works", href: "/generators/sizing/" },
    nav: { label: "Register Your Interest", href: "/free-consultation/" },
    mobile: { label: "Join the Interest List", href: "/free-consultation/" },
    formTitle: "Join the interest list",
    formSubmit: "Register Your Interest",
    success:
      "Thank you. Your interest was recorded. We will follow up with launch information using the contact details you provided. This is not a contract, deposit, or installation booking.",
    interestLabel: "Request Launch Information",
  };
}

export const prelaunchDisclosure =
  "Capital Generator Co. is preparing to offer residential standby generator installation in South Louisiana. Planned services are not currently available. Submitting this form does not create a contract, require a deposit, or schedule installation. We do not currently advertise as a licensed contractor, authorized manufacturer dealer, or insured installer. Those claims will appear only after they are independently verified.";
