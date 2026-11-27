import type { Article } from "@/types/content";

export const articles: Article[] = [
  {
    slug: "whole-home-generator-cost-louisiana",
    title: "How Much Does a Whole-Home Generator Cost in Louisiana?",
    metaTitle: "Whole-Home Generator Cost in Louisiana | Capital Generator Co.",
    metaDescription:
      "Cost factors for whole-home standby generators in Louisiana: equipment, fuel, electrical, site work, and permits. No fabricated statewide prices.",
    category: "cost",
    publishedAt: "2026-11-12",
    updatedAt: "2026-11-12",
    readMinutes: 8,
    image: "/images/standby-generator-closeup.jpg",
    imageAlt: "Residential standby generator on a concrete pad",
    lede: "There is no honest single price for a whole-home generator in Louisiana. The invoice is a stack of equipment, fuel, electrical, concrete, and permits — and South Louisiana sites rarely match the assumptions in national “average cost” articles.",
    sections: [
      {
        heading: "Why a statewide number would be a guess",
        paragraphs: [
          "National roundups often mix portable units, equipment-only list prices, and turnkey suburban installs from other climates. A Prairieville lot with underground utilities, a raised Houma home, and a tight Uptown New Orleans side yard are not the same job.",
          "Capital Generator Co. will not publish a fabricated “typical Louisiana install is $X–$Y” range. When we have completed, documented jobs, we can talk about those jobs. Until then, the useful thing is knowing which variables will move your number.",
        ],
      },
      {
        heading: "Equipment is only one line",
        paragraphs: [
          "The generator’s kilowatt class, enclosure, and accessory bundle (battery, pad, monitoring, load management) set a floor. Air-cooled residential units and larger liquid-cooled units live in different budget neighborhoods. Fuel ratings matter: the same machine may be listed at different kW on natural gas versus propane.",
          "Treat online retail prices as equipment clues, not installed prices. The box does not include a transfer switch, a gas line, or a parish inspection.",
        ],
      },
      {
        heading: "Fuel, electrical, and site work",
        paragraphs: [
          "Natural gas jobs depend on meter capacity and pipe length. Propane jobs depend on tank size, placement, and whether a tank already exists. Either fuel can cost more than people expect when the run is long or the meter is small.",
          "Electrical cost follows the transfer design and the panel you already have. Replacing a crowded 150-amp panel is a different project than landing a managed-circuit transfer next to a spacious 200-amp service. Concrete, drainage, and crane access are the quiet lines that appear on real Louisiana bids.",
        ],
        bullets: [
          "Generator and listed transfer equipment",
          "Gas piping or propane tank and regulators",
          "Pad, drainage, and working clearances",
          "Panel or service changes",
          "Parish or city permits and inspections",
          "Access: fences, trees, raised houses, HOA screening",
        ],
      },
      {
        heading: "How to use this before anyone quotes you",
        paragraphs: [
          "Write down fuel type, HVAC count, and photos of the likely pad location and the electrical panel. That package is what makes a future estimate real. If you need a number this season, hire a company that is already operating and licensed. Our interest list is not a bid.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do hurricanes make generators more expensive?",
        answer:
          "Storm-season demand can affect equipment lead times and installer calendars. That is not the same as a published emergency surcharge, which we do not have. Planning before June is still the calmer path.",
      },
    ],
    related: [
      "what-size-generator-do-i-need",
      "is-a-whole-home-generator-worth-it",
      "what-to-consider-before-buying-home-standby-generator",
    ],
  },
  {
    slug: "what-size-generator-do-i-need",
    title: "What Size Generator Do I Need for My Home?",
    metaTitle: "What Size Generator Do I Need? | Capital Generator Co.",
    metaDescription:
      "How to think about standby generator size: HVAC, starting watts, fuel, and service capacity. Why square footage is not a sizing method.",
    category: "sizing",
    publishedAt: "2026-11-12",
    updatedAt: "2026-11-12",
    readMinutes: 7,
    image: "/images/home-kitchen-evening.jpg",
    imageAlt: "Household kitchen loads that factor into generator sizing",
    lede: "The generator size you need is the size that starts and runs the loads you will not shut off. Square footage is a weak proxy. Neighbor anecdotes are weaker.",
    sections: [
      {
        heading: "Make a must-run list",
        paragraphs: [
          "List the circuits that define “habitable” for your household: air conditioning, refrigerator, freezer, lights, internet, medical devices, garage access, and any pump that keeps water where it belongs. Then list what you will turn off: ovens, extra HVAC zones, pool equipment, workshop tools.",
          "If cooling is on the must-run list — and in South Louisiana it usually is — the outdoor compressor’s starting and running characteristics dominate the conversation.",
        ],
      },
      {
        heading: "Starting load versus running load",
        paragraphs: [
          "Motors draw more power to start than to run. A generator that can carry a 4-ton air conditioner in steady state may still fail when the compressor tries to start, especially if another motor starts at the same time.",
          "Load-management modules exist to stagger those starts. They are part of the design, not a magic extra that appears after the wrong machine is already on the pad.",
        ],
      },
      {
        heading: "Constraints that cap size",
        paragraphs: [
          "Fuel delivery and electrical service can make a large generator the wrong generator. A unit that needs more gas than the pipe can deliver will not make its nameplate rating. A unit that cannot be legally transferred through the existing service is also the wrong unit.",
          "Online sizing calculators that only ask for square footage skip both constraints. Use them as entertainment, not as a purchase order.",
        ],
      },
    ],
    related: [
      "can-a-whole-home-generator-power-my-air-conditioner",
      "whole-home-generator-cost-louisiana",
      "what-to-consider-before-buying-home-standby-generator",
    ],
    sources: [
      { label: "U.S. Department of Energy — home energy loads", href: "https://www.energy.gov/" },
    ],
  },
  {
    slug: "standby-vs-portable-generators",
    title: "Standby Generators vs. Portable Generators",
    metaTitle: "Standby vs Portable Generators | Capital Generator Co.",
    metaDescription:
      "A clear comparison of standby and portable generators for Louisiana homes: automation, fuel, safety, and what each product is actually for.",
    category: "ownership",
    publishedAt: "2026-11-13",
    updatedAt: "2026-11-13",
    readMinutes: 7,
    image: "/images/hero-standby-louisiana-home.jpg",
    imageAlt: "Permanently installed standby generator beside a Louisiana home",
    lede: "Portable generators and standby generators both make electricity. They are not interchangeable products. One is equipment you operate. The other is a system installed into the house.",
    sections: [
      {
        heading: "Portable: flexible, manual, easy to get wrong",
        paragraphs: [
          "A portable generator can be moved, stored, and used for a job site or a short outage. It also asks you to manage fuel, cords, placement, and carbon monoxide every time the lights go out.",
          "The common failures are well documented by safety agencies: running a gasoline engine in a garage, backfeeding a dryer outlet, and using indoor cords in water. Those are not theoretical. They are how people get hurt.",
        ],
      },
      {
        heading: "Standby: automatic, permanent, more to install",
        paragraphs: [
          "Standby generators are set on a pad, fueled by piped natural gas or propane, and connected through transfer equipment. They can start without you. They cost more to put in. That is the product that matches “keep the house living while we are asleep or away.”",
        ],
      },
      {
        heading: "Which one matches the outage you actually have",
        paragraphs: [
          "If you lose power for an hour twice a year and you are always home, a carefully used portable with a listed inlet and interlock can be a rational choice. If you want air conditioning through a multi-day Louisiana outage without standing in the rain, you are shopping standby.",
          "Mixing the two — a portable plugged into a standby transfer, a standby run like a portable — is how unsafe systems get built. Buy the product for the job.",
        ],
      },
    ],
    related: [
      "how-automatic-transfer-switches-work",
      "what-to-consider-before-buying-home-standby-generator",
      "understanding-generator-maintenance",
    ],
    sources: [
      {
        label: "CPSC portable generator carbon monoxide guidance",
        href: "https://www.cpsc.gov/",
      },
    ],
  },
  {
    slug: "prepare-louisiana-home-hurricane-season",
    title: "How to Prepare Your Louisiana Home for Hurricane Season",
    metaTitle: "Hurricane Season Home Prep in Louisiana | Capital Generator Co.",
    metaDescription:
      "How standby generators fit a Louisiana hurricane plan — and what they cannot replace. Season timing from the National Weather Service, not folklore.",
    category: "preparedness",
    publishedAt: "2026-11-13",
    updatedAt: "2026-11-13",
    readMinutes: 8,
    image: "/images/louisiana-storm-sky.jpg",
    imageAlt: "Storm clouds over a South Louisiana neighborhood",
    lede: "Hurricane season on the Atlantic calendar runs from June 1 through November 30. A generator is one line in a home plan. It is not the plan, and it is not a reason to ignore an evacuation order.",
    sections: [
      {
        heading: "Power is the aftermath problem",
        paragraphs: [
          "During landfall you should not be outside commissioning equipment. Standby generators are for the outage that follows: heat, silent refrigerators, medical devices, and the question of whether you can stay in a livable house while crews rebuild the grid.",
          "If officials tell you to leave, leave. Come back to a unit that was exercised and serviced before the season, not a unit you remembered when the cone appeared on television.",
        ],
      },
      {
        heading: "The rest of the house still matters",
        paragraphs: [
          "Roof, openings, insurance documents, medications, and parish evacuation maps are not generator topics, but they decide whether backup power is even relevant. Use parish emergency offices and ready.gov for those steps. This article covers the power slice.",
        ],
        bullets: [
          "Know your parish’s current evacuation map — it can change.",
          "Keep carbon monoxide alarms in service around any combustion generator.",
          "Fill propane before the forecast, not during the run on trucks.",
          "Do not run portable engines indoors or in attached garages.",
        ],
      },
      {
        heading: "Why “buy it on Wednesday, storm on Saturday” fails",
        paragraphs: [
          "Standby installation involves equipment lead time, fuel, electrical work, and permits. It is not a 72-hour retail product. Portable units also sell out and get used badly when everyone shops at once.",
          "If you are reading this in November 2026 with an eye on 2027, you are on a saner calendar than the week-of shopper. That is the only timing claim we will make.",
        ],
      },
    ],
    related: [
      "standby-vs-portable-generators",
      "understanding-generator-maintenance",
      "can-a-whole-home-generator-power-my-air-conditioner",
    ],
    sources: [
      {
        label: "National Weather Service — tropical cyclone season",
        href: "https://www.weather.gov/source/owh/tropical/",
      },
      { label: "Ready.gov — hurricane planning", href: "https://www.ready.gov/hurricanes" },
    ],
  },
  {
    slug: "natural-gas-vs-propane-standby-generators",
    title: "Natural Gas vs. Propane Standby Generators",
    metaTitle: "Natural Gas vs Propane Standby Generators | Capital Generator Co.",
    metaDescription:
      "How to choose natural gas or propane for a home standby generator in South Louisiana. Property first, brand preference second.",
    category: "fuel",
    publishedAt: "2026-11-14",
    updatedAt: "2026-11-14",
    readMinutes: 7,
    image: "/images/propane-tank-home.jpg",
    imageAlt: "Residential propane tank that can supply a standby generator",
    lede: "The right standby fuel is the one the property can deliver. Natural gas and propane both work. Neither is universally “better” for Louisiana.",
    sections: [
      {
        heading: "Natural gas: runtime that follows the pipe",
        paragraphs: [
          "If the home has a meter and the pipe can carry the load, natural gas can run as long as that utility remains available. You are not storing gasoline. You are also trusting a network you do not control.",
          "A gas range does not prove the meter can feed a generator. Pipe diameter, length, and regulator settings are the actual question.",
        ],
      },
      {
        heading: "Propane: fuel you can see",
        paragraphs: [
          "Propane sits in a tank on the lot. You can read a gauge. You can also run out. Runtime is load-dependent; air conditioning shortens it. Fill before hurricane season if that is the outage you care about.",
          "Homes without a gas main often land here, including many rural and some Northshore properties. Tanks have placement rules. Flood-prone lots need an anchoring and elevation conversation.",
        ],
      },
      {
        heading: "Power ratings are fuel-specific",
        paragraphs: [
          "The same engine often makes fewer kilowatts on natural gas than on propane because the fuels do not carry the same energy per unit volume. Read the rating for the fuel you will actually pipe. Mixing the two numbers is a common way to buy short.",
        ],
      },
    ],
    related: [
      "what-size-generator-do-i-need",
      "whole-home-generator-cost-louisiana",
      "what-to-consider-before-buying-home-standby-generator",
    ],
  },
  {
    slug: "can-a-whole-home-generator-power-my-air-conditioner",
    title: "Can a Whole-Home Generator Power My Air Conditioner?",
    metaTitle: "Can a Generator Power My Air Conditioner? | Capital Generator Co.",
    metaDescription:
      "Yes — if the generator and transfer design are sized for the compressor. Why HVAC is the load that makes or breaks Louisiana backup power.",
    category: "sizing",
    publishedAt: "2026-11-14",
    updatedAt: "2026-11-14",
    readMinutes: 6,
    image: "/images/home-kitchen-evening.jpg",
    imageAlt: "Interior of a home that depends on air conditioning during a Louisiana outage",
    lede: "A whole-home generator can power an air conditioner. Many advertised “whole-home” setups still fail at the compressor. The difference is design, not optimism.",
    sections: [
      {
        heading: "The compressor is the hard part",
        paragraphs: [
          "Lights and refrigerators are easy compared with a central air conditioner. The outdoor unit’s motor needs a starting surge. Two systems that start together are harder than one. Heat pumps and straight-cool units are not identical loads.",
          "If the generator cannot start the compressor, the house may have lights and a warming interior. In July in Gonzales, that is not a success.",
        ],
      },
      {
        heading: "What “sized for HVAC” looks like",
        paragraphs: [
          "Someone has to know the tonnage, the electrical characteristics, and whether load management will stagger starts. Soft-start devices on the air conditioner can change the math; they are an HVAC accessory, not a reason to skip the calculation.",
          "Window units are a different, smaller problem. A house full of window units is not automatically easier — it is just a different inventory.",
        ],
      },
      {
        heading: "Do not buy kW by square footage and hope",
        paragraphs: [
          "Two similarly sized houses can have a 2.5-ton unit or a 5-ton unit. Only one of those matches a given generator. Ask for the HVAC list before anyone talks about a model number.",
        ],
      },
    ],
    related: [
      "what-size-generator-do-i-need",
      "how-automatic-transfer-switches-work",
      "is-a-whole-home-generator-worth-it",
    ],
  },
  {
    slug: "how-long-does-standby-generator-installation-take",
    title: "How Long Does Standby Generator Installation Take?",
    metaTitle: "Standby Generator Installation Timeline | Capital Generator Co.",
    metaDescription:
      "What actually drives standby generator installation time: equipment, permits, fuel, and site work. No fake “installed this weekend” promises.",
    category: "ownership",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15",
    readMinutes: 6,
    image: "/images/louisiana-raised-home.jpg",
    imageAlt: "Raised Louisiana home where access and elevation affect installation time",
    lede: "Installation time is a stack of lead time, permitting, utility or fuel coordination, and the hours on site. Anyone who promises a single weekend for every Louisiana house is selling a calendar, not a plan.",
    sections: [
      {
        heading: "The clock starts before the pad is poured",
        paragraphs: [
          "Equipment availability, transfer-switch matching, and gas-pipe materials all have lead times that move with storms and supply chains. We will not invent a current factory lead time we have not confirmed.",
          "Permits sit on a parish or city desk. Some departments are fast. Some are not. Assuming Baton Rouge timing for a New Orleans job is how schedules slip.",
        ],
      },
      {
        heading: "On-site work is only one slice",
        paragraphs: [
          "Setting a unit, landing a transfer, and piping fuel can be days, not hours, depending on access, trench length, and whether the panel is being replaced. Start-up and owner orientation belong in the schedule. So does inspection.",
          "Raised homes, live oaks, and occupied job sites add time. That is normal, not a change order ambush, if it is named up front.",
        ],
      },
      {
        heading: "What we will publish later",
        paragraphs: [
          "When Capital Generator Co. is operating, we can describe our actual queue and typical duration from jobs we have completed. Until then, treat duration as a variable and be wary of guaranteed 48-hour installs advertised by anyone.",
        ],
      },
    ],
    related: [
      "whole-home-generator-cost-louisiana",
      "what-to-consider-before-buying-home-standby-generator",
      "understanding-generator-maintenance",
    ],
  },
  {
    slug: "is-a-whole-home-generator-worth-it",
    title: "Is a Whole-Home Generator Worth the Investment?",
    metaTitle: "Is a Whole-Home Generator Worth It? | Capital Generator Co.",
    metaDescription:
      "How to judge whether a whole-home standby generator is worth it: outage pattern, medical and cooling needs, and honest ownership cost — no fake ROI.",
    category: "cost",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15",
    readMinutes: 7,
    image: "/images/hero-standby-louisiana-home.jpg",
    imageAlt: "Standby generator beside a Louisiana home, a long-term household investment",
    lede: "A whole-home generator is worth it when the outages you actually get cost more — in comfort, food, medical risk, or hotel nights — than owning and maintaining the system. It is not worth it as a status object or a guaranteed real-estate premium.",
    sections: [
      {
        heading: "Value is personal, not a spreadsheet from a vendor",
        paragraphs: [
          "If someone in the house depends on powered medical equipment, the value conversation is short. If you work from home through Louisiana summers, cooling and internet have a work value. If you lose power twice a year for twenty minutes, the math is different.",
          "We will not claim a generator “adds $X to resale.” That number is not something this company has measured, and national anecdotes are not your appraisal.",
        ],
      },
      {
        heading: "Count ownership, not just the install invoice",
        paragraphs: [
          "Fuel, exercise, oil changes, and eventual repairs are part of the cost. A unit that is never serviced is a poor investment even if the install was cheap. See our maintenance article for the ownership rhythm, not a service-contract pitch we do not offer yet.",
        ],
      },
      {
        heading: "A smaller, honest system can beat a theatrical one",
        paragraphs: [
          "If you cannot fund a true whole-home design, a well-designed essential-circuit standby system that actually starts the things you care about is worth more than an undersized “whole-house” unit that drops the air conditioner.",
          "Worth is not kilowatts. Worth is whether the house remains the house you meant to keep.",
        ],
      },
    ],
    related: [
      "whole-home-generator-cost-louisiana",
      "what-size-generator-do-i-need",
      "understanding-generator-maintenance",
    ],
  },
  {
    slug: "how-automatic-transfer-switches-work",
    title: "How Automatic Transfer Switches Work",
    metaTitle: "How Automatic Transfer Switches Work | Capital Generator Co.",
    metaDescription:
      "A plain-language explanation of automatic transfer switches: isolating the utility, connecting the generator, and returning the home to the grid.",
    category: "ownership",
    publishedAt: "2026-11-16",
    updatedAt: "2026-11-16",
    readMinutes: 7,
    image: "/images/standby-generator-closeup.jpg",
    imageAlt: "Standby generator that depends on an automatic transfer switch inside the electrical system",
    lede: "An automatic transfer switch is the device that keeps your generator from fighting the utility. It is not optional on a standby system, and it is not the same thing as a breaker’s handle tie.",
    sections: [
      {
        heading: "Watch, disconnect, connect",
        paragraphs: [
          "The switch monitors incoming utility power. When voltage leaves the acceptable range, it tells the generator to start. After the generator is ready, the switch opens the utility path and closes the generator path so the selected circuits are fed from the engine.",
          "When utility power is healthy again for a defined period, the switch sends the house back to the grid and allows the generator to cool down and stop. Exact timers vary by manufacturer. Treat any “10 to 30 seconds” figure as typical industry language, not a stopwatch guarantee.",
        ],
      },
      {
        heading: "Why backfeeding is the thing this prevents",
        paragraphs: [
          "If a generator feeds a house that is still connected to the grid, electricity can leave the meter toward a line a worker thinks is dead. Transfer equipment exists to prevent that. It is a safety device, not an accessory upsell.",
        ],
      },
      {
        heading: "Whole-panel, service-entrance, and managed circuits",
        paragraphs: [
          "Some transfers take the entire service. Some sit downstream and cover a subset of circuits. Some add load management so large motors do not start as a mob. The right type depends on the panel, the generator, and which circuits define the house for you.",
          "This is governed by the National Electrical Code and local amendments. The article is an explanation, not a wiring diagram. Installation belongs to licensed electrical work.",
        ],
      },
    ],
    related: [
      "standby-vs-portable-generators",
      "what-happens-when-utility-power-returns",
      "what-size-generator-do-i-need",
    ],
    sources: [
      {
        label: "NFPA — electrical safety resources",
        href: "https://www.nfpa.org/",
      },
    ],
  },
  {
    slug: "what-to-consider-before-buying-home-standby-generator",
    title: "What to Consider Before Buying a Home Standby Generator",
    metaTitle: "What to Consider Before Buying a Standby Generator | Capital Generator Co.",
    metaDescription:
      "A practical checklist before buying a home standby generator: loads, fuel, placement, permits, and who will actually install and maintain it.",
    category: "ownership",
    publishedAt: "2026-11-16",
    updatedAt: "2026-11-16",
    readMinutes: 8,
    image: "/images/louisiana-raised-home.jpg",
    imageAlt: "Louisiana home where generator placement and elevation should be planned before purchase",
    lede: "The wrong time to learn about pads, permits, and air-conditioner starting current is after a crate is sitting in the driveway. Walk the property on paper first.",
    sections: [
      {
        heading: "Start with loads and fuel, not a brand",
        paragraphs: [
          "Write the must-run list. Note natural gas, propane, or neither. Photograph the panel directory and the likely outdoor location. Those four things eliminate more bad purchases than any brochure.",
          "Brand pages on this site are educational. Capital Generator Co. plans to represent Generac, Briggs & Stratton, and Kohler, and is not an authorized dealer for those manufacturers today. Do not let a logo substitute for a load list.",
        ],
      },
      {
        heading: "Placement is a technical choice",
        paragraphs: [
          "Clearances from openings, property lines, and the exhaust path are in the manufacturer instructions and the code. Live oaks, fences, AC condensers, and dog runs all compete for the same strip of yard. Raised houses add elevation. Flood history adds another veto.",
        ],
      },
      {
        heading: "Name the humans in the plan",
        paragraphs: [
          "Who pulls the permit? Who services the unit next year? Who do you call at 2 a.m. if it does not start? If those answers are blank, you are buying a machine, not a backup-power system.",
          "During our pre-launch period, Capital Generator Co. cannot be that installer. If you need work now, hire someone who legally can. If you are planning ahead of our anticipated 2027 launch, the interest list is the honest next step.",
        ],
      },
    ],
    related: [
      "whole-home-generator-cost-louisiana",
      "what-size-generator-do-i-need",
      "understanding-generator-maintenance",
    ],
  },
  {
    slug: "what-happens-when-utility-power-returns",
    title: "What Happens to Your Generator When Utility Power Returns?",
    metaTitle: "When Utility Power Returns | Capital Generator Co.",
    metaDescription:
      "How a standby generator and transfer switch return a house to the grid, cool down, and stop — and what you should not do while that happens.",
    category: "ownership",
    publishedAt: "2026-11-17",
    updatedAt: "2026-11-17",
    readMinutes: 6,
    image: "/images/hero-standby-louisiana-home.jpg",
    imageAlt: "Residential standby generator waiting through an outage beside a home",
    lede: "When the grid comes back, a standby system is supposed to notice, wait until the utility looks stable, reconnect the house, and shut itself down. You should not be flipping breakers in a panic while it does that.",
    sections: [
      {
        heading: "The transfer switch is still in charge",
        paragraphs: [
          "Utility voltage returning once for a blink is not always enough. Controllers typically require the utility to remain stable for a short period so the house is not slammed back and forth. Then the switch reconnects the utility path and drops the generator path.",
          "The generator usually runs a cool-down period so it is not stopped at full heat. Lights may flicker. That can be normal. It is not a signal to disable safeties.",
        ],
      },
      {
        heading: "What not to do",
        paragraphs: [
          "Do not pull the generator’s circuit breakers to “help it along” unless the owner’s manual tells you to for a specific procedure. Do not run a portable in parallel with a standby system. Do not assume a failed transfer is something to bypass with cords through a window.",
          "If the generator keeps running after the rest of the street is on, that is a service question — for a qualified technician, once you have one. It is not a DIY rewire.",
        ],
      },
      {
        heading: "After the outage",
        paragraphs: [
          "Note how long the outage lasted and whether any loads tripped. That log helps the next maintenance visit. If you smelled fuel, saw water at the pad, or heard a fault the controller stored, write it down. Future-you will not remember July clearly.",
        ],
      },
    ],
    related: [
      "how-automatic-transfer-switches-work",
      "understanding-generator-maintenance",
      "standby-vs-portable-generators",
    ],
  },
  {
    slug: "understanding-generator-maintenance",
    title: "Understanding Generator Maintenance Requirements",
    metaTitle: "Home Generator Maintenance | Capital Generator Co.",
    metaDescription:
      "What home standby generator maintenance actually involves: exercise cycles, oil, filters, batteries, and load tests. No fake service-plan offer.",
    category: "ownership",
    publishedAt: "2026-11-17",
    updatedAt: "2026-11-17",
    readMinutes: 7,
    image: "/images/standby-generator-closeup.jpg",
    imageAlt: "Standby generator enclosure that requires periodic maintenance to start when needed",
    lede: "Standby generators that are never maintained are decorative boxes. The first outage is a poor time to learn that the battery is dead and the oil was never changed.",
    sections: [
      {
        heading: "Exercise is not maintenance enough",
        paragraphs: [
          "Controllers typically run a scheduled exercise so seals stay wet and the engine proves it can start. That cycle does not replace oil changes, filter changes, or a technician’s inspection. An unloaded weekly start can also hide problems that only appear under air-conditioning load.",
        ],
      },
      {
        heading: "The usual ownership rhythm",
        paragraphs: [
          "Manufacturer literature — not this article — sets the interval for your model. In general terms, owners should expect oil and oil-filter service, air-filter attention in this dusty, humid climate, spark plugs on a schedule, battery testing, and a look at rodent screens, rust, and fuel connections.",
          "South Louisiana humidity and salt-influenced air in coastal parishes are harder on enclosures and electrical connections than a dry inland climate. Visual checks after storms are reasonable. Standing water at the pad is a stop-work condition.",
        ],
      },
      {
        heading: "What we are not selling today",
        paragraphs: [
          "Capital Generator Co. does not currently offer maintenance contracts, 24/7 service, or warranties. When those exist as verified offerings, they will be described as such. Skipping maintenance because no one has called you is still a bad idea; hire a currently operating provider if the unit you already own needs care now.",
        ],
      },
    ],
    related: [
      "what-happens-when-utility-power-returns",
      "is-a-whole-home-generator-worth-it",
      "what-to-consider-before-buying-home-standby-generator",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function relatedArticles(slug: string) {
  const current = getArticle(slug);
  if (!current) return [];
  return current.related
    .map((relatedSlug) => getArticle(relatedSlug))
    .filter((article): article is Article => Boolean(article));
}

export const articleCategories: Record<Article["category"], string> = {
  cost: "Cost",
  sizing: "Sizing",
  fuel: "Fuel",
  preparedness: "Preparedness",
  ownership: "Ownership",
};
