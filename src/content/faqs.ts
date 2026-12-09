import type { FaqItem } from "@/types/content";

export const homepageFaqs: FaqItem[] = [
  {
    question: "Do you install whole-home generators in Baton Rouge?",
    answer:
      "Yes. Capitol Generators consults with Greater Baton Rouge homeowners on whole-home generator installation — standby equipment, automatic transfer switches, fuel, and sizing. Request a free generator quote to get started.",
  },
  {
    question: "How do I get a free generator quote?",
    answer:
      "Use the form on this page. Tell us the city, ZIP, fuel if you know it, and what you want to keep running during an outage. We follow up using the contact details you provide. Submitting the form does not book an installation or require a deposit.",
  },
  {
    question: "What parts of Louisiana do you serve?",
    answer:
      "The primary market is Greater Baton Rouge, including Prairieville, Gonzales, Denham Springs, Zachary, Central, and nearby west-bank and Ascension communities. Secondary coverage includes the Northshore, Greater New Orleans, Lafayette, Houma, and Thibodaux.",
  },
  {
    question: "Can you size a generator from my home’s square footage?",
    answer:
      "No. Square footage is a weak proxy. A useful estimate starts with the loads you want to keep — especially air conditioning — plus fuel type, electrical service size, and whether you need essential-circuit or whole-home coverage.",
  },
  {
    question: "How much does whole-house generator installation cost?",
    answer:
      "There is no honest single price. Equipment size, transfer-switch type, gas piping or propane, pad and placement, panel work, and local permitting all move the number. See our installation cost page for the buckets, then request a quote for your house.",
  },
  {
    question: "Will a standby generator run my air conditioner?",
    answer:
      "Often yes, if the generator and transfer design are sized for the compressor’s starting and running load. Many undersized “whole-home” conversations fail on HVAC. That is a load-calculation question, not a slogan.",
  },
  {
    question: "Do you sell Generac generators in Baton Rouge?",
    answer:
      "Capitol Generators plans to represent Generac, Briggs & Stratton, and Kohler. Educational pages about those products do not mean we are an authorized dealer today. Dealer claims appear only after they are verified.",
  },
];

export const landingFaqs: FaqItem[] = [
  {
    question: "What happens after I submit this form?",
    answer:
      "We record your contact details and the notes you share about your home. A team member follows up by the methods you consented to. You can ask to be removed at any time.",
  },
  {
    question: "Are you asking for a deposit?",
    answer:
      "No. A generator quote request does not require payment, a contract, or a scheduled site visit.",
  },
  {
    question: "I need a generator before the next hurricane. Can you help?",
    answer:
      "Request a quote now. Standby installation is not a 72-hour project — equipment, fuel, electrical work, and permits take calendar time — so starting the conversation early is the useful move.",
  },
  {
    question: "Do you serve my city?",
    answer:
      "If your ZIP is in Greater Baton Rouge or nearby communities listed on our service areas page, you are in the primary coverage map. Secondary markets include the Northshore, New Orleans, Lafayette, Houma, and Thibodaux. Include your city on the form so we can follow up.",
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
    question: "How long does installation usually take?",
    answer:
      "Timelines vary with permitting, utility coordination, equipment lead time, and site conditions. Treat any “installed in a weekend” promise with caution. We will give you a realistic path after we understand the house.",
  },
  {
    question: "Do standby generators need maintenance?",
    answer:
      "Yes. Oil, filters, battery, exercise cycles, and periodic load testing are normal ownership tasks. Skipping them is a common reason a unit fails the first time the grid goes down.",
  },
];
