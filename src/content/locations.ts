import type { LocationPage } from "@/types/content";

const plannedPermitting =
  "Standby generator projects typically need electrical permitting and, where fuel piping is new, additional mechanical or gas approvals. Exact forms, inspections, and fees are set by the local building department. Capital Generator Co. will publish verified parish steps only after we confirm them. Until then, treat this as a reminder to ask the parish — not as a permit guide.";

export const regions = [
  {
    id: "baton-rouge",
    name: "Greater Baton Rouge",
    summary:
      "The primary market: East Baton Rouge and neighboring Ascension, Livingston, and West Baton Rouge communities.",
  },
  {
    id: "northshore",
    name: "Northshore and Tangipahoa",
    summary:
      "St. Tammany and Tangipahoa towns along I-12 and the lakefront, where trees, humidity, and mixed utilities shape backup-power design.",
  },
  {
    id: "new-orleans",
    name: "Greater New Orleans",
    summary:
      "Orleans and nearby Jefferson, St. Charles, and Plaquemines communities where elevation, historic housing, and heat all matter.",
  },
  {
    id: "lafayette",
    name: "Lafayette and Acadiana",
    summary:
      "Lafayette Parish and nearby Acadiana towns with a mix of city utility service and parish growth on the edge of town.",
  },
  {
    id: "houma",
    name: "Houma and Thibodaux",
    summary:
      "Terrebonne and Lafourche communities where tropical weather, elevation, and longer outages after coastal storms are part of homeowner planning.",
  },
] as const;

