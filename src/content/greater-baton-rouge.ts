import type { LocationPage } from "@/types/content";

const plannedPermitting =
  "Standby generator projects typically need electrical permitting and, where fuel piping is new, additional mechanical or gas approvals. Exact forms, inspections, and fees are set by the local building department. Capitol Generators will publish verified parish steps only after we confirm them. Until then, treat this as a reminder to ask the parish — not as a permit guide.";

export const greaterBatonRougeCities: LocationPage[] = [
  {
    slug: "geismar-la",
    name: "Geismar",
    parish: "Ascension Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Geismar sits along Louisiana Highway 30 in Ascension Parish, where river-road housing and newer subdivision streets share a parish with a heavy industrial corridor. Whole-home generator installation here is a residential conversation about heat, fuel, and lot layout — not a plant job.",
    weather:
      "Ascension Parish summers are long and humid. Afternoon storms and the June–November hurricane season are the outages households remember. Homes along the river corridor feel the same air-conditioning load as Gonzales and Prairieville even when the neighbor is a different kind of facility.",
    backupBenefits:
      "Automatic standby keeps refrigeration, communications, and — when sized for it — central air running after a feeder outage. Families in Geismar usually want the house to stay on the thermostat they already use, not a portable cord through a carport.",
    sizingNotes:
      "Newer Geismar-area houses often carry a large primary air conditioner and a packed kitchen on a 200-amp service. Older river-road homes can have tighter panels and mixed window-unit history. Natural gas is common on some streets and absent on others. Size from compressors and service, not from “Ascension houses are about 2,500 square feet.”",
    costFactors:
      "Pad location versus the gas meter, HOA screening on newer streets, and whether the panel can accept transfer equipment explain most of the spread. Industrial proximity does not change a residential bid by slogan — access, fuel, and electrical work still do.",
    permitting:
      "Geismar addresses follow Ascension Parish building and electrical permitting. Confirm current generator requirements with the Ascension Parish Building Department rather than assuming East Baton Rouge paperwork applies. " +
      plannedPermitting,
    nearby: ["gonzales-la", "prairieville-la", "dutchtown-la", "st-gabriel-la"],
    faqs: [
      {
        question: "Do you install commercial generators in the Geismar corridor?",
        answer:
          "This website is about residential standby systems for homes. We are not advertising commercial or industrial generator work.",
      },
      {
        question: "Can I get a generator quote for a Geismar home?",
        answer:
          "Yes. Request a free quote and include that the home is in Geismar. We will follow up.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Geismar, LA | Capitol Generators",
    metaDescription:
      "Whole-home generator installation in Geismar and Ascension Parish. Local notes on heat, fuel mix, and residential standby — not industrial work.",
  },
  {
    slug: "dutchtown-la",
    name: "Dutchtown",
    parish: "Ascension Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Dutchtown is the unincorporated Ascension growth belt between Prairieville and Gonzales along LA 73 and I-10. Many homes are relatively new, HVAC-heavy, and sitting on lots with HOA rules that belong in the first placement conversation.",
    weather:
      "Dutchtown takes the same Gulf humidity and hurricane-season risk as the rest of Ascension Parish. A new subdivision does not mean a new grid. Feeder and transmission events still leave houses dark in August heat.",
    backupBenefits:
      "Households here typically want whole-home generator installation that keeps central air, refrigeration, and internet running automatically. A portable unit in the driveway rarely matches that expectation on a two-story house with a large primary compressor.",
    sizingNotes:
      "Open plans and high-SEER equipment still need a look at compressor starting current. Dual HVAC, electric water heating, and pool equipment should be listed, not assumed off. Square footage of a 2010s build is not a kilowatt rating.",
    costFactors:
      "Wide lots can mean a long gas run. Underground utilities can complicate trenching. HOA cosmetic rules affect screening, not electrical code. Those are Dutchtown cost drivers, not surprises, if they are named with the quote request.",
    permitting:
      "Dutchtown addresses follow Ascension Parish permitting. Confirm generator, electrical, and gas-piping requirements with the parish building department. " +
      plannedPermitting,
    nearby: ["prairieville-la", "gonzales-la", "geismar-la", "baton-rouge-la"],
    faqs: [
      {
        question: "Are Dutchtown HOAs a problem for standby generators?",
        answer:
          "Covenants can affect screening, noise expectations, and pad placement. They do not replace electrical code. Check both the parish and the association before you pick a location.",
      },
      {
        question: "Is Dutchtown part of the Greater Baton Rouge service area?",
        answer:
          "Yes. Request a free generator quote and include that the home is in Dutchtown.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Dutchtown, LA | Capitol Generators",
    metaDescription:
      "Standby generator installation for Dutchtown and Ascension Parish. Local notes on new-construction HVAC loads, HOAs, and parish permitting.",
  },
  {
    slug: "central-la",
    name: "Central",
    parish: "East Baton Rouge Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Central is an incorporated city in East Baton Rouge Parish along Hooper Road and Greenwell Springs Road. Lots are often larger and more treed than south Baton Rouge subdivisions, which changes generator placement, fuel runs, and crane access.",
    weather:
      "Central sees the same long, humid summers and hurricane-season outages as the rest of the capital region. Trees that make the city livable are also how neighborhood lines come down. Backup power here is a cooling and refrigeration conversation.",
    backupBenefits:
      "Automatic standby is for the outage that starts while you are at work: air conditioning, refrigeration, well or sewer equipment on larger lots, and communications. Whole-home coverage is a load-design choice, not a slogan.",
    sizingNotes:
      "Some Central properties have wells or sewage ejectors that must be on the load list. Others look like conventional suburban HVAC. Do not copy a south Baton Rouge neighbor’s 22 kW unit without comparing compressors and service size.",
    costFactors:
      "Oak cover, rear-yard access, and whether natural gas reaches the pad are the usual movers. City of Central permitting is its own desk even though the parish is East Baton Rouge. We will not invent a citywide average.",
    permitting:
      "Confirm generator and electrical requirements with the City of Central. Do not assume a City of Baton Rouge packet applies to a Central address. " +
      plannedPermitting,
    nearby: ["baton-rouge-la", "zachary-la", "denham-springs-la", "watson-la"],
    faqs: [
      {
        question: "Is Central permitted through Baton Rouge?",
        answer:
          "Central is its own city. Confirm generator permitting with the City of Central rather than assuming East Baton Rouge city paperwork applies.",
      },
      {
        question: "Can I request a quote for a Central home?",
        answer:
          "Yes. Include that the home is in Central so the follow-up matches the right permitting path.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Central, LA | Capitol Generators",
    metaDescription:
      "Whole-home generator installation in Central, Louisiana. Local notes on treed lots, HVAC sizing, and City of Central permitting.",
  },
  {
    slug: "zachary-la",
    name: "Zachary",
    parish: "East Baton Rouge Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Zachary combines a historic in-town core with fast-growing subdivisions north of Baton Rouge. Whole-home generator installation here has to respect both older panels on established streets and large new houses with dual HVAC.",
    weather:
      "North East Baton Rouge heat is not milder than south Baton Rouge heat. Summers are long, humidity is high, and tropical-season storms still take feeders down. Indoor temperatures climb fast without air conditioning.",
    backupBenefits:
      "Families in Zachary typically want the house habitable through a multi-hour or multi-day outage: cooling, refrigeration, and automatic restore if they are not home. That is a standby system with an automatic transfer switch, not a portable in the carport.",
    sizingNotes:
      "New Zachary subdivisions often look like Prairieville: 200-amp services and substantial compressors. In-town cottages can be a different kilowatt problem. Ask for the HVAC list and the panel rating, not the school-district name.",
    costFactors:
      "Gas availability splits by neighborhood. HOA screening shows up in newer sections. Older panels may need transfer equipment that a brand-new service would not. Those details belong in the quote notes.",
    permitting:
      "Confirm requirements with the City of Zachary for municipal addresses. Parish rules may apply outside city limits. " +
      plannedPermitting,
    nearby: ["baton-rouge-la", "central-la", "denham-springs-la"],
    faqs: [
      {
        question: "Do you have a Zachary shop?",
        answer:
          "Capitol Generators does not currently list a public office in Zachary. This page describes the market, not a storefront.",
      },
      {
        question: "Is Zachary in the primary service area?",
        answer:
          "Yes. Greater Baton Rouge is the primary market. Request a free generator quote and include the Zachary address.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Zachary, LA | Capitol Generators",
    metaDescription:
      "Standby generator installation in Zachary, LA. Local notes on new-subdivision HVAC loads, in-town panels, and City of Zachary permitting.",
  },
  {
    slug: "walker-la",
    name: "Walker",
    parish: "Livingston Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Walker sits on the I-12 corridor in Livingston Parish, east of Denham Springs. Suburban growth, clay soils, and flood memory all show up in a whole-home generator installation conversation.",
    weather:
      "Livingston Parish shares Gulf humidity and hurricane-season power loss with the capital region. The August 2016 flood is part of local memory: water, not just wind, can take a house down. A generator is not a flood-mitigation device.",
    backupBenefits:
      "After a grid outage, families still want cooling, refrigeration, and any sump or drainage pumps that exist. Pad height and electrical-gear elevation matter on lots that have seen water. Automatic standby is for habitability when the house itself is dry.",
    sizingNotes:
      "Many Walker homes are on slabs with substantial HVAC. Some properties also have well or sewage equipment. If the house was rebuilt after flooding, the electrical service may be newer than the neighbors’ — another reason not to copy a size.",
    costFactors:
      "Soil, drainage, and pad elevation can add site work you would not see on a high-and-dry East Baton Rouge lot. Utility territory can vary by exact address. Fuel type still has to be confirmed on site.",
    permitting:
      "Confirm generator and electrical permitting with Livingston Parish and, if the address is inside city limits, with the City of Walker. Floodplain rules, if they apply, are a separate conversation from the electrical permit. " +
      plannedPermitting,
    nearby: ["denham-springs-la", "watson-la", "baton-rouge-la"],
    faqs: [
      {
        question: "Will a generator help if the house floods?",
        answer:
          "No. Keep equipment above water and never start flooded gear. Floods are an elevation and insurance problem.",
      },
      {
        question: "Can I get a quote for Walker?",
        answer:
          "Yes. Request a free generator quote and include that the home is in Walker.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Walker, LA | Capitol Generators",
    metaDescription:
      "Whole-home generator installation in Walker and Livingston Parish, with local notes on flooding, pads, and HVAC-driven sizing.",
  },
  {
    slug: "watson-la",
    name: "Watson",
    parish: "Livingston Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Watson is unincorporated Livingston Parish around LA 16 and LA 1019, between Central and Denham Springs. Growth looks suburban; the soils, drainage, and fuel mix still have to be designed house by house.",
    weather:
      "Watson takes the same heat, humidity, and hurricane-season outages as Denham Springs. Convective storms and tropical remnants both knock out feeders. Indoor cooling is how these houses stay livable in July.",
    backupBenefits:
      "Homeowners usually want automatic whole-home generator installation so the air conditioner, refrigerator, and internet come back without standing outside. Pump loads on lower lots should be named in the quote request if they exist.",
    sizingNotes:
      "Juban-adjacent new construction often has a large primary compressor and a 200-amp panel. Older Watson houses can mix electric ranges, modest HVAC, and well equipment. Those are different machines with the same ZIP prefix.",
    costFactors:
      "Gas versus propane, pad elevation, and access around trees or fences explain most of the spread. We will not guess a Watson price from a square-footage field on a web form.",
    permitting:
      "Watson addresses typically follow Livingston Parish permitting. Confirm current generator and electrical requirements with the parish. " +
      plannedPermitting,
    nearby: ["denham-springs-la", "walker-la", "central-la", "baton-rouge-la"],
    faqs: [
      {
        question: "Is Watson the same as Denham Springs for permitting?",
        answer:
          "Watson is unincorporated Livingston Parish. Confirm parish rules rather than assuming City of Denham Springs paperwork applies.",
      },
      {
        question: "Do you serve Watson?",
        answer:
          "Yes. Greater Baton Rouge is the primary market. Request a free quote and include the Watson address.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Watson, LA | Capitol Generators",
    metaDescription:
      "Standby generator installation in Watson, LA. Livingston Parish notes on suburban growth, fuel mix, and HVAC sizing.",
  },
  {
    slug: "st-gabriel-la",
    name: "St. Gabriel",
    parish: "Iberville Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "St. Gabriel is an Iberville Parish city on the river south of Baton Rouge. Residential streets sit near a different industrial landscape than a Prairieville subdivision, but the generator conversation is still about the house: heat, fuel, and a legal transfer.",
    weather:
      "Iberville Parish summers are long, humid, and air-conditioning dependent. Gulf storms and feeder events still darken houses. Backup power is for habitability after the weather, not for industrial processes next door.",
    backupBenefits:
      "Owner-occupied homes want automatic restore for cooling, refrigeration, and communications. This site is not a pitch for commercial generators along the corridor.",
    sizingNotes:
      "Housing ranges from modest in-town streets to newer residential pockets. Panel vintage and gas availability vary. Size from the actual HVAC and service, not from the city’s industrial reputation.",
    costFactors:
      "Access, fuel piping, and whether the panel can accept transfer equipment dominate a residential bid. Iberville permitting is not Ascension permitting. Name the city in the quote request so the follow-up starts on the right desk.",
    permitting:
      "Confirm generator and electrical requirements with the City of St. Gabriel and Iberville Parish. Do not assume Gonzales or Baton Rouge packets apply. " +
      plannedPermitting,
    nearby: ["gonzales-la", "geismar-la", "plaquemine-la", "baton-rouge-la"],
    faqs: [
      {
        question: "Do you do plant or commercial work in St. Gabriel?",
        answer:
          "No. Capitol Generators consults on residential standby systems for homes.",
      },
      {
        question: "Can homeowners in St. Gabriel request a quote?",
        answer:
          "Yes. Include that the home is in St. Gabriel so permitting notes match Iberville Parish.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation St. Gabriel, LA | Capitol Generators",
    metaDescription:
      "Residential generator installation in St. Gabriel and Iberville Parish. Home standby notes on heat, fuel, and parish permitting — not industrial work.",
  },
  {
    slug: "port-allen-la",
    name: "Port Allen",
    parish: "West Baton Rouge Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Port Allen sits across the Mississippi from Baton Rouge in West Baton Rouge Parish. Whole-home generator installation here is still a capital-region heat-and-storm problem, with its own city permitting path and a mix of older in-town housing and newer west-bank growth.",
    weather:
      "West Baton Rouge summers match East Baton Rouge for humidity and air-conditioning load. Hurricane-season outages and afternoon storms are the usual reasons households look at standby generators.",
    backupBenefits:
      "Automatic standby keeps the house on its own thermostat when the utility drops: refrigeration, communications, and cooling when the design supports it. Crossing the river for work does not make a portable generator easier to manage at home.",
    sizingNotes:
      "Older Port Allen streets can have tighter electrical services than a new west-bank subdivision. HVAC counts differ. Fuel is neighborhood-specific. Size the house, not the parish name.",
    costFactors:
      "Panel vintage, gas-line length, and lot access explain most of the spread. City of Port Allen permitting is its own process. We will not copy an East Baton Rouge quote onto a west-bank address.",
    permitting:
      "Confirm requirements with the City of Port Allen and West Baton Rouge Parish. " +
      plannedPermitting,
    nearby: ["baton-rouge-la", "brusly-la", "addis-la"],
    faqs: [
      {
        question: "Is Port Allen in the primary market?",
        answer:
          "Yes. Greater Baton Rouge includes West Baton Rouge Parish. Request a free generator quote and include the Port Allen address.",
      },
      {
        question: "Do East Baton Rouge permits apply?",
        answer:
          "No. Confirm generator permitting with the City of Port Allen / West Baton Rouge Parish.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Port Allen, LA | Capitol Generators",
    metaDescription:
      "Whole-home generator installation in Port Allen and West Baton Rouge Parish. Local notes on west-bank housing, heat, and city permitting.",
  },
  {
    slug: "brusly-la",
    name: "Brusly",
    parish: "West Baton Rouge Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Brusly is a West Baton Rouge Parish town along LA 1 south of Port Allen. Smaller in-town lots and a mix of established housing make generator placement and clearances as important as kilowatts.",
    weather:
      "West-bank heat and humidity match the rest of Greater Baton Rouge. Tropical-season storms and feeder outages still take air conditioning with them. Backup power is for staying in a habitable house after the weather.",
    backupBenefits:
      "Households want automatic restore for refrigeration, cooling, and communications. Tight lots make a planned pad and exhaust path part of the product, not an afterthought.",
    sizingNotes:
      "Do not assume a Brusly house matches a new Addis subdivision. Panel size, HVAC tonnage, and whether the range is gas or electric have to be listed. Square footage is a weak proxy on older streets.",
    costFactors:
      "Clearances, neighbor proximity, and fuel piping on compact lots can move a bid more than the generator class. City of Brusly permitting is not Port Allen permitting even though they share a parish.",
    permitting:
      "Confirm generator and electrical requirements with the Town of Brusly and West Baton Rouge Parish. " +
      plannedPermitting,
    nearby: ["port-allen-la", "addis-la", "baton-rouge-la"],
    faqs: [
      {
        question: "Can a generator fit a smaller Brusly lot?",
        answer:
          "Sometimes, if manufacturer clearances, exhaust, and service access all work. Placement has to be designed, not squeezed.",
      },
      {
        question: "Do you serve Brusly?",
        answer:
          "Yes. Request a free generator quote and include that the home is in Brusly.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Brusly, LA | Capitol Generators",
    metaDescription:
      "Standby generator installation in Brusly, LA. West Baton Rouge notes on compact lots, heat, and town permitting.",
  },
  {
    slug: "addis-la",
    name: "Addis",
    parish: "West Baton Rouge Parish",
    region: "Greater Baton Rouge",
    published: true,
    indexable: true,
    status: "active",
    summary:
      "Addis is one of the faster-growing west-bank towns in Greater Baton Rouge. Newer subdivisions, HOA rules, and HVAC-heavy houses make whole-home generator installation look more like Prairieville than like a historic river town — with West Baton Rouge permits.",
    weather:
      "Addis takes the same long summers and hurricane-season outages as Baton Rouge. New construction still sits on the same Gulf grid. A new house is not a new power supply.",
    backupBenefits:
      "Families in new Addis neighborhoods typically want the thermostat, refrigerator, and internet to return automatically. Whole-home standby is the product that matches that, when the load and fuel support it.",
    sizingNotes:
      "Many Addis homes have open plans and a substantial primary air conditioner. Pool equipment and a second HVAC zone should be called out. Do not size from the floor plan alone.",
    costFactors:
      "HOA screening, underground utilities, and how far the pad sits from the gas meter show up here the way they do in Ascension growth areas. Town of Addis permitting is still the west-bank path.",
    permitting:
      "Confirm generator, electrical, and gas-piping requirements with the Town of Addis and West Baton Rouge Parish. " +
      plannedPermitting,
    nearby: ["brusly-la", "port-allen-la", "plaquemine-la", "baton-rouge-la"],
    faqs: [
      {
        question: "Are Addis HOAs involved?",
        answer:
          "Covenants can affect screening and placement. They do not replace electrical code. Check both the town and the association.",
      },
      {
        question: "Is Addis in the Capitol Generators service area?",
        answer:
          "Yes. Greater Baton Rouge is the primary market. Request a free quote and include the Addis address.",
      },
    ],
    metaTitle: "Whole-Home Generator Installation Addis, LA | Capitol Generators",
    metaDescription:
      "Whole-home generator installation in Addis, LA. Local notes on new-subdivision HVAC loads, HOAs, and West Baton Rouge permitting.",
  },
];
