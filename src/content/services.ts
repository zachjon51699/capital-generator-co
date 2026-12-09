import type { ServicePage } from "@/types/content";

export const services: ServicePage[] = [
  {
    slug: "whole-home",
    path: "/generators/whole-home/",
    navGroup: "generators",
    title: "Whole-home generators",
    metaTitle: "Whole-Home Generators in Louisiana | Capitol Generators",
    metaDescription:
      "Whole-home generator installation for Greater Baton Rouge and South Louisiana houses — how standby systems cover HVAC, fuel choices, and what “whole-home” actually means.",
    h1: "Whole-home generator installation for Louisiana homes",
    lede: "Whole-home generator installation is a permanently installed standby system designed to carry the circuits you actually live on — lights, refrigeration, communications, and, when sized correctly, air conditioning — after utility power fails.",
    image: "/images/hero-standby-louisiana-home.jpg",
    imageAlt:
      "Beige residential standby generator on a concrete pad beside a brick Louisiana home with live oaks",
    benefits: [
      {
        title: "Coverage that matches how you live",
        body: "Whole-home does not mean “unlimited kilowatts.” It means the transfer design and generator capacity are planned around the loads you refuse to lose.",
      },
      {
        title: "Built for heat, not just lights",
        body: "In South Louisiana the air conditioner is often the deciding load. A system that cannot start the compressor is not a whole-home solution for most families.",
      },
      {
        title: "Automatic when the grid drops",
        body: "Paired with an automatic transfer switch, the generator can start and take the home without you connecting cords in standing water.",
      },
    ],
    sections: [
      {
        heading: "What “whole-home” should mean",
        paragraphs: [
          "Homeowners hear “whole-house generator” and picture every outlet, every HVAC zone, and every future addition running as if the utility never left. That is a possible design, not a default. A responsible whole-home plan lists the loads, the starting current of large motors, and the rating of the electrical service.",
          "Some installations cover the entire panel. Others cover a managed set of circuits that still feels like the whole house because the things that matter stay on. The honest conversation is which of those you want, and what it costs in equipment and fuel.",
        ],
      },
      {
        heading: "Why Louisiana homes stress backup systems",
        paragraphs: [
          "Long, humid summers mean air conditioning is not a luxury circuit. Extended outages after tropical weather also mean refrigeration, medical devices, and sump or lift pumps can matter for days, not hours.",
          "Older panels, shared lots, flood-related elevation, and a mix of natural gas and propane across parishes all change the design. Copying a Midwest “22 kW for every 3,000 square feet” rule is how people buy the wrong machine.",
        ],
      },
      {
        heading: "Whole-home versus essential-circuit backup",
        paragraphs: [
          "Essential-circuit backup keeps a curated list: refrigerator, some lights, maybe a window unit or a single HVAC zone, communications, and medical equipment. Whole-home backup aims to keep normal living intact, including central air when the numbers support it.",
          "Neither approach is morally better. Essential-circuit systems can be the right answer for budget, panel limitations, or a smaller load. Whole-home is the right answer when the household’s definition of “habitable during an outage” includes cooling and a full kitchen.",
        ],
        bullets: [
          "Start with the loads you will not shut off.",
          "Treat each air handler and outdoor compressor as its own problem.",
          "Confirm the service size and whether a panel or meter upgrade is even in play.",
          "Decide fuel from the property: gas meter, propane tank, or neither yet.",
        ],
      },
      {
        heading: "How Capitol Generators approaches this",
        paragraphs: [
          "We focus on residential standby systems for South Louisiana homes. We will not quote a guaranteed kilowatt size or a turnkey price from a web form.",
          "When you request a consultation, tell us the city, fuel situation, and whether cooling the house is non-negotiable. That is enough to start a useful conversation — not enough to pretend the design is finished.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a whole-home generator the same as a standby generator?",
        answer:
          "Standby describes how the system is installed and started. Whole-home describes how much of the house it is intended to carry. Most whole-home systems are standby systems; not every standby system is whole-home.",
      },
      {
        question: "Can one generator run two air conditioners?",
        answer:
          "Sometimes, if capacity, starting method, and load management support it. Two compressors starting at once is a common reason a “big enough” unit still trips. This has to be designed, not assumed.",
      },
    ],
    related: [
      { label: "Standby generators", href: "/generators/standby/" },
      { label: "Generator sizing", href: "/generators/sizing/" },
      { label: "Installation cost", href: "/generators/installation-cost/" },
    ],
  },
  {
    slug: "standby",
    path: "/generators/standby/",
    navGroup: "generators",
    title: "Residential standby generators",
    metaTitle: "Standby Generator Installation in Louisiana | Capitol Generators",
    metaDescription:
      "Understand how residential standby generators start automatically, use a transfer switch, and differ from portable units for South Louisiana homes.",
    h1: "Whole-home standby generator installation, explained",
    lede: "Standby generators sit outside the home, watch the utility through a transfer switch, and are designed to restore selected circuits automatically when the grid fails.",
    image: "/images/standby-generator-closeup.jpg",
    imageAlt: "Close-up of a beige standby generator enclosure on a concrete pad beside a home",
    benefits: [
      {
        title: "No extension cords through a window",
        body: "The electrical connection is planned through transfer equipment, not a web of cords that can create shock and backfeed hazards.",
      },
      {
        title: "Works if you are not home",
        body: "Automatic systems are built for the outage that starts while you are at work, asleep, or evacuated.",
      },
      {
        title: "Fuel plumbing instead of gas cans",
        body: "Most residential standby units run on natural gas or propane piped to the equipment, not a pent-up stack of gasoline containers.",
      },
    ],
    sections: [
      {
        heading: "The sequence when utility power fails",
        paragraphs: [
          "The transfer switch monitors incoming utility power. When voltage drops out of acceptable range, the generator is signaled to start. After the engine is up and stable, the switch disconnects the home from the utility and connects it to the generator.",
          "When utility power returns and remains stable, the process reverses: the home goes back to the grid and the generator cools down and stops. Exact timing varies by equipment. Treat “10 to 30 seconds” as a typical industry range, not a promise for a unit we have not yet installed.",
        ],
      },
      {
        heading: "Standby versus portable",
        paragraphs: [
          "Portable generators have a place: short outages, job sites, and homeowners who will manage cords, fuel, and carbon monoxide risk every time. They are not a substitute for a standby system if you want automatic restoration and a cleaner electrical connection.",
          "Portable units also create the most common safety failures we want homeowners to avoid: running a gasoline engine in a garage, backfeeding a dryer outlet, and using indoor-rated cords in standing water. Standby installation is designed to keep the engine outdoors and the transfer legal.",
        ],
      },
      {
        heading: "What has to be true on the property",
        paragraphs: [
          "You need a code-compliant outdoor location for the enclosure, a pad or manufacturer-approved base, clearance from openings and property lines, an exhaust path that does not aim at a neighbor’s window, and a fuel supply.",
          "You also need a transfer switch or equivalent listed transfer equipment. A generator that cannot legally and safely isolate the utility is not a finished standby system.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does a standby generator run all the time?",
        answer:
          "No. It remains at rest until the transfer equipment sees a utility problem, plus any scheduled exercise cycle the controller is set to run.",
      },
      {
        question: "Can I install a standby generator myself?",
        answer:
          "Electrical, fuel, and permitting work for a permanently installed generator is not a DIY project. Louisiana work should be performed by appropriately licensed contractors once those services are offered. Capitol Generators is not offering installation yet.",
      },
    ],
    related: [
      { label: "Whole-home generators", href: "/generators/whole-home/" },
      { label: "Automatic transfer switches", href: "/services/automatic-transfer-switches/" },
      { label: "Standby vs portable", href: "/resources/blog/standby-vs-portable-generators/" },
    ],
  },
  {
    slug: "sizing",
    path: "/generators/sizing/",
    navGroup: "generators",
    title: "Generator sizing",
    metaTitle: "What Size Generator Do I Need? | Capitol Generators",
    metaDescription:
      "Learn how to think about standby generator sizing for a Louisiana home: HVAC, starting loads, fuel, and service capacity — never square footage alone.",
    h1: "Whole-home generator installation sizing for Louisiana homes",
    lede: "The right standby generator size is a load problem. Square footage, neighbor anecdotes, and online “kW per bedroom” charts are not a design method.",
    image: "/images/home-kitchen-evening.jpg",
    imageAlt: "Lit kitchen at dusk, representing the household loads a standby generator may need to carry",
    benefits: [
      {
        title: "HVAC is usually the hinge",
        body: "Compressor locked-rotor current can dwarf every other load in the house. If cooling matters, measure that problem first.",
      },
      {
        title: "Starting watts are not running watts",
        body: "Motors need a surge to start. A unit that can run a load may still fail to start it.",
      },
      {
        title: "Load management is a design choice",
        body: "Some systems shed or stage large loads so a smaller generator can still keep the house livable. That has to be planned, not hoped for.",
      },
    ],
    sections: [
      {
        heading: "Never size by square footage alone",
        paragraphs: [
          "Two 2,400-square-foot houses in Ascension Parish can need very different generators. One might have a high-SEER heat pump and LED lighting. The other might have a 5-ton straight-cool unit, an electric range, a well pump, and a spa. The floor plan does not know that.",
          "Square footage can be a conversation starter. It is not an input that produces a kilowatt rating by itself.",
        ],
      },
      {
        heading: "The load list that actually matters",
        paragraphs: [
          "Write down what must stay on. Typical South Louisiana lists include the air conditioner or heat pump, refrigerator and freezer, interior lighting, internet and security, medical devices, garage access, and any sewage ejector or sump equipment.",
          "Then write down what you are willing to shut off: electric ovens, multiple HVAC zones at once, pool equipment, and workshop welders. Honesty here saves money and prevents nuisance trips.",
        ],
        bullets: [
          "Air conditioning tonnage and type (heat pump vs. straight cool).",
          "Electric vs. gas cooking and water heating.",
          "Well pumps, sewage ejectors, and storm-related pumping.",
          "Medical devices that cannot lose power.",
          "Service amperage at the meter or main breaker.",
        ],
      },
      {
        heading: "Fuel and electrical service constrain size",
        paragraphs: [
          "A generator that needs more gas than the meter or propane line can deliver will not make its nameplate kilowatts. A generator larger than the service and transfer equipment can legally connect is also the wrong machine.",
          "This is why a web form that only asks for square footage cannot finish a size. Request a consultation, then a site and panel review is the honest next step.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a 22 kW generator the default for every house?",
        answer:
          "No. 22 kW is a common residential class, not a universal answer. Smaller or larger equipment can be correct depending on HVAC, fuel, and whether load management is used.",
      },
      {
        question: "Can I add a second air conditioner later?",
        answer:
          "Only if the original design left capacity, load-shed strategy, or a documented upgrade path. Buying “a little extra” without a load model is still a guess.",
      },
    ],
    related: [
      { label: "Whole-home generators", href: "/generators/whole-home/" },
      { label: "Can a generator power my air conditioner?", href: "/resources/blog/can-a-whole-home-generator-power-my-air-conditioner/" },
      { label: "Installation cost", href: "/generators/installation-cost/" },
    ],
  },
  {
    slug: "installation-cost",
    path: "/generators/installation-cost/",
    navGroup: "generators",
    title: "Generator installation cost",
    metaTitle: "Whole-Home Generator Cost in Louisiana | Capitol Generators",
    metaDescription:
      "See the cost factors behind standby generator installation in South Louisiana. No fabricated prices — equipment, fuel, electrical, site work, and permits all move the budget.",
    h1: "What shapes whole-home generator installation cost in Louisiana",
    lede: "A whole-home standby generator is a packaged project: equipment, fuel, electrical, site work, and permitting. Anyone offering a single statewide price before seeing the house is guessing.",
    image: "/images/standby-generator-closeup.jpg",
    imageAlt: "Residential standby generator on a concrete pad, representing installed backup equipment",
    benefits: [
      {
        title: "Know the cost buckets",
        body: "Separating equipment, fuel piping, electrical, concrete, and permits makes quotes comparable later — and makes internet “average prices” less misleading now.",
      },
      {
        title: "Louisiana conditions are not generic",
        body: "Heat, soil, flood elevation, long gas runs, and parish permitting all show up in real bids even when the generator on the brochure looks the same.",
      },
      {
        title: "Quoted for the house you have",
        body: "Dollar ranges belong on a site review, not a statewide slogan. When documented installs exist, verified ranges can appear in the table below.",
      },
    ],
    sections: [
      {
        heading: "The variables that move the number",
        paragraphs: [
          "Equipment cost follows kilowatt class, enclosure type, and whether the manufacturer’s accessory bundle (battery, composite pad, cold-weather or extreme-heat kits, monitoring) is included.",
          "Installation cost follows how far the unit sits from the gas meter or propane tank, whether the panel can accept the transfer equipment, trenching, concrete, and any utility coordination.",
        ],
        bullets: [
          "Generator size and features, not brand slogans.",
          "Automatic transfer switch type: whole-panel, service-entrance, or managed circuits.",
          "Natural gas piping or propane tank, regulator, and line sizing.",
          "Pad, drainage, and working clearances.",
          "Electrical service size and any panel replacement.",
          "Parish or municipal permits and inspections.",
          "Access: fences, dogs, rear-yard cranes, and HOA rules.",
        ],
      },
      {
        heading: "What internet price articles usually omit",
        paragraphs: [
          "National roundups often quote equipment-only numbers, skip gas line upsizing, and assume a wide-open side yard with a 200-amp panel two feet from the pad. South Louisiana houses frequently match none of that.",
          "Hurricane-rated placement, elevation in flood-prone lots, and longer copper or gas runs are not “upsells.” They are the difference between a unit that starts in a brochure and a unit that starts in August.",
        ],
      },
      {
        heading: "How to use this page before an estimate",
        paragraphs: [
          "Use it to collect the facts an estimator will need: fuel type, panel size if you know it, HVAC count, and photos of the likely pad location. Request a consultation with those notes rather than asking us to invent a price from a web form.",
          "A consultation request is the start of a pricing conversation for your house. It is not a turnkey bid.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why won’t you publish a starting price?",
        answer:
          "Because a starting price without a load and site review becomes a bait number. We would rather explain the cost structure here and price real homes after a consultation.",
      },
      {
        question: "Does financing exist?",
        answer:
          "Capitol Generators does not currently offer or advertise financing. If a verified program exists later, it will be described here with its actual terms.",
      },
    ],
    related: [
      { label: "Cost article", href: "/resources/blog/whole-home-generator-cost-louisiana/" },
      { label: "Generator sizing", href: "/generators/sizing/" },
      { label: "Residential installation", href: "/services/residential-installation/" },
    ],
  },
  {
    slug: "natural-gas",
    path: "/generators/natural-gas/",
    navGroup: "generators",
    title: "Natural gas generators",
    metaTitle: "Natural Gas Home Generators in Louisiana | Capitol Generators",
    metaDescription:
      "How natural gas standby generators work for South Louisiana homes, including runtime, meter limits, and when propane is the better fuel.",
    h1: "Natural gas whole-home generator installation",
    lede: "Where a home already has a natural gas meter, many standby generators can take fuel from that utility instead of storing gasoline or propane on site.",
    image: "/images/hero-standby-louisiana-home.jpg",
    imageAlt: "Standby generator beside a Louisiana home, a typical location for a utility-fed gas backup unit",
    benefits: [
      {
        title: "Runtime follows the utility",
        body: "If the gas distribution system stays up, the generator is not limited to a tank you remembered to fill.",
      },
      {
        title: "No gasoline handling",
        body: "You avoid storing cans that go stale, spill, or become a hazard in a flood.",
      },
      {
        title: "Common in metro Baton Rouge and New Orleans",
        body: "Many subdivisions already have gas service. That does not automatically mean the meter and piping can feed a  whole-home generator — it has to be checked.",
      },
    ],
    sections: [
      {
        heading: "What “natural gas available” actually means",
        paragraphs: [
          "A gas range in the kitchen is a clue, not a fuel study. Generators can require a higher delivery pressure or a larger pipe than the existing stove run. The meter rating, regulator, and pipe length all matter.",
          "Gas utilities may also have rules about who may tap the line and whether a load letter is required. Those rules are parish- and utility-specific. We will document them as we verify each market — we will not invent them here.",
        ],
      },
      {
        heading: "When natural gas is the wrong answer",
        paragraphs: [
          "If the home has no gas service, extending a main can cost more than a propane system. If you want fuel independence from every utility, propane stored on site may fit better.",
          "Natural gas also has a lower energy density than propane, so the same engine may make fewer kilowatts on gas. Nameplate ratings should be read for the fuel you will actually use.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will the gas stay on if the electricity is out?",
        answer:
          "Often, yes — many distribution systems do not need local electricity to keep delivering gas. It is not guaranteed in every disaster. Ask your gas utility how they describe storm performance; do not treat a website as an operating manual for the pipeline.",
      },
      {
        question: "Can a generator share the same pipe as my furnace?",
        answer:
          "Only if the pipe and meter can supply the combined load. That is a calculation, not a tee fitting.",
      },
    ],
    related: [
      { label: "Propane generators", href: "/generators/propane/" },
      { label: "Natural gas vs propane article", href: "/resources/blog/natural-gas-vs-propane-standby-generators/" },
      { label: "Standby generators", href: "/generators/standby/" },
    ],
  },
  {
    slug: "propane",
    path: "/generators/propane/",
    navGroup: "generators",
    title: "Propane generators",
    metaTitle: "Propane Standby Generators in Louisiana | Capitol Generators",
    metaDescription:
      "Propane standby generators for South Louisiana homes without natural gas, including tank considerations, runtime, and fuel planning.",
    h1: "Propane whole-home generator installation",
    lede: "Liquid propane (LP) lets a standby generator run from an on-site tank — a common path for rural lots, some Northshore properties, and homes that were never tied to a gas main.",
    image: "/images/propane-tank-home.jpg",
    imageAlt: "Propane storage tank on a residential lot, used to fuel some standby generators",
    benefits: [
      {
        title: "Fuel you can see",
        body: "A tank gauge is easier to understand than hoping a distant gas network is intact.",
      },
      {
        title: "Works without a gas meter",
        body: "If the house cooks and heats on electricity, propane may be the only practical standby fuel besides diesel, which is uncommon for most homes.",
      },
      {
        title: "Often pairs with existing LP service",
        body: "Homes that already have a tank for a range or water heater may be able to size a larger tank for generator duty. That still has to be designed.",
      },
    ],
    sections: [
      {
        heading: "Tanks, runtime, and honesty",
        paragraphs: [
          "Runtime is a function of load and usable fuel, not the tank’s nominal gallons. A generator carrying air conditioning will empty a tank faster than a generator carrying a refrigerator and a few lights.",
          "Tank placement has its own rules: distance from openings, property lines, and the generator. Flood-prone lots also need a conversation about anchoring and water. Those details belong to the installer and the authority having jurisdiction, not a blog rule of thumb.",
        ],
      },
      {
        heading: "Propane versus natural gas in this climate",
        paragraphs: [
          "Propane usually lets the same engine make a bit more power than natural gas. It also requires a refill plan before hurricane season — not during the first week of a regional outage when every truck is busy.",
          "If you already have a gas meter and adequate piping, natural gas may be simpler. If you do not, propane is often the cleaner answer than wishing a main into existence.",
        ],
      },
    ],
    faqs: [
      {
        question: "How large a tank do I need?",
        answer:
          "It depends on the generator, the load, and how many outage days you want to cover without a delivery. We will not publish a fake “500 gallons is always enough” number.",
      },
      {
        question: "Can I use barbecue-grill cylinders?",
        answer:
          "That is not a standby fuel system. Permanently installed generators need an appropriately designed LP supply.",
      },
    ],
    related: [
      { label: "Natural gas generators", href: "/generators/natural-gas/" },
      { label: "Generator sizing", href: "/generators/sizing/" },
      { label: "Hurricane preparedness", href: "/resources/hurricane-preparedness/" },
    ],
  },
  {
    slug: "residential-installation",
    path: "/services/residential-installation/",
    navGroup: "services",
    title: "Residential generator installation",
    metaTitle: "Residential Whole-Home Generator Installation | Capitol Generators",
    metaDescription:
      "Whole-home generator installation for South Louisiana homes — how Capitol Generators approaches load review, fuel, placement, and permitting without unverified contractor claims.",
    h1: "Residential whole-home generator installation",
    lede: "Installation is the difference between owning a generator and actually having backup power. Capitol Generators consults with South Louisiana homeowners on whole-home generator installation — from load review to permitting.",
    image: "/images/louisiana-raised-home.jpg",
    imageAlt: "Raised Louisiana home where generator placement, elevation, and clearances must be planned",
    benefits: [
      {
        title: "Placement is part of the product",
        body: "Clearances, exhaust, flood elevation, and neighbor impact are not afterthoughts. They belong in the first site walk.",
      },
      {
        title: "Electrical and fuel in one plan",
        body: "A generator that is set on a pad but not legally transferred or properly fueled is not an installation. It is a lawn ornament.",
      },
      {
        title: "Permit path before promises",
        body: "We will describe parish-by-parish permitting only as we verify it. Guessing a permit cost on the internet helps no one.",
      },
    ],
    sections: [
      {
        heading: "What a complete residential installation includes",
        paragraphs: [
          "A complete job typically includes a load and site review, equipment selection, pad, generator set, fuel piping, transfer equipment, start-up, and owner orientation. Inspection by the authority having jurisdiction is part of doing this in the open.",
          "Optional pieces — remote monitoring, load management modules, composite versus concrete pads, and line-of-sight screening — should be listed as choices, not buried.",
        ],
      },
      {
        heading: "South Louisiana site conditions",
        paragraphs: [
          "Raised homes, soft soils, high water tables, HOA covenants in newer Ascension and St. Tammany subdivisions, and live oaks that limit crane access all change the work.",
          "We will not claim a standard one-day install. When we have a documented process, we will publish it. Until then, treat duration as a variable.",
        ],
      },
      {
        heading: "How a consultation turns into a plan",
        paragraphs: [
          "A quote request is the start of a site-specific conversation: city, fuel, HVAC, and a photo of the likely pad location. It does not schedule a crew by itself, and it does not require a deposit.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will you pull permits?",
        answer:
          "When we operate, permit responsibility will be stated in writing for each job. We will not advertise permit handling as a current service.",
      },
      {
        question: "Do you install commercial generators?",
        answer:
          "This site is focused on residential standby systems. We will not advertise commercial or industrial work we are not prepared to take.",
      },
    ],
    related: [
      { label: "Turnkey installation", href: "/services/turnkey-installation/" },
      { label: "Automatic transfer switches", href: "/services/automatic-transfer-switches/" },
      { label: "Service areas", href: "/service-areas/" },
    ],
  },
  {
    slug: "turnkey-installation",
    path: "/services/turnkey-installation/",
    navGroup: "services",
    title: "Turnkey generator installation",
    metaTitle: "Turnkey Whole-Home Generator Installation | Capitol Generators",
    metaDescription:
      "Turnkey whole-home generator installation for Greater Baton Rouge homes: equipment, transfer switch, fuel, pad, permitting path, and startup in one plan.",
    h1: "Turnkey whole-home generator installation",
    lede: "Turnkey means one plan for the pieces that make backup power real: the generator, automatic transfer switch, fuel piping, pad, permit path, and startup — so you are not coordinating three trades from a spreadsheet.",
    image: "/images/louisiana-raised-home.jpg",
    imageAlt: "Raised Louisiana home where a turnkey generator installation has to plan pad, fuel, and clearances together",
    benefits: [
      {
        title: "One conversation instead of three bids",
        body: "Equipment, electrical, and fuel have to agree. A turnkey plan is how those pieces are sized together for a Baton Rouge-area house.",
      },
      {
        title: "Site conditions named early",
        body: "Live oaks, raised homes, HOA screening, and gas-meter distance belong in the first walk, not as change orders later.",
      },
      {
        title: "Startup is part of the job",
        body: "A generator on a pad is not finished until transfer, fuel, and owner orientation are done.",
      },
    ],
    sections: [
      {
        heading: "What turnkey includes on this site",
        paragraphs: [
          "A complete residential standby project typically includes load and site review, equipment selection, pad, generator set, fuel piping, transfer equipment, commissioning, and owner orientation. Inspection by the authority having jurisdiction is part of doing the work in the open.",
          "Turnkey is not a promise that every parish desk, utility, and HOA moves on the same calendar. It is a promise that those pieces are treated as one project instead of leftover homework for the homeowner.",
        ],
        bullets: [
          "Load review that treats air conditioning honestly",
          "Pad location, clearances, and exhaust",
          "Natural gas or propane designed for the generator, not the kitchen range",
          "Listed automatic transfer equipment",
          "Permit path confirmed with the city or parish that actually governs the lot",
          "Startup, exercise settings, and what the unit will and will not power",
        ],
      },
      {
        heading: "Why Greater Baton Rouge houses need a single plan",
        paragraphs: [
          "A Prairieville HOA lot, a Mid City cottage, and a west-bank Addis subdivision do not share a default kilowatt number or a default gas run. Copying a national “turnkey in a weekend” pitch onto those lots is how people buy the wrong machine.",
          "Capitol Generators consults on whole-home generator installation with Greater Baton Rouge as the primary market. Request a quote with the city, fuel, and a photo of the likely pad location. That is enough to start a useful plan.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is turnkey the same as a guaranteed price on the website?",
        answer:
          "No. Turnkey describes the scope: equipment, transfer, fuel, pad, and startup together. The number still comes from the house.",
      },
      {
        question: "Do I still need to be involved?",
        answer:
          "Yes. HOA rules, fuel decisions, and which loads must stay on are household choices. Turnkey means you are not left to hire the electrician and the gas fitter as separate projects.",
      },
    ],
    related: [
      { label: "Residential installation", href: "/services/residential-installation/" },
      { label: "Installation cost", href: "/generators/installation-cost/" },
      { label: "Generator sizing", href: "/generators/sizing/" },
    ],
  },
  {
    slug: "automatic-transfer-switches",
    path: "/services/automatic-transfer-switches/",
    navGroup: "services",
    title: "Automatic transfer switches",
    metaTitle: "Automatic Transfer Switches | Capitol Generators",
    metaDescription:
      "Learn how automatic transfer switches isolate utility power and connect a home standby generator — a required part of a safe residential backup system.",
    h1: "Automatic transfer switches for whole-home generator installation",
    lede: "The transfer switch is the traffic officer between the utility and the generator. Without listed transfer equipment, a standby generator cannot legally or safely feed a house.",
    image: "/images/standby-generator-closeup.jpg",
    imageAlt: "Outdoor standby generator that depends on indoor or service-entrance transfer equipment",
    benefits: [
      {
        title: "Stops backfeeding the grid",
        body: "Transfer equipment disconnects the utility before the generator is connected, protecting lineworkers and the home.",
      },
      {
        title: "Makes automatic start useful",
        body: "A generator that starts itself still needs a switch that moves the house load. The two products work as a system.",
      },
      {
        title: "Matches the panel you have",
        body: "Whole-panel, service-entrance, and managed-circuit designs exist because homes and budgets differ.",
      },
    ],
    sections: [
      {
        heading: "What the switch actually does",
        paragraphs: [
          "An automatic transfer switch (ATS) watches utility voltage. When it falls out of range, it signals the generator, waits for the generator to be ready, opens the utility path, and closes the generator path. When utility power is healthy again, it reverses.",
          "This is not the same as a breaker interlock kit used with a portable inlet. Interlocks can be legitimate for portable setups when listed and installed correctly. They are a different product than a standby ATS.",
        ],
      },
      {
        heading: "Design choices homeowners should understand",
        paragraphs: [
          "A service-entrance rated transfer can replace the main disconnect in some homes. A load-center style ATS may only cover selected circuits. Smart load management can keep a smaller generator from collapsing under two air conditioners.",
          "The National Electrical Code and local amendments govern this work. This page is not an installation manual. It exists so you can ask better questions of whoever eventually installs the system.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use a portable generator on a standby transfer switch?",
        answer:
          "Only if the equipment is listed and designed for that combination. Mixing products to save money is a common way to create an unsafe, uninspectable system.",
      },
      {
        question: "Where does the ATS live?",
        answer:
          "Often near the main panel, sometimes as the service disconnect. Placement is a code and workspace question, not a decorating question.",
      },
    ],
    related: [
      { label: "How ATS equipment works", href: "/resources/blog/how-automatic-transfer-switches-work/" },
      { label: "Standby generators", href: "/generators/standby/" },
      { label: "Residential installation", href: "/services/residential-installation/" },
    ],
  },
  {
    slug: "generator-replacement",
    path: "/services/generator-replacement/",
    navGroup: "services",
    title: "Generator replacement",
    metaTitle: "Generator Replacement in Louisiana | Capitol Generators",
    metaDescription:
      "When to replace a home standby generator, what reuse is realistic, and how Capitol Generators plans to approach replacement after launch.",
    h1: "Whole-home generator installation and replacement",
    lede: "Replacement is not always a like-for-like swap. Pads, gas lines, transfer switches, and the house load may have changed since the original unit was set.",
    image: "/images/standby-generator-closeup.jpg",
    imageAlt: "Existing standby generator enclosure that may be a candidate for replacement rather than repair",
    benefits: [
      {
        title: "Reuse what is still code-legal",
        body: "A sound pad, adequately sized gas line, or compatible ATS can reduce the project. Assuming they all reuse is how change orders appear.",
      },
      {
        title: "The house may have grown",
        body: "A second HVAC system, an addition, or an EV charger can make the original kilowatt rating obsolete even if the engine still starts.",
      },
      {
        title: "No invented warranties",
        body: "We will not advertise remaining factory coverage we have not verified. Replacement conversations should start with the serial plate, not a slogan.",
      },
    ],
    sections: [
      {
        heading: "Signs replacement belongs in the conversation",
        paragraphs: [
          "Chronic no-starts, parts that are no longer available, rusted enclosures in this climate, and controllers that cannot be supported are practical flags. So is a unit that was undersized on day one.",
          "Repair can still be the right answer. Replacement is not a moral upgrade. It is a cost and reliability decision.",
        ],
      },
      {
        heading: "What we will not do on this page",
        paragraphs: [
          "We will not diagnose your generator from a photo, claim all brands are equivalent, or promise that your existing ATS will accept a new model. Those are site questions for an operating company.",
          "If you already have a failed unit, request a consultation and describe the existing equipment. We will follow up about replacement options for that home.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can the old concrete pad be reused?",
        answer:
          "Sometimes, if size, condition, drainage, and the new unit’s installation instructions allow it. A cracked or undersized pad should be replaced.",
      },
      {
        question: "Do you buy or remove old generators?",
        answer:
          "We do not currently advertise removal, buy-back, or recycling services. If that becomes a documented offering, it will be described here.",
      },
    ],
    related: [
      { label: "Maintenance article", href: "/resources/blog/understanding-generator-maintenance/" },
      { label: "Residential installation", href: "/services/residential-installation/" },
      { label: "Installation cost", href: "/generators/installation-cost/" },
    ],
  },
  {
    slug: "hurricane-preparedness",
    path: "/resources/hurricane-preparedness/",
    navGroup: "resources",
    title: "Hurricane preparedness and backup power",
    metaTitle: "Hurricane Backup Power for Louisiana Homes | Capitol Generators",
    metaDescription:
      "How standby generators fit a South Louisiana hurricane plan — and what they cannot replace. Preparedness guidance with no fake storm guarantees.",
    h1: "Hurricane preparedness and whole-home generator installation",
    lede: "Standby generators are one piece of a hurricane plan, not the plan. They can keep a habitable house running after the wind passes. They cannot stop flooding, downed oaks, or a late evacuation.",
    image: "/images/louisiana-storm-sky.jpg",
    imageAlt: "Dark storm clouds over a South Louisiana neighborhood of brick homes and live oaks",
    benefits: [
      {
        title: "Power after the storm, not during landfall",
        body: "Generators are for the outage that follows. During high wind you should not be outside managing equipment.",
      },
      {
        title: "Cooling, food, and medical loads",
        body: "Those are the honest reasons Louisiana homeowners shop standby systems before June.",
      },
      {
        title: "Fuel planning beats last-minute panic",
        body: "Propane should be filled before the forecast. Gasoline cans are a portable-generator problem we want you to graduate from.",
      },
    ],
    sections: [
      {
        heading: "What backup power can and cannot do",
        paragraphs: [
          "A correctly installed standby system can keep refrigeration, communications, limited cooking, and air conditioning available after utility lines fail. That can turn a multi-day outage from a hotel search into staying home.",
          "It will not dewater a flooded slab, clear a tree from the roof, or make a home in an evacuation zone safe. If officials tell you to leave, leave. Come home to a generator that exercised last month, not a unit you never maintained.",
        ],
      },
      {
        heading: "Build the rest of the plan",
        paragraphs: [
          "Know your parish evacuation map, keep copies of insurance documents, and treat carbon monoxide alarms as required equipment around any combustion generator. The National Weather Service Atlantic hurricane season runs from June 1 through November 30 — a planning calendar, not a guarantee about any particular year.",
          "For official preparedness steps beyond power, use parish emergency offices and ready.gov. This site covers the generator portion of the problem.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should I buy a generator when a storm is three days out?",
        answer:
          "That is how portable units sell out and untrained people get hurt. Standby installation is not a 72-hour project. The useful time to plan is before the season, which is why the consultation form is here now.",
      },
      {
        question: "Will my generator work if the neighborhood floods?",
        answer:
          "Only if the equipment elevation, fuel, and electrical gear stay above the water and remain safe to operate. Flooded equipment is a replacement conversation, not a start-up conversation.",
      },
    ],
    related: [
      { label: "Hurricane season article", href: "/resources/blog/prepare-louisiana-home-hurricane-season/" },
      { label: "Whole-home generators", href: "/generators/whole-home/" },
      { label: "Buying guide", href: "/resources/buying-guide/" },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getServiceByPath(path: string) {
  return services.find((service) => service.path === path);
}