export const locations: LocationPage[] = [
  {
    slug: "baton-rouge-la",
    name: "Baton Rouge",
    parish: "East Baton Rouge Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Baton Rouge is Capital Generator Co.’s primary market. Capital-city housing ranges from Mid City bungalows and University-area cottages to newer south Baton Rouge and Shenandoah-area homes with large HVAC loads.",
    weather:
      "East Baton Rouge summers are long, humid, and air-conditioning dependent. Afternoon storms and the Atlantic hurricane season (June 1–November 30) are the outages people remember; winter ice is less common than heat, but still appears some years. Backup power here is usually a cooling and refrigeration conversation, not a furnace conversation.",
    backupBenefits:
      "Standby systems in Baton Rouge are typically asked to keep at least one air conditioner, refrigeration, communications, and medical devices running after Entergy or a cooperative outage. Whole-home coverage is a load-design choice, not a slogan — two-story houses in the south parish with dual HVAC systems are a different problem than a cottage near downtown.",
    sizingNotes:
      "Do not size a Baton Rouge generator by heated square footage. Start with compressor count and tonnage, electric versus gas water heating, and whether the home has a sewage ejector. Many local houses also have pool equipment that should be left off the automatic load unless the generator is built for it.",
    costFactors:
      "Cost in Baton Rouge moves with gas availability (common in many subdivisions, absent in others), rear-yard access around live oaks, and whether the panel is a 150- or 200-amp service that can accept the transfer equipment. We will not publish a fake citywide average.",
    permitting:
      "Electrical work in the City of Baton Rouge / East Baton Rouge Parish is administered through the parish development and building-permit process. Confirm current generator and electrical permit requirements with the East Baton Rouge Parish Department of Development before any installation is planned. " +
      plannedPermitting,
    nearby: [
      "prairieville-la",
      "gonzales-la",
      "denham-springs-la",
      "zachary-la",
      "central-la",
      "port-allen-la",
    ],
    faqs: [
      {
        question: "Do you have a Baton Rouge shop location?",
        answer:
          "No public office or showroom is listed yet. We will not invent an address. Service-area language on this page describes the Baton Rouge market, not a storefront.",
      },
      {
        question: "Is generator installation currently available in Baton Rouge?",
        answer:
          "Request a free consultation. Include that the home is in Baton Rouge and we will follow up. Submitting the form does not by itself book an installation.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Baton Rouge, LA | Capital Generator Co.",
    metaDescription:
      "Whole-home and standby generator installation for Baton Rouge. Learn local sizing, heat-driven loads, and permitting questions — no fake office or reviews.",
  },
  {
    slug: "prairieville-la",
    name: "Prairieville",
    parish: "Ascension Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Prairieville’s growth along the I-10 corridor means many homes are relatively new, on larger lots, and built around central air. That is a different standby-generator conversation than an older in-town cottage.",
    weather:
      "Ascension Parish sees the same Gulf humidity and hurricane-season risk as Baton Rouge, with plenty of convective storms. Newer subdivisions can still lose power when transmission or feeder issues hit the corridor — a new house is not a new grid.",
    backupBenefits:
      "Families in Prairieville often want the house to stay on the thermostat they already use, including a large primary air conditioner and a packed refrigerator. Automatic standby is the product that matches that expectation; a portable unit in the driveway usually does not.",
    sizingNotes:
      "Many Prairieville homes have open plans and high-SEER equipment — and still need a serious look at compressor starting current. HOA lot lines and pad screening also show up here more often than in unincorporated acreage. Square footage of a 2018 build is not a kilowatt rating.",
    costFactors:
      "Costs often hinge on how far the pad sits from the gas meter in a wide lot, HOA cosmetic rules, and whether the builder left a 200-amp panel with room for transfer equipment. Underground utilities can complicate trenching; they do not make the generator optional.",
    permitting:
      "Prairieville addresses follow Ascension Parish permitting. Confirm generator, electrical, and gas-piping requirements with the Ascension Parish Building Department. " +
      plannedPermitting,
    nearby: ["gonzales-la", "geismar-la", "baton-rouge-la", "st-gabriel-la"],
    faqs: [
      {
        question: "Are Prairieville HOAs a problem for generators?",
        answer:
          "Covenants can affect screening, noise expectations, and placement. They do not replace electrical code. Check both the parish and the association before you pick a pad location.",
      },
      {
        question: "Is this an active service area?",
        answer:
          "Yes. Request a free consultation and include that the home is in Prairieville. We will follow up.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Prairieville, LA | Capital Generator Co.",
    metaDescription:
      "Standby generator installation for Prairieville and Ascension Parish. Local notes on new-construction loads, HOAs, and parish permitting.",
  },
  {
    slug: "gonzales-la",
    name: "Gonzales",
    parish: "Ascension Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Gonzales sits at the industrial and residential crossroads of Ascension Parish. Homes range from established in-town streets to newer neighborhoods feeding off Airline Highway and I-10.",
    weather:
      "The same heat-and-humidity pattern as the rest of the river parishes applies. When regional transmission is stressed by Gulf storms, Gonzales households feel it in the same week as Prairieville and St. Gabriel — cooling load included.",
    backupBenefits:
      "Backup power here is often about keeping a household functional through multi-hour feeder outages and the longer interruptions that follow tropical weather. Refrigeration and air conditioning dominate the wish list; workshop or camper loads should be called out separately so they are not silently included.",
    sizingNotes:
      "Watch for mixed fuel: some Gonzales streets have natural gas, some do not. A generator sized on a neighbor’s 22 kW unit without comparing HVAC tonnage is still a guess. Service-entrance ratings on older in-town panels also need a look before anyone promises whole-panel transfer.",
    costFactors:
      "In-town lots can be tighter on clearance and exhaust direction. Newer lots trade that for longer private drives and HOA screening. Gas line length and panel vintage are the two numbers that usually explain why two Gonzales quotes would not match.",
    permitting:
      "Gonzales projects follow Ascension Parish building and electrical permitting. Confirm current rules with the parish building department rather than assuming Baton Rouge paperwork applies. " +
      plannedPermitting,
    nearby: ["prairieville-la", "geismar-la", "sorrento-la", "baton-rouge-la"],
    faqs: [
      {
        question: "Do you install in the industrial corridor?",
        answer:
          "This website is about residential standby systems. We are not advertising commercial or industrial generator work.",
      },
      {
        question: "Is Gonzales currently served?",
        answer:
          "Yes. Request a free consultation and include that the home is in Gonzales. We will follow up.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Gonzales, LA | Capital Generator Co.",
    metaDescription:
      "Home generator installation in Gonzales, LA. Ascension Parish notes on fuel mix, panels, and tropical-weather backup — no invented prices.",
  },
  {
    slug: "denham-springs-la",
    name: "Denham Springs",
    parish: "Livingston Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Denham Springs and the Watson/Juban growth areas are Livingston Parish residential markets where flooding history, clay soils, and fast suburban growth all show up in a generator conversation.",
    weather:
      "Livingston Parish shares Gulf humidity and hurricane-season power loss with the capital region. The August 2016 flood is part of local memory: water, not just wind, can take a house down. A generator is not a flood-mitigation device.",
    backupBenefits:
      "After a grid outage, families still want cooling, sump or drainage pumps where they exist, and refrigeration. The useful design question is elevation: pad height, electrical gear, and whether the planned location was underwater in past events. Backup power that sits in a future flood is a stranded asset.",
    sizingNotes:
      "Many Denham Springs homes are on slabs with substantial HVAC. Some properties also have well or sewage equipment that must be on the load list. Do not let a square-footage chart skip the pump. If the house was elevated or rebuilt after flooding, the electrical service may be newer than the neighbors’ — another reason not to copy a size.",
    costFactors:
      "Soil, drainage, and pad elevation can add site work you would not see on a high-and-dry East Baton Rouge lot. Cooperative versus investor-owned utility territories also vary by exact address in Livingston Parish. We will not guess your provider from a ZIP code alone.",
    permitting:
      "Confirm generator and electrical permitting with Livingston Parish (and the City of Denham Springs if the address is inside city limits). Floodplain rules, if they apply to the lot, are a separate conversation from the electrical permit. " +
      plannedPermitting,
    nearby: ["walker-la", "baton-rouge-la", "central-la", "ponchatoula-la"],
    faqs: [
      {
        question: "Will a generator help if the house floods?",
        answer:
          "No. A generator needs dry, code-compliant equipment and fuel. Floods are an elevation and insurance problem. Never start flooded equipment.",
      },
      {
        question: "Is Denham Springs an active service area?",
        answer:
          "Yes. Request a free consultation and include that the home is in Denham Springs. We will follow up.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Denham Springs, LA | Capital Generator Co.",
    metaDescription:
      "Standby generator installation in Denham Springs and Livingston Parish, with local notes on flooding, pads, and HVAC-driven sizing.",
  },
  {
    slug: "covington-la",
    name: "Covington",
    parish: "St. Tammany Parish",
    region: "Northshore and Tangipahoa",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Covington’s oak canopy, mixed historic and new residential streets, and Northshore weather make standby power a trees-and-humidity problem as much as a kilowatt problem.",
    weather:
      "St. Tammany gets Gulf moisture, tropical remnants, and occasional winter freezes that the river parishes sometimes miss. Live oaks are an asset until they take a line down. Outages here are often local and messy rather than a single clean feeder event.",
    backupBenefits:
      "Homeowners typically want the house habitable through a multi-day Northshore outage: refrigeration, well or sewer equipment on larger lots, internet, and air conditioning. Automatic standby matches the “we are not standing outside with a cord” expectation better than a portable unit under a dripping oak.",
    sizingNotes:
      "Lot size can hide long gas runs from the meter to a rear pad. Historic downtown-adjacent homes may have tighter electrical services than a new Madisonville-area build. Size from loads and service, not from the parish the house sits in.",
    costFactors:
      "Tree protection, crane access, and HOA or historic-district aesthetics can matter as much as the generator class. Propane appears more often on larger lots without gas mains. Those are cost drivers, not surprises, if they are named early.",
    permitting:
      "Confirm requirements with St. Tammany Parish government and, if the property is inside Covington city limits, with the City of Covington. Do not assume New Orleans or Baton Rouge permit packets apply. " +
      plannedPermitting,
    nearby: ["mandeville-la", "madisonville-la", "abita-springs-la", "hammond-la"],
    faqs: [
      {
        question: "Do you have a Northshore office?",
        answer:
          "No. We will not list a fake Covington address. This page describes the Covington market, not a storefront.",
      },
      {
        question: "Can a generator sit under oak cover?",
        answer:
          "Placement has to follow manufacturer clearances, exhaust rules, and a location that can actually be serviced. Trees are a site constraint, not a decoration choice.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Covington, LA | Capital Generator Co.",
    metaDescription:
      "Generator installation for Covington and St. Tammany Parish. Local notes on oaks, mixed housing, and Northshore outage patterns.",
  },
  {
    slug: "hammond-la",
    name: "Hammond",
    parish: "Tangipahoa Parish",
    region: "Northshore and Tangipahoa",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Hammond sits at the I-12 and I-55 crossroads with a university-town mix of historic streets, student-adjacent rentals, and newer parish growth. Capital Generator Co. treats it as a residential market, not a commercial campus business.",
    weather:
      "Tangipahoa Parish takes Gulf heat, heavy rain, and tropical-season wind. I-12 corridor outages can be regional; neighborhood outages can be a single tree. Either way, summer indoor temperatures climb fast without air conditioning.",
    backupBenefits:
      "Owner-occupied homes are the audience for a standby system. The value is automatic restoration for cooling, refrigeration, and medical devices when you are not home — including during a long weekend away from campus-area traffic.",
    sizingNotes:
      "Older Hammond houses may combine window units, a single aging air conditioner, and an electric range. Newer parish homes look more like Prairieville: one or two central systems. Those are different kilowatt problems with the same ZIP prefix. Ask for the HVAC list, not the year the railroad came through.",
    costFactors:
      "Fuel mix is uneven. Some addresses have natural gas; others will need propane. Panel vintage on in-town streets is a frequent limiter. We will not average those into a fake “Hammond install price.”",
    permitting:
      "Confirm generator permitting with the City of Hammond for in-city addresses and with Tangipahoa Parish for unincorporated addresses. " +
      plannedPermitting,
    nearby: ["ponchatoula-la", "covington-la", "natalbany-la", "independence-la"],
    faqs: [
      {
        question: "Do you serve student rentals?",
        answer:
          "Our planned service is residential standby for homeowners. We are not advertising property-management or commercial packages.",
      },
      {
        question: "Is Hammond currently active?",
        answer:
          "Yes. Request a free consultation and include that the home is in Hammond. We will follow up.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Hammond, LA | Capital Generator Co.",
    metaDescription:
      "Whole-home generator installation in Hammond and Tangipahoa Parish, with local notes on housing mix, fuel, and summer outages.",
  },
  {
    slug: "houma-la",
    name: "Houma",
    parish: "Terrebonne Parish",
    region: "Houma and Thibodaux",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Houma is a coastal-plain city where tropical weather, elevation, and longer restoration times after major Gulf storms shape why homeowners look at standby generators.",
    weather:
      "Terrebonne Parish is more exposed to tropical systems than inland Baton Rouge. Public memory of storms such as Hurricane Ida in 2021 is a reason people research backup power — and also a reason to be honest: a generator does not replace evacuation orders, roof straps, or flood insurance.",
    backupBenefits:
      "When families can stay, they want cooling, refrigeration, and communications through a restoration that may last longer than a typical thunderstorm outage. Automatic standby is for that aftermath, not for riding landfall outside.",
    sizingNotes:
      "Raised homes change pad and gas-piping geometry. Flood elevation can force equipment higher, which is a structural and cost issue. HVAC is still the load that decides whether “whole-home” is real. Salt air and humidity also make enclosure and maintenance conversations more important than in drier climates.",
    costFactors:
      "Elevation, soil, and fuel availability can all stack. Some neighborhoods have gas; others will be propane. Access for setting a unit on a raised lot is not the same as rolling a pallet off a truck in a flat subdivision. Those are Houma-specific cost drivers.",
    permitting:
      "Confirm requirements with the City of Houma / Terrebonne Parish consolidated government building and permit offices. Floodplain development rules may apply in addition to electrical permits. " +
      plannedPermitting,
    nearby: ["thibodaux-la", "gray-la", "raceland-la", "lockport-la"],
    faqs: [
      {
        question: "Should I stay in Houma during a hurricane because I have a generator?",
        answer:
          "No. Follow official evacuation guidance. A generator is for recovery when it is safe to be home.",
      },
      {
        question: "Are you installing in Houma now?",
        answer:
          "Request a free consultation and include that the home is in Houma. We will follow up.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Houma, LA | Capital Generator Co.",
    metaDescription:
      "Standby generator installation in Houma and Terrebonne Parish. Honest notes on tropical weather, elevation, and what backup power cannot do.",
  },
  {
    slug: "lafayette-la",
    name: "Lafayette",
    parish: "Lafayette Parish",
    region: "Lafayette and Acadiana",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Lafayette is the Acadiana hub on this map: a full-size city with its own utility inside city limits and parish growth in every direction.",
    weather:
      "Acadiana heat is not a milder version of Baton Rouge heat. Summers are long, humidity is high, and air conditioning is how houses stay livable. Tropical weather still arrives from the Gulf; ice is uncommon but not impossible.",
    backupBenefits:
      "Standby power in Lafayette is usually about keeping the house on its own thermostat during a feeder outage or a multi-day storm restoration. City residents on Lafayette Utilities System and parish residents on other providers can see different outage patterns — the generator conversation is still a load conversation.",
    sizingNotes:
      "Inside the city, gas availability and panel type vary by neighborhood the same way they do anywhere. Youngsville- and Broussard-adjacent growth looks more like new suburban HVAC-heavy construction. Do not import a Baton Rouge neighbor’s kilowatt number and call it an Acadiana design.",
    costFactors:
      "Who provides electricity at the address (city utility versus another provider) does not set the generator price, but it can change interconnection conversations. Gas piping, pad access, and transfer type still dominate the bid. We will not invent an Acadiana package rate.",
    permitting:
      "In-city work is typically permitted through Lafayette Consolidated Government. Parish addresses may follow a different desk than a downtown permit. Confirm before anyone orders equipment. " +
      plannedPermitting,
    nearby: ["youngsville-la", "broussard-la", "scott-la", "carencro-la", "new-iberia-la"],
    faqs: [
      {
        question: "Do you already serve Lafayette?",
        answer:
          "Yes. Request a free consultation and include that the home is in Lafayette. We will follow up.",
      },
      {
        question: "Is LUS approval required?",
        answer:
          "Utility notification or interconnection rules depend on the provider and the transfer design. We will document verified steps after we confirm them — not before.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Lafayette, LA | Capital Generator Co.",
    metaDescription:
      "Whole-home generator installation in Lafayette and Acadiana. Local notes on heat, city versus parish utilities, and honest cost variables.",
  },
  {
    slug: "mandeville-la",
    name: "Mandeville",
    parish: "St. Tammany Parish",
    region: "Northshore and Tangipahoa",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Mandeville’s lakefront setting, older cottages, and tree-covered streets create a standby-generator project that is as much about wind, oaks, and placement as it is about kilowatts.",
    weather:
      "Lake Pontchartrain does not make summers cool. It does add wind exposure and moisture. Tropical remnants and line-downing trees are the typical outage story; heat makes the outage urgent.",
    backupBenefits:
      "Households want to stay in the house after the weather passes: air conditioning, refrigeration, and communications. Lakefront and near-shore lots also need a hard look at equipment elevation and corrosion. Automatic standby is the product; it is not a seawall.",
    sizingNotes:
      "Cottages and renovated camps can have unusual electrical services. Larger inland Mandeville homes look more like conventional suburban load profiles. Both exist in the same city. Size the house you have, including whether a second living space or guest suite added an air handler nobody mentioned.",
    costFactors:
      "Salt-influenced air, tight lots toward the lake, and tree removal or protection can all appear on a real bid. Gas versus propane splits by street. Those details are why a Covington quote would not automatically transfer to Mandeville.",
    permitting:
      "Confirm City of Mandeville requirements for in-city lots and St. Tammany Parish requirements for parish lots. Lakefront or floodplain constraints, if any, are in addition to the electrical permit. " +
      plannedPermitting,
    nearby: ["covington-la", "madisonville-la", "slidell-la", "abita-springs-la"],
    faqs: [
      {
        question: "Can I put a generator on the lakeside of the house?",
        answer:
          "Placement has to satisfy clearances, exhaust, flooding risk, and manufacturer instructions. Lakefront preference is not a code argument.",
      },
      {
        question: "Is Mandeville active for Capital Generator Co.?",
        answer:
          "Yes. Request a free consultation and include that the home is in Mandeville. We will follow up.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Mandeville, LA | Capital Generator Co.",
    metaDescription:
      "Standby generator installation in Mandeville, LA. Northshore notes on lakefront lots, oaks, and heat-driven backup power.",
  },
  {
    slug: "new-orleans-la",
    name: "New Orleans",
    parish: "Orleans Parish",
    region: "Greater New Orleans",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "New Orleans is a secondary market with housing stock that does not behave like a Baton Rouge subdivision: historic wiring, raised homes, tight lots, and a city permitting environment of its own.",
    weather:
      "Orleans Parish combines Gulf heat, tropical-season risk, and cloudbursts that flood streets even when the house stays dry. Public history from Katrina in 2005 onward is why residents take outages seriously. A generator still does not replace pumping, levees, or evacuation decisions.",
    backupBenefits:
      "When it is safe to remain, backup power keeps refrigeration, medical devices, communications, and — if sized for it — cooling through an Entergy New Orleans outage. Shotgun houses and large Uptown homes will not share a kilowatt number. The benefit is habitability after the weather, not a promise the neighborhood stays dry.",
    sizingNotes:
      "Historic panels, shared walls, limited side-yard clearances, and window-unit versus central-air mixes are common. Some raised homes need creative but still code-legal pad and piping paths. Window units change the load math completely compared with a 4-ton condenser on a slab in Kenner.",
    costFactors:
      "Labor and access in dense neighborhoods, possible panel replacement, and city permitting complexity can exceed a suburban Parish job even when the generator is smaller. Gas availability is neighborhood-specific. We will not advertise a “New Orleans special” price.",
    permitting:
      "Confirm requirements with the City of New Orleans safety and permits office (building and electrical). Historic district design review, if it applies, is a separate path from the electrical permit. " +
      plannedPermitting,
    nearby: ["metairie-la", "kenner-la", "harahan-la", "gretna-la", "belle-chasse-la"],
    faqs: [
      {
        question: "Do you work in every New Orleans neighborhood?",
        answer:
          "Request a consultation with the neighborhood and a photo of the likely pad location. Site access, permitting, and housing type still decide whether a given lot is a candidate. We will not pretend every address is identical.",
      },
      {
        question: "Are you a New Orleans licensed contractor today?",
        answer:
          "We do not advertise current New Orleans contractor licensing. That claim will appear only after it is verified.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation New Orleans, LA | Capital Generator Co.",
    metaDescription:
      "Home generator installation in New Orleans. Honest notes on historic housing, heat, city permitting, and what backup power cannot solve.",
  },
  {
    slug: "slidell-la",
    name: "Slidell",
    parish: "St. Tammany Parish",
    region: "Northshore and Tangipahoa",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Slidell sits on the eastern Northshore where I-10, wetlands, and pine-and-oak neighborhoods meet. It is a Capital Generator Co. market with a different storm story than Covington even though they share a parish.",
    weather:
      "Eastern St. Tammany takes tropical weather, heavy rain, and wind that has historically punished trees and lines — including during Katrina in 2005. Summer heat still makes an outage a cooling emergency within hours.",
    backupBenefits:
      "Homeowners looking at standby power usually want the house to remain livable after a regional storm: air conditioning, refrigeration, and communications. Wet lots also make pump loads worth listing. Automatic transfer is the feature; flood mitigation is a different project.",
    sizingNotes:
      "Housing ranges from older in-town streets to larger parish lots toward Pearl River. HVAC counts differ. So does fuel: some subdivisions have gas, some will need propane. Size from the panel and the compressors, not from “Slidell houses are about 2,000 square feet.”",
    costFactors:
      "Drainage, pad elevation, and tree work can show up before the generator does. I-10 corridor growth includes HOA rules similar to other Northshore suburbs. Those constraints belong in the first notes you send with a consultation request.",
    permitting:
      "Confirm City of Slidell rules for municipal addresses and St. Tammany Parish rules for unincorporated addresses. " +
      plannedPermitting,
    nearby: ["pearl-river-la", "mandeville-la", "lacombe-la", "new-orleans-la"],
    faqs: [
      {
        question: "Is Slidell served yet?",
        answer:
          "Yes. Request a free consultation and include that the home is in Slidell. We will follow up.",
      },
      {
        question: "Does a generator help with street flooding?",
        answer:
          "No. Keep equipment above water and follow local flood guidance. A generator is not a pump station.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Slidell, LA | Capital Generator Co.",
    metaDescription:
      "Standby generator installation in Slidell, LA. Eastern Northshore notes on storms, trees, fuel mix, and honest placement limits.",
  },
  {
    slug: "thibodaux-la",
    name: "Thibodaux",
    parish: "Lafourche Parish",
    region: "Houma and Thibodaux",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Thibodaux is a Lafourche Parish city with bayou-adjacent neighborhoods, a university presence, and the same tropical-weather planning problem as nearby Houma — without being the same housing stock.",
    weather:
      "Lafourche Parish sits in the Gulf weather pattern: heat, humidity, and tropical-season wind and rain. Restorations after major storms can run long. That is the practical reason homeowners research standby generators in the off-season.",
    backupBenefits:
      "The job of a home standby system here is habitability after it is safe to stay: cooling, refrigeration, communications, and any medical devices. It is not a reason to ignore evacuation guidance issued for the parish.",
    sizingNotes:
      "In-town Thibodaux houses and parish lots toward Raceland do not share a default kW. Gas availability is uneven. University-adjacent rentals are not the customer this page is written for; owner-occupied homes with central air are.",
    costFactors:
      "Fuel type, panel vintage, and how close the pad can sit to the house without violating clearances explain most of the spread. Coastal humidity also makes a maintenance plan part of the ownership cost even though it is not a line on the equipment invoice.",
    permitting:
      "Confirm City of Thibodaux requirements for in-city property and Lafourche Parish requirements for parish property. " +
      plannedPermitting,
    nearby: ["houma-la", "raceland-la", "gray-la", "lockport-la"],
    faqs: [
      {
        question: "Are you based in Thibodaux?",
        answer:
          "We do not list a Thibodaux office. Competing companies might; we will not copy an address we do not have.",
      },
      {
        question: "Is installation available now?",
        answer:
          "Request a free consultation and include that the home is in Thibodaux. We will follow up.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Thibodaux, LA | Capital Generator Co.",
    metaDescription:
      "Home generator installation in Thibodaux and Lafourche Parish. Local notes on bayou-country weather, sizing, and permitting questions.",
  },
];

const unpublished = (
  slug: string,
  name: string,
  parish: string,
  region: string,
  nearby: string[],
): LocationPage => ({
  slug,
  name,
  parish,
  region,
  published: false,
  indexable: false,
  status: "planned",
  summary: `${name} is on the planned Capital Generator Co. map. A full local page will be published when unique, verified content is ready.`,
  weather: "",
  backupBenefits: "",
  sizingNotes: "",
  costFactors: "",
  permitting: plannedPermitting,
  nearby,
  faqs: [],
  metaTitle: `${name} generator installation (unpublished)`,
  metaDescription: `${name} is a planned community. This page is not published.`,
});

locations.push(
  unpublished("central-la", "Central", "East Baton Rouge Parish", "Greater Baton Rouge", [
    "baton-rouge-la",
    "zachary-la",
    "denham-springs-la",
  ]),
  unpublished("walker-la", "Walker", "Livingston Parish", "Greater Baton Rouge", [
    "denham-springs-la",
    "baton-rouge-la",
  ]),
  unpublished("zachary-la", "Zachary", "East Baton Rouge Parish", "Greater Baton Rouge", [
    "baton-rouge-la",
    "central-la",
  ]),
  unpublished("port-allen-la", "Port Allen", "West Baton Rouge Parish", "Greater Baton Rouge", [
    "baton-rouge-la",
    "brusly-la",
  ]),
  unpublished("brusly-la", "Brusly", "West Baton Rouge Parish", "Greater Baton Rouge", [
    "port-allen-la",
    "addis-la",
    "baton-rouge-la",
  ]),
  unpublished("addis-la", "Addis", "West Baton Rouge Parish", "Greater Baton Rouge", [
    "brusly-la",
    "plaquemine-la",
  ]),
  unpublished("st-gabriel-la", "St. Gabriel", "Iberville Parish", "Greater Baton Rouge", [
    "gonzales-la",
    "geismar-la",
  ]),
  unpublished("geismar-la", "Geismar", "Ascension Parish", "Greater Baton Rouge", [
    "gonzales-la",
    "prairieville-la",
  ]),
  unpublished("madisonville-la", "Madisonville", "St. Tammany Parish", "Northshore and Tangipahoa", [
    "covington-la",
    "mandeville-la",
  ]),
  unpublished("ponchatoula-la", "Ponchatoula", "Tangipahoa Parish", "Northshore and Tangipahoa", [
    "hammond-la",
    "springfield-la",
  ]),
  unpublished("abita-springs-la", "Abita Springs", "St. Tammany Parish", "Northshore and Tangipahoa", [
    "covington-la",
    "mandeville-la",
  ]),
  unpublished("pearl-river-la", "Pearl River", "St. Tammany Parish", "Northshore and Tangipahoa", [
    "slidell-la",
  ]),
  unpublished("metairie-la", "Metairie", "Jefferson Parish", "Greater New Orleans", [
    "new-orleans-la",
    "kenner-la",
    "harahan-la",
  ]),
  unpublished("kenner-la", "Kenner", "Jefferson Parish", "Greater New Orleans", [
    "metairie-la",
    "new-orleans-la",
  ]),
  unpublished("harahan-la", "Harahan", "Jefferson Parish", "Greater New Orleans", [
    "river-ridge-la",
    "metairie-la",
  ]),
  unpublished("river-ridge-la", "River Ridge", "Jefferson Parish", "Greater New Orleans", [
    "harahan-la",
    "kenner-la",
  ]),
  unpublished("destrehan-la", "Destrehan", "St. Charles Parish", "Greater New Orleans", [
    "luling-la",
    "kenner-la",
  ]),
  unpublished("luling-la", "Luling", "St. Charles Parish", "Greater New Orleans", [
    "destrehan-la",
  ]),
  unpublished("belle-chasse-la", "Belle Chasse", "Plaquemines Parish", "Greater New Orleans", [
    "new-orleans-la",
  ]),
  unpublished("youngsville-la", "Youngsville", "Lafayette Parish", "Lafayette and Acadiana", [
    "lafayette-la",
    "broussard-la",
  ]),
  unpublished("broussard-la", "Broussard", "Lafayette Parish", "Lafayette and Acadiana", [
    "lafayette-la",
    "youngsville-la",
  ]),
  unpublished("scott-la", "Scott", "Lafayette Parish", "Lafayette and Acadiana", [
    "lafayette-la",
    "carencro-la",
  ]),
  unpublished("carencro-la", "Carencro", "Lafayette Parish", "Lafayette and Acadiana", [
    "lafayette-la",
    "scott-la",
  ]),
  unpublished("new-iberia-la", "New Iberia", "Iberia Parish", "Lafayette and Acadiana", [
    "lafayette-la",
  ]),
  unpublished("raceland-la", "Raceland", "Lafourche Parish", "Houma and Thibodaux", [
    "thibodaux-la",
    "lockport-la",
  ]),
  unpublished("gray-la", "Gray", "Terrebonne Parish", "Houma and Thibodaux", [
    "houma-la",
    "thibodaux-la",
  ]),
  unpublished("lockport-la", "Lockport", "Lafourche Parish", "Houma and Thibodaux", [
    "raceland-la",
    "thibodaux-la",
  ]),
);

export function publishedLocations() {
  return locations.filter((location) => location.published);
}

export function getLocation(slug: string) {
  return locations.find((location) => location.slug === slug);
}

export function locationsByRegion() {
  return regions.map((region) => ({
    ...region,
    cities: locations.filter((location) => location.region === region.name),
  }));
}
