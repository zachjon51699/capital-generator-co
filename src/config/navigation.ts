export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Generators",
    href: "/generators/whole-home/",
    children: [
      {
        label: "Whole-Home Generators",
        href: "/generators/whole-home/",
        description: "Whole-home generator installation for Louisiana houses.",
      },
      {
        label: "Standby Generators",
        href: "/generators/standby/",
        description: "How automatic standby systems start, transfer, and shut down.",
      },
      {
        label: "Generator Sizing",
        href: "/generators/sizing/",
        description: "Load, HVAC, fuel, and service capacity — not square footage alone.",
      },
      {
        label: "Installation Cost",
        href: "/generators/installation-cost/",
        description: "The variables that shape a Louisiana standby installation budget.",
      },
      {
        label: "Natural Gas Generators",
        href: "/generators/natural-gas/",
        description: "Utility-fed fuel where natural gas is available at the home.",
      },
      {
        label: "Propane Generators",
        href: "/generators/propane/",
        description: "On-site LP fuel for homes without a gas meter.",
      },
      {
        label: "Generac",
        href: "/generators/generac/",
        description: "Planned Generac home standby lineup — not an authorized dealer today.",
      },
      {
        label: "Briggs & Stratton",
        href: "/generators/briggs-stratton/",
        description: "Planned Briggs & Stratton lineup — not an authorized dealer today.",
      },
      {
        label: "Kohler",
        href: "/generators/kohler/",
        description: "Planned Kohler lineup — not an authorized dealer today.",
      },
    ],
  },
  {
    label: "Services",
    href: "/services/residential-installation/",
    children: [
      {
        label: "Residential Installation",
        href: "/services/residential-installation/",
        description: "The path from consultation to a permitted install.",
      },
      {
        label: "Turnkey Generator Installation",
        href: "/services/turnkey-installation/",
        description: "One plan for equipment, transfer, fuel, pad, and startup.",
      },
      {
        label: "Automatic Transfer Switches",
        href: "/services/automatic-transfer-switches/",
        description: "How the home disconnects from the utility and connects to backup.",
      },
      {
        label: "Generator Replacement",
        href: "/services/generator-replacement/",
        description: "When an aging unit, pad, or transfer setup needs a new plan.",
      },
    ],
  },
  { label: "Service Areas", href: "/service-areas/" },
  {
    label: "Resources",
    href: "/resources/buying-guide/",
    children: [
      {
        label: "Generator Buying Guide",
        href: "/resources/buying-guide/",
      },
      { label: "Frequently Asked Questions", href: "/resources/faq/" },
      {
        label: "Hurricane Preparedness",
        href: "/resources/hurricane-preparedness/",
      },
      { label: "Blog", href: "/resources/blog/" },
    ],
  },
  { label: "About Us", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export const footerNav = {
  explore: [
    { label: "Whole-home generator installation", href: "/generators/whole-home/" },
    { label: "Standby generators", href: "/generators/standby/" },
    { label: "Generator sizing", href: "/generators/sizing/" },
    { label: "Installation cost", href: "/generators/installation-cost/" },
    { label: "Residential installation", href: "/services/residential-installation/" },
    { label: "Turnkey installation", href: "/services/turnkey-installation/" },
    { label: "Automatic transfer switches", href: "/services/automatic-transfer-switches/" },
    { label: "Generac", href: "/generators/generac/" },
    { label: "Briggs & Stratton", href: "/generators/briggs-stratton/" },
    { label: "Kohler", href: "/generators/kohler/" },
  ],
  resources: [
    { label: "Buying guide", href: "/resources/buying-guide/" },
    { label: "FAQs", href: "/resources/faq/" },
    { label: "Hurricane preparedness", href: "/resources/hurricane-preparedness/" },
    { label: "Blog", href: "/resources/blog/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy/" },
    { label: "Terms of Use", href: "/terms/" },
  ],
};
