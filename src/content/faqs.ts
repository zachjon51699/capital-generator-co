import type { FaqItem } from "@/types/content";

export const homepageFaqs: FaqItem[] = [
  {
    question: "Is Capital Generator Co. installing generators today?",
    answer:
      "Not yet. The company is validating demand and preparing a South Louisiana launch, currently anticipated for January 2027. You can register interest so we can share launch information. That registration is not a contract or a scheduled installation.",
  },
  {
    question: "Do you currently claim to be licensed, insured, or a factory-authorized dealer?",
    answer:
      "No. Those claims will appear on this site only after they are independently verified. We plan to represent Generac, Briggs & Stratton, and Kohler at launch. Educational pages about those products are informational and do not mean Capital Generator Co. is an authorized dealer today.",
  },
  {
    question: "What parts of Louisiana do you plan to serve?",
    answer:
      "The primary planned market is Greater Baton Rouge, with secondary planned coverage across the Northshore, Greater New Orleans, Lafayette and Acadiana, and Houma–Thibodaux. Individual city pages distinguish planned communities from any future active service areas.",
  },
  {
    question: "Can you size a generator from my home’s square footage?",
    answer:
      "No. Square footage is a weak proxy. A useful estimate starts with the loads you want to keep — especially air conditioning — plus fuel type, electrical service size, and whether you need essential-circuit or whole-home coverage.",
  },
  {
    question: "How much does a whole-home generator cost in Louisiana?",
    answer:
      "There is no honest single price. Equipment size, fuel, transfer-switch type, gas piping or propane, pad and placement, panel work, and local permitting all move the number. See our installation cost page for the variables, not a fabricated quote.",
  },
  {
    question: "Will a standby generator run my air conditioner?",
    answer:
      "Often yes, if the generator and transfer design are sized for the compressor’s starting and running load. Many undersized “whole-home” conversations fail on HVAC. That is a load-calculation question, not a marketing claim.",
  },
];

export const landingFaqs: FaqItem[] = [
  {
    question: "What happens after I register?",
    answer:
      "We record your contact details and the notes you share about your home. When launch information is ready, we follow up by the methods you consented to. You can ask to be removed at any time.",
  },
  {
    question: "Are you asking for a deposit?",
    answer:
      "No. Pre-launch registration does not require payment, a contract, or a scheduled site visit.",
  },
  {
    question: "I need a generator before the next hurricane. Can you install one now?",
    answer:
      "Capital Generator Co. is not offering installation yet. If you need work immediately, contact a currently licensed Louisiana installer. Our interest list is for homeowners planning ahead of our anticipated 2027 launch.",
  },
  {
    question: "Do you serve my city?",
    answer:
      "If your ZIP is in Greater Baton Rouge, the Northshore, Greater New Orleans, Lafayette, Houma, Thibodaux, or nearby communities listed on our service areas page, you are in the planned coverage map. Planned is not the same as active.",
  },
];

export const generalFaqs: FaqItem[] = [
  ...homepageFaqs,
  {
    question: "What is the difference between a standby generator and a portable generator?",
    answer:
      "A portable generator is typically moved into place, started by hand, and connected with cords or a manual interlock. Standby generators are permanently installed outdoor units that can start automatically and feed selected circuits through a transfer switch.",
  },
  {
    question: "Natural gas or propane — which is better in South Louisiana?",
    answer:
      "Neither is universally better. Natural gas can offer long runtime where the utility remains available. Propane is stored on site, which can matter if you do not have a gas meter. The property, not a brand preference, should decide.",
  },
  {
    question: "How long does installation usually take once a company is operating?",
    answer:
      "Industry timelines vary with permitting, utility coordination, equipment lead time, and site conditions. Treat any “installed in a weekend” promise with caution. We will publish Capital Generator Co. timelines only after we are performing the work.",
  },
  {
    question: "Do standby generators need maintenance?",
    answer:
      "Yes. Oil, filters, battery, exercise cycles, and periodic load testing are normal ownership tasks. Skipping them is a common reason a unit fails the first time the grid goes down.",
  },
  {
    question: "Will this website show customer reviews soon?",
    answer:
      "Only after real completed jobs exist and customers have actually written them. We will not publish placeholder ratings, invented testimonials, or copied reviews.",
  },
];
