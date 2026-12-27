import { CITIES, TRADES, getCity, getTrade, type CitySlug, type TradeSlug } from "@/lib/catalog";

type Faq = { question: string; answer: string };

const CITY_COPY: Record<
  CitySlug,
  {
    housing: string;
    climate: string;
    landmarks: string;
    permits: string;
  }
> = {
  shreveport: {
    housing:
      "Shreveport housing ranges from 1920s pier-and-beam cottages in Highland and South Highlands to mid-century ranches in Broadmoor and slab homes in southern ZIP codes such as 71115 and 71118. Older blocks still hide original panels, galvanized supply lines, and low-slope porch roofs that fail differently than newer suburban builds.",
    climate:
      "West-bank heat holds overnight humidity along the Red River and Cross Lake. Summer attic temperatures punish undersized returns, while brief winter freezes split hose bibs and condensate lines that were never insulated for a hard freeze.",
    landmarks:
      "Crews commonly work Highland, South Highlands, Broadmoor, Queensborough, Cedar Grove, Allendale, and the southern corridors toward 71106 and 71129.",
    permits:
      "City of Shreveport permits and Caddo Parish rules both matter depending on whether the address sits inside city limits or in unincorporated Caddo.",
  },
  "bossier-city": {
    housing:
      "Bossier City grew quickly from the 1970s through the 2010s, so many homes are slab-on-grade with original builder HVAC and 100-to-150-amp panels. East-bank subdivisions along Airline Drive and south Bossier often need replacement equipment of the same age, not just a repair.",
    climate:
      "Open lots and wide streets on the east bank take storm wind more directly than shaded Shreveport streets. Hail and straight-line wind claims are common after spring cells crossing Barksdale-area neighborhoods.",
    landmarks:
      "Service calls cluster around 71111 and 71112, including neighborhoods near the Red River, Airline Drive, and south Bossier growth areas.",
    permits:
      "Bossier City and Bossier Parish inspections apply depending on the municipal boundary; contractors should confirm which office issues the permit before opening walls or roofs.",
  },
  benton: {
    housing:
      "Benton mixes older parish-seat houses with newer homes on larger lots toward Cypress-Black Bayou. Crawlspaces, long driveways, and outbuildings are more common than in the urban core, which changes how HVAC, plumbing, and electrical runs are planned.",
    climate:
      "Lake moisture and pine cover keep crawlspaces damp. Summer humidity plus shaded lots can hide roof algae and soft decking until a storm opens the covering.",
    landmarks:
      "Most Benton requests use ZIP 71006 and include both in-town streets and rural Bossier Parish roads north of the metro.",
    permits:
      "Bossier Parish permitting is the usual path for Benton-area work outside any small municipal overlay; confirm setbacks on larger lots before an addition.",
  },
  haughton: {
    housing:
      "Haughton homes are often ranch plans and later brick houses on the east side of Bossier Parish. Many 1990s-2000s systems are at replacement age, and rural-edge properties may combine city-style interiors with longer electrical and water runs.",
    climate:
      "I-20 corridor storms can drop hail on Haughton roofs with little tree cover. Summer humidity still loads AC equipment even when lots feel more open than Shreveport streets.",
    landmarks:
      "ZIP 71037 covers Haughton and nearby east Bossier addresses that still identify with the town for service.",
    permits:
      "Bossier Parish handles most Haughton-area permits; ask whether the job needs a parish inspection before a panel swap or reroof.",
  },
  greenwood: {
    housing:
      "Greenwood has older town homes plus houses on the rural west Caddo edge. Some properties still use private wells or longer service laterals, and roof pitches vary from older cottages to later ranch houses.",
    climate:
      "West Caddo storms often arrive from the Texas side with strong wind. Clay soil around Greenwood moves seasonally, which shows up as sticking doors after plumbing leaks and as hairline slab cracks.",
    landmarks:
      "ZIP 71033 is the Greenwood postal area, including I-20 west addresses that sit outside Shreveport city services.",
    permits:
      "Caddo Parish rules generally apply in Greenwood; city of Shreveport permits do not automatically cover these addresses.",
  },
  keithville: {
    housing:
      "Keithville is largely acreage and rural-residential. Septic systems, well houses, detached shops, and long electrical feeds are routine. Remodels often have to account for outbuildings that share a panel or a water line with the main house.",
    climate:
      "Exposed rural lines freeze faster than urban runs during a north wind. Clay soil and drainage ditches also keep crawlspaces wet after heavy rain, which affects both HVAC ducts and pier foundations.",
    landmarks:
      "ZIP 71047 covers Keithville and surrounding southwest Caddo roads south of Shreveport.",
    permits:
      "Unincorporated Caddo Parish permitting is typical; septic and well work may need extra parish or state checks beyond a standard city plumbing permit.",
  },
  stonewall: {
    housing:
      "Stonewall housing is mostly rural DeSoto Parish: brick ranches, manufactured homes on permanent foundations, and houses on pasture or timber lots. Utility runs are longer, and many properties still have older panels sized for a smaller load.",
    climate:
      "South of the metro, freeze nights can be a degree or two colder, so exposed well-house piping and heat pumps need more winter prep. Summer humidity is the same Red River valley pattern, with less shade on open lots.",
    landmarks:
      "ZIP 71078 is the Stonewall postal area in DeSoto Parish, distinct from Caddo and Bossier service territories.",
    permits:
      "DeSoto Parish permitting applies; do not assume Shreveport or Caddo inspection rules cover a Stonewall address.",
  },
};

const TRADE_COPY: Record<
  TradeSlug,
  {
    work: string;
    warning: string;
    season: string;
  }
> = {
  "construction-remodeling": {
    work: "remodeling, additions, storm rebuilds, kitchens, baths, and structural repairs",
    warning:
      "Humidity can stall drywall mud and flooring acclimation, and clay-soil movement should be checked before new tile or cabinets go in.",
    season:
      "Spring storm repairs and summer interior remodels both spike; plan moisture control before closing walls.",
  },
  hvac: {
    work: "AC repair, heat pump service, humidity control, duct fixes, and system replacement",
    warning:
      "A system that only cools the hallway while bedrooms stay sticky is often a humidity and airflow problem, not just a refrigerant problem.",
    season:
      "No-cool calls peak from June through September; heating and freeze-prep checks matter in January cold snaps.",
  },
  electrical: {
    work: "panel upgrades, troubleshooting, storm damage, lighting, and dedicated circuits",
    warning:
      "Warm breakers, two-prong outlets, or a panel that is warm to the touch should be treated as a safety issue, especially in older housing stock.",
    season:
      "Storm outages and summer AC loads expose weak panels; holiday lighting and freeze events add winter calls.",
  },
  plumbing: {
    work: "leak detection, water heaters, drain clearing, slab leaks, and freeze repairs",
    warning:
      "Clay soil and slab foundations can hide a leak until flooring cups or a water bill jumps; waiting usually raises the repair cost.",
    season:
      "Summer irrigation and winter freeze bursts bookend the year; spring storms can also shift lines under older slabs.",
  },
  roofing: {
    work: "leak repair, storm tarping, hail assessment, ventilation, and full replacement",
    warning:
      "A roof can look intact from the yard and still have lifted tabs, bruised shingles, or wet decking after a Red River valley storm.",
    season:
      "Spring hail and summer heat aging drive most replacements; algae streaks are cosmetic until they hold moisture.",
  },
  "water-damage-restoration": {
    work: "emergency water extraction, flood and storm cleanup, mold remediation, and burst-pipe drying",
    warning:
      "Humidity can keep wet drywall and flooring from drying on their own; waiting after a leak or storm usually spreads mold and raises the rebuild cost.",
    season:
      "Spring storms and summer humidity drive most water calls; winter freeze bursts add indoor flooding when pipes thaw.",
  },
  "tree-removal": {
    work: "hazardous tree removal, storm debris cleanup, stump grinding, and trimming",
    warning:
      "A leaning pine or oak over a roof, driveway, or power drop should be treated as urgent after wind, even if the trunk still looks upright from the street.",
    season:
      "Spring and summer storms drop limbs across the valley; winter ice is rarer but can split weaker hardwoods.",
  },
  "pest-control": {
    work: "termite treatment and WDI certificates, mosquito, ant, and roach control, and year-round barrier plans",
    warning:
      "Warm, humid months keep subterranean termites and mosquitoes active longer here than in drier climates, so a one-time spray rarely holds.",
    season:
      "Swarm season and summer mosquito pressure peak from spring through early fall; WDI inspections also cluster around home sales year-round.",
  },
  "fencing-concrete": {
    work: "wood, vinyl, and chain-link privacy fences, driveways, patios, slabs, and drainage grading",
    warning:
      "Expansive clay can heave posts, crack slabs, and pond water against a fence line if drainage and base prep are skipped.",
    season:
      "Dry late-summer windows help concrete cure; spring rain and clay movement show which older slabs and posts have already shifted.",
  },
};

const TRADE_CITY_NOTES: Partial<Record<TradeSlug, Record<CitySlug, { site: string; conditions: string }>>> = {
  "water-damage-restoration": {
    shreveport: {
      site: "Shreveport water losses often start in older Highland and South Highlands houses with hidden floor cavities, or in slab homes toward 71115 and 71118 where a supply-line leak soaks carpet before anyone sees a stain.",
      conditions:
        "West-bank humidity keeps wet pad and drywall from drying on their own. After a storm or burst pipe, extraction and dehumidification matter more than opening windows.",
    },
    "bossier-city": {
      site: "Bossier City restoration calls often come from slab homes in 71111 and 71112, where a roof leak or appliance failure can spread under baseboards across an entire wing.",
      conditions:
        "East-bank storms can drive rain indoors even when the roof is only partly opened. Indoor humidity still slows drying after the rain stops.",
    },
    benton: {
      site: "Benton homes on 71006 lots frequently have crawlspaces, long drives, and lake-adjacent moisture. A leak can wet floor insulation from below before the living space looks flooded.",
      conditions:
        "Pine shade and lake air keep crawlspaces damp. Restoration here often includes crawlspace drying, not only the rooms upstairs.",
    },
    haughton: {
      site: "Haughton ranch homes in 71037 usually sit on slabs. A burst pipe or storm leak can wet pad across connected rooms that share one return-air path.",
      conditions:
        "Open lots do not reduce indoor humidity. Moisture readings after extraction are the reliable way to know the house is dry.",
    },
    greenwood: {
      site: "Greenwood water jobs in 71033 may sit outside Shreveport city services. Some houses have wells, longer drain runs, or outbuildings that also took storm water.",
      conditions:
        "West Caddo storms can drive rain through roofs and windows. Say if the water started during wind-driven rain rather than a plumbing leak.",
    },
    keithville: {
      site: "Keithville restoration in 71047 often involves acreage homes, well houses, and crawlspaces. A well-line break or septic backup is a different cleanup from a city-water slab leak.",
      conditions:
        "Rural humidity and drainage ditches can keep crawlspaces wet for days after heavy rain. Include odor or standing water under the house.",
    },
    stonewall: {
      site: "Stonewall restoration covers 71078 houses, manufactured homes, and rural DeSoto lots. Freeze-thaw bursts in well houses and utility rooms are a recurring winter source of indoor water.",
      conditions:
        "Nights south of Shreveport can run colder, then humid again by afternoon. Drying equipment has to handle both the freeze event and the moisture that follows.",
    },
  },
  "tree-removal": {
    shreveport: {
      site: "Shreveport tree work often happens on tighter city lots in Highland, Broadmoor, and midtown, where mature oaks sit close to roofs, fences, and service drops.",
      conditions:
        "Storm wind can hang limbs over streets and porches. Access is usually the constraint, not the size of the yard.",
    },
    "bossier-city": {
      site: "Bossier City removals in 71111 and 71112 often involve younger pines and ornamental trees on subdivision lots, plus storm debris along fences and driveways.",
      conditions:
        "Straight-line wind on more open east-bank streets can drop a whole tree even when the canopy is not old-growth.",
    },
    benton: {
      site: "Benton lots around 71006 commonly have larger pines and hardwoods near houses, shops, and lake-side yards. Hazardous leaners are a frequent request.",
      conditions:
        "Soft ground after rain can limit equipment access on larger parish lots. Mention gates and drive width.",
    },
    haughton: {
      site: "Haughton tree calls in 71037 often involve fence-line pines and open yards where a fallen tree can block the only driveway or land on a ranch roof.",
      conditions:
        "I-20 corridor storms can drop limbs with little warning. Hung wood over a roof should be treated as urgent.",
    },
    greenwood: {
      site: "Greenwood tree work in 71033 mixes town lots with rural edges. West-side storms can uproot trees that then rest on houses or outbuildings.",
      conditions:
        "Check the windward side of the property after a front. Stumps near septic fields or wells need extra care.",
    },
    keithville: {
      site: "Keithville removals in 71047 often happen on acreage with timber edges, shops, and long drives. Equipment access and gate width change the job.",
      conditions:
        "Storm debris can come from a single yard tree or from a woods edge. Say which, and whether livestock or outbuildings are nearby.",
    },
    stonewall: {
      site: "Stonewall tree work in 71078 covers pasture and timber lots in DeSoto Parish, including trees over manufactured homes, fences, and rural drives.",
      conditions:
        "Open lots can take stronger gusts than sheltered city streets. After wind, look for hung limbs before walking the yard.",
    },
  },
  "pest-control": {
    shreveport: {
      site: "Shreveport pest and termite work covers older wood-framed houses and later slab homes. Mud tubes, swarmers, and moisture at bath traps are common inspection findings.",
      conditions:
        "Long humid seasons keep subterranean termites and mosquitoes active. A WDI certificate and a treatment plan are related but not the same visit.",
    },
    "bossier-city": {
      site: "Bossier City slab homes in 71111 and 71112 can hide termite entry at expansion joints, patios, and wood that touches soil. Ants and roaches often follow the same moisture paths.",
      conditions:
        "Summer mosquito pressure rises around drainage and shaded yards. Many households want a year-round barrier rather than a single spray.",
    },
    benton: {
      site: "Benton inspections in 71006 often include crawlspaces, piers, and sills. Raised homes need a different termite look than slab houses.",
      conditions:
        "Lake moisture and damp crawlspaces favor termites, mosquitoes, and roaches. Mention crawlspace humidity on the request.",
    },
    haughton: {
      site: "Haughton pest calls in 71037 often start with ants, mosquitoes, or a termite inspection before a sale. Wood fences and sheds that touch soil are common entry points.",
      conditions:
        "Warm months keep pressure high. Say whether you need treatment, a WDI certificate, or a recurring barrier plan.",
    },
    greenwood: {
      site: "Greenwood pest work in 71033 may include the main house plus shops or sheds. Crawlspaces and wood piles change the inspection.",
      conditions:
        "West Caddo humidity and rural edges can increase mosquito and termite pressure compared with a compact city lot.",
    },
    keithville: {
      site: "Keithville properties in 71047 often have barns, wood piles, and ditch moisture. Termites, mosquitoes, and rodents can show up in outbuildings first.",
      conditions:
        "Acreage changes baiting and barrier plans. Include outbuildings and whether the house is on a slab or piers.",
    },
    stonewall: {
      site: "Stonewall pest and termite work in 71078 covers DeSoto Parish houses, manufactured homes, and outbuildings on pasture lots.",
      conditions:
        "Wood-to-soil contact and skirting around manufactured homes are common inspection points. Say if a WDI certificate is needed for a sale.",
    },
  },
  "fencing-concrete": {
    shreveport: {
      site: "Shreveport fence and concrete jobs range from privacy fences on older city lots to driveway and patio replacements in southern ZIPs. Clay movement and drainage show up as cracked slabs and leaning posts.",
      conditions:
        "Confirm whether the address is inside Shreveport city limits or unincorporated Caddo before posts or forms go in.",
    },
    "bossier-city": {
      site: "Bossier City yards in 71111 and 71112 commonly use wood or vinyl privacy fences. Driveways and patios on flat east-bank lots can pond water after heavy rain.",
      conditions:
        "Storm wind can rack older wood fences. Say if the job is a repair, a replacement, or new concrete.",
    },
    benton: {
      site: "Benton fence runs on 71006 lots are often longer, with extra gates and posts set in clay that stays wet near drainage swales.",
      conditions:
        "Bossier Parish rules generally apply. Mention drainage, setbacks, and whether equipment can reach the back of the lot.",
    },
    haughton: {
      site: "Haughton requests in 71037 often combine privacy fencing with driveway or patio concrete. Open lots need grading so water does not sit along the fence line.",
      conditions:
        "Clay heave and poor drainage crack older drives. Note settlement and ponding on the form.",
    },
    greenwood: {
      site: "Greenwood fencing and concrete in 71033 generally follows Caddo Parish rules. Driveways and patios on clay soil need base prep and a drainage plan.",
      conditions:
        "West Caddo rain can expose low spots quickly. Include whether the pour is a driveway, patio, or building slab.",
    },
    keithville: {
      site: "Keithville lots in 71047 may need a privacy fence near the house and a longer rural fence or gate farther out. Shop slabs and drives see truck and equipment traffic.",
      conditions:
        "Ditches and clay soil can send water toward a slab. Grading belongs in the same request as the pour or fence.",
    },
    stonewall: {
      site: "Stonewall fencing and concrete in 71078 is DeSoto Parish work, often on rural lots with longer drives, gates, and pasture edges.",
      conditions:
        "Say how a driveway or slab will be used. Truck traffic and drainage change the base and thickness.",
    },
  },
};

function uniqueFaqs(trade: TradeSlug, city: CitySlug): Faq[] {
  const cityName = getCity(city)!.name;
  const parish = getCity(city)!.parish;
  const zips = getCity(city)!.zips.join(", ");
  const tradeName = getTrade(trade)!.name;

  const byKey: Record<string, Faq[]> = {
    "construction-remodeling:shreveport": [
      {
        question: "Do older Shreveport homes need extra remodel planning?",
        answer:
          "Yes. Highland and South Highlands houses often have plaster, pier-and-beam floors, and undersized kitchens. A remodel quote should include moisture checks and a look at the foundation before cabinets are ordered.",
      },
      {
        question: "Which Shreveport ZIPs does this page cover?",
        answer: `This page covers Shreveport ZIPs ${zips} in Caddo Parish.`,
      },
      {
        question: "When is the best time to remodel in Shreveport?",
        answer:
          "Interior work can run year-round, but summer humidity means longer dry times. Many homeowners schedule dusty demolition outside peak cooling months when windows stay closed.",
      },
    ],
    "construction-remodeling:bossier-city": [
      {
        question: "Are Bossier City builder-grade finishes worth updating?",
        answer:
          "Many 1990s-2010s homes have original cabinets, hollow-core doors, and builder lighting. A scoped remodel can update kitchens and baths without treating the house like a historic restoration.",
      },
      {
        question: "Does storm damage count as remodeling work?",
        answer:
          "Yes. After wind or hail, Bossier City homeowners often combine roof-adjacent interior repairs with a planned remodel so drywall, insulation, and finishes are handled once.",
      },
      {
        question: "What ZIPs are included for Bossier City remodeling?",
        answer: `Bossier City remodeling requests on this page use ZIPs ${zips}.`,
      },
    ],
    "construction-remodeling:benton": [
      {
        question: "Can a Benton addition be built on a larger lot?",
        answer:
          "Often yes, but Bossier Parish setbacks, septic fields, and drainage on 71006 lots need to be confirmed before footings are poured.",
      },
      {
        question: "Do Benton crawlspaces change remodel costs?",
        answer:
          "They can. Soft floors or damp crawlspaces should be corrected before new flooring or a bath addition, or the new work will move with the old structure.",
      },
      {
        question: "Is Benton remodeling handled as Bossier Parish work?",
        answer:
          "Yes. Benton is the Bossier Parish seat, and quotes should name Benton and ZIP 71006 rather than a generic Shreveport remodel.",
      },
    ],
    "construction-remodeling:haughton": [
      {
        question: "What remodeling projects are common in Haughton?",
        answer:
          "Kitchen refreshes, primary-bath updates, and converting unused rooms are common in 71037 ranch homes. Some owners also add covered outdoor space that has to shed summer rain.",
      },
      {
        question: "Does Haughton clay soil affect tile and flooring?",
        answer:
          "Seasonal soil movement can telegraph through a slab. A remodeler should check for cracks and moisture before installing large-format tile.",
      },
      {
        question: "How should I describe a Haughton project?",
        answer:
          "Include the Haughton address or ZIP 71037, the rooms involved, and whether the work is storm-related or a planned update.",
      },
    ],
    "construction-remodeling:greenwood": [
      {
        question: "Are Greenwood remodels different from Shreveport city jobs?",
        answer:
          "Yes. Greenwood addresses in 71033 often follow Caddo Parish rules, and some homes have wells, outbuildings, or older framing that a city-lot remodel would not encounter.",
      },
      {
        question: "Should storm repairs wait for a full remodel?",
        answer:
          "No. If wind opened the envelope, dry-in comes first. Finish remodeling can follow once the structure is dry.",
      },
      {
        question: "What should a Greenwood quote include?",
        answer:
          "Ask for moisture findings, permit responsibility, and whether the price assumes city utilities or rural Caddo conditions.",
      },
    ],
    "construction-remodeling:keithville": [
      {
        question: "Can Keithville acreage homes be remodeled like suburban houses?",
        answer:
          "The interior trades are similar, but septic capacity, well pressure, and shop buildings in 71047 often change the scope of a kitchen or bath project.",
      },
      {
        question: "Do I need to mention outbuildings?",
        answer:
          "Yes. If a shop or barn shares power or water with the house, say so in the project details so the quote is complete.",
      },
      {
        question: "Is Keithville in Caddo Parish?",
        answer:
          "Yes. Keithville remodeling on this site is Caddo Parish work, not a Shreveport city permit by default.",
      },
    ],
    "construction-remodeling:stonewall": [
      {
        question: "Who permits remodeling in Stonewall?",
        answer:
          "DeSoto Parish is the usual authority for 71078 addresses. A contractor used to Caddo or Bossier paperwork should still confirm DeSoto requirements.",
      },
      {
        question: "Are manufactured homes included?",
        answer:
          "Some Stonewall properties are manufactured homes on permanent foundations. Say that in the request so the matched pro understands the structure.",
      },
      {
        question: "What local conditions affect Stonewall remodels?",
        answer:
          "Longer material hauls, rural access, clay soil, and freeze-prone utility rooms all belong in the planning notes.",
      },
    ],
    "hvac:shreveport": [
      {
        question: "Why does my Shreveport house feel sticky even when the AC runs?",
        answer:
          "Long cooling seasons and river humidity overload systems that are oversized or have weak returns. A proper visit checks airflow, drain lines, and runtime, not only refrigerant.",
      },
      {
        question: "Do Shreveport attics need extra HVAC attention?",
        answer:
          "Yes. Unconditioned attics in 71104, 71105, and similar neighborhoods can cook ducts and shorten equipment life. Insulation and duct leaks belong in the diagnosis.",
      },
      {
        question: "Which ZIPs are covered for Shreveport HVAC?",
        answer: `Shreveport HVAC requests cover ${zips}.`,
      },
    ],
    "hvac:bossier-city": [
      {
        question: "When should a Bossier City builder HVAC system be replaced?",
        answer:
          "Many east-bank systems installed in the 2000s are past a reliable repair window. Repeated capacitor or coil failures in 71111 and 71112 usually mean replacement is the cheaper path.",
      },
      {
        question: "Do Bossier City storms affect outdoor units?",
        answer:
          "Wind-blown debris and hail can damage condenser fins. After a severe cell, look for bent fins, a leaning pad, or a unit that will not start.",
      },
      {
        question: "Is humidity control different on the east bank?",
        answer:
          "The climate is the same valley humidity, but newer tighter houses can trap moisture if the system short-cycles. Ask for a humidity reading, not just a thermostat check.",
      },
    ],
    "hvac:benton": [
      {
        question: "Do Benton crawlspaces affect HVAC?",
        answer:
          "Yes. Damp 71006 crawlspaces can wet floor insulation and ducts. Cooling complaints in Benton sometimes start under the house, not at the outdoor unit.",
      },
      {
        question: "Are heat pumps common around Benton?",
        answer:
          "Many parish homes use heat pumps. A winter check should confirm defrost, auxiliary heat, and that the outdoor unit is clear of leaves and pine straw.",
      },
      {
        question: "How fast can emergency HVAC be requested in Benton?",
        answer:
          "Use the quote form, choose Emergency, and name Benton plus ZIP 71006 so the request can route to the Benton or Bossier Parish HVAC slot.",
      },
    ],
    "hvac:haughton": [
      {
        question: "Why do Haughton systems struggle in late summer?",
        answer:
          "Open lots and hot attics in 71037 raise the load. Dirty outdoor coils and clogged condensate drains are frequent late-summer findings.",
      },
      {
        question: "Should I service AC before a Haughton summer?",
        answer:
          "Yes. A spring check of refrigerant, drain, and capacitor is cheaper than a July no-cool call when every crew is booked.",
      },
      {
        question: "Does this page cover only the town of Haughton?",
        answer:
          "It covers Haughton and nearby 71037 addresses that use Haughton as the service city.",
      },
    ],
    "hvac:greenwood": [
      {
        question: "Do Greenwood homes need different HVAC service?",
        answer:
          "West Caddo houses in 71033 may have longer duct runs or package units. Tell the form whether the home is in town or on acreage.",
      },
      {
        question: "Can west-side storms knock out AC?",
        answer:
          "Yes. Power flickers and debris can trip equipment. After a storm, check the disconnect and breaker before assuming the compressor failed.",
      },
      {
        question: "Is Greenwood HVAC a Caddo Parish request?",
        answer:
          "Yes. Greenwood is Caddo Parish, separate from Shreveport city routing when a city-only slot is occupied.",
      },
    ],
    "hvac:keithville": [
      {
        question: "What HVAC issues show up on Keithville acreage?",
        answer:
          "Long line sets, shops with separate units, and dusty rural filters are common in 71047. Mention outbuildings if they need cooling too.",
      },
      {
        question: "How should Keithville homes prepare for a freeze?",
        answer:
          "Protect exposed condensate and water lines, and confirm heat strips work before a north wind. Rural nights can run colder than central Shreveport.",
      },
      {
        question: "Can I request HVAC help for a Keithville shop?",
        answer:
          "Yes. Put the shop or well-house equipment in the project details so the request is not treated as a house-only call.",
      },
    ],
    "hvac:stonewall": [
      {
        question: "Is Stonewall HVAC served as DeSoto Parish?",
        answer:
          "Yes. Stonewall is DeSoto Parish, ZIP 71078. Routing looks for a Stonewall, DeSoto, or all-NWLA HVAC slot.",
      },
      {
        question: "Do heat pumps work through DeSoto Parish winters?",
        answer:
          "They do, but auxiliary heat and defrost need to work on the colder nights south of Shreveport. A no-heat call in January is often a control or strip issue.",
      },
      {
        question: "What should a Stonewall no-cool request include?",
        answer:
          "Name Stonewall, ZIP 71078, the system type if known, and whether the house is losing cooling in every room or only one wing.",
      },
    ],
    "electrical:shreveport": [
      {
        question: "Are older Shreveport electrical panels a concern?",
        answer:
          "Yes. Mid-century homes in Highland, Broadmoor, and similar areas may still have aging panels, cloth wiring, or too few circuits for modern AC and kitchen loads.",
      },
      {
        question: "What should I do after a Shreveport storm outage?",
        answer:
          "If breakers will not reset, outlets are dead in only part of the house, or you smell heat at the panel, request Emergency electrical service and stay clear of damaged equipment.",
      },
      {
        question: "Which Shreveport ZIPs are listed for electrical work?",
        answer: `Electrical requests for Shreveport cover ${zips}.`,
      },
    ],
    "electrical:bossier-city": [
      {
        question: "Do Bossier City homes outgrow original panels?",
        answer:
          "Often. Added rooms, EV charging, and larger AC equipment can push 100-amp or early 150-amp panels in 71111 and 71112 past a comfortable load.",
      },
      {
        question: "Can hail or wind damage a service mast?",
        answer:
          "Yes. After a storm, look for a pulled weatherhead or damaged mast. That is utility-adjacent work and should be treated as urgent.",
      },
      {
        question: "Should I mention a generator or transfer switch?",
        answer:
          "Yes. If you want backup power, include it in the details so the electrical quote covers the right equipment.",
      },
    ],
    "electrical:benton": [
      {
        question: "Do Benton lots need longer electrical runs?",
        answer:
          "Larger 71006 lots often feed shops, wells, or docks. Those circuits should be listed separately from the house panel.",
      },
      {
        question: "Is a warm panel in Benton an emergency?",
        answer:
          "A hot panel, buzzing breaker, or burning smell is an emergency anywhere in Bossier Parish. Submit the form as Emergency.",
      },
      {
        question: "Are Benton electrical permits through Bossier Parish?",
        answer:
          "Most Benton-area electrical permits go through Bossier Parish. Confirm before a panel change.",
      },
    ],
    "electrical:haughton": [
      {
        question: "What electrical upgrades are common in Haughton?",
        answer:
          "Panel replacements, dedicated AC circuits, and shop feeds are common in 71037. Older ranch homes may still have too few kitchen circuits.",
      },
      {
        question: "Can summer AC load trip Haughton breakers?",
        answer:
          "Yes. A breaker that trips only on the hottest afternoons often points to a weak circuit or a failing breaker, not just a dirty filter.",
      },
      {
        question: "How do I request Haughton electrical service?",
        answer:
          "Choose Electrical, Haughton, ZIP 71037, and describe the symptom: dead rooms, tripping, storm damage, or a planned upgrade.",
      },
    ],
    "electrical:greenwood": [
      {
        question: "Do Greenwood well pumps need electrical attention?",
        answer:
          "If the property uses a well, a failed pump circuit can look like a plumbing problem. Mention the well in the request.",
      },
      {
        question: "Are west Caddo storm repairs electrical emergencies?",
        answer:
          "Downed lines belong to the utility. Damaged weatherheads, flooded equipment, or a panel that took water are electrician calls.",
      },
      {
        question: "Is Greenwood electrical work in Caddo Parish?",
        answer:
          "Yes. Greenwood is Caddo Parish, ZIP 71033, and is routed separately from a Shreveport-only slot.",
      },
    ],
    "electrical:keithville": [
      {
        question: "Why mention acreage on a Keithville electrical form?",
        answer:
          "71047 properties often have long feeds to shops and barns. Voltage drop and undersized wire show up more than in a compact city lot.",
      },
      {
        question: "Can a freeze affect electrical equipment?",
        answer:
          "Heat strips, well-house heaters, and outdoor disconnects can fail after a cold snap. Include any winter equipment that stopped working.",
      },
      {
        question: "Is Keithville electrical service Caddo Parish?",
        answer:
          "Yes. Keithville is Caddo Parish. A parish-wide Caddo electrical slot can cover it when no city-only slot is filled.",
      },
    ],
    "electrical:stonewall": [
      {
        question: "Are Stonewall panels often undersized?",
        answer:
          "Rural 71078 homes that added shops, welders, or larger HVAC may still run an older panel. A load review is a common first step.",
      },
      {
        question: "Does DeSoto Parish handle Stonewall electrical permits?",
        answer:
          "Yes. Stonewall electrical work follows DeSoto Parish rules, not Caddo or Bossier.",
      },
      {
        question: "What is an electrical emergency in Stonewall?",
        answer:
          "Sparking, a hot panel, storm-damaged service equipment, or a well pump that failed with no water are all Emergency requests.",
      },
    ],
    "plumbing:shreveport": [
      {
        question: "Why are slab leaks common in Shreveport?",
        answer:
          "Clay soil expands and shrinks under slabs in neighborhoods across 71105, 71106, and 71118. A leak can run for weeks before flooring stains.",
      },
      {
        question: "Do Shreveport freezes burst pipes often?",
        answer:
          "Hard freezes are occasional, which is why hose bibs, irrigation, and attic lines are often unprotected. A single cold night can split fittings.",
      },
      {
        question: "Which ZIPs does Shreveport plumbing cover?",
        answer: `Shreveport plumbing covers ${zips}.`,
      },
    ],
    "plumbing:bossier-city": [
      {
        question: "Are Bossier City water heaters aging out together?",
        answer:
          "Many east-bank homes installed tanks in the same building wave. Rumbling, rusty water, or a tank past 10-12 years is a common 71111 and 71112 request.",
      },
      {
        question: "Can storm flooding affect plumbing?",
        answer:
          "Yes. Sewer backups and water-heater damage show up after heavy rain. Say if the problem started with a storm.",
      },
      {
        question: "Is a Bossier City leak an emergency?",
        answer:
          "An active leak, sewage backup, or no water is Emergency. A slow drip can be Within 1 Week.",
      },
    ],
    "plumbing:benton": [
      {
        question: "Do Benton homes use wells or city water?",
        answer:
          "Both appear around 71006. Tell the form which you have, because pressure tanks and city meters fail differently.",
      },
      {
        question: "Can crawlspace plumbing freeze in Benton?",
        answer:
          "Yes. Uninsulated crawlspace lines are exposed on cold nights. After a freeze, check for drips as the house thaws.",
      },
      {
        question: "Is Benton plumbing a Bossier Parish request?",
        answer:
          "Yes. Benton plumbing routes as Benton or Bossier Parish, not as Shreveport.",
      },
    ],
    "plumbing:haughton": [
      {
        question: "What plumbing calls are common in Haughton?",
        answer:
          "Water heaters, slab leaks, and irrigation backflow issues show up in 71037. Clay soil movement can also stress fittings at the slab edge.",
      },
      {
        question: "Should I shut off water for a Haughton leak?",
        answer:
          "If water is spreading, shut the main if you can do so safely, then submit an Emergency request.",
      },
      {
        question: "Does Haughton plumbing include nearby 71037 addresses?",
        answer:
          "Yes. Use Haughton and ZIP 71037 even if the mailbox name is a nearby road.",
      },
    ],
    "plumbing:greenwood": [
      {
        question: "How do wells change Greenwood plumbing?",
        answer:
          "A 71033 well can lose pressure from a pump, pressure switch, or leak. Describe whether the whole house lost water or only one fixture.",
      },
      {
        question: "Does clay soil affect Greenwood drains?",
        answer:
          "Yes. Soil movement and roots can shift drain lines. Recurring clogs after rain deserve a camera inspection, not only another cable.",
      },
      {
        question: "Is Greenwood plumbing in Caddo Parish?",
        answer:
          "Yes. Greenwood is Caddo Parish and is not automatically covered by a Shreveport-only plumbing slot.",
      },
    ],
    "plumbing:keithville": [
      {
        question: "Are septic systems part of Keithville plumbing?",
        answer:
          "Many 71047 homes use septic. Backups, soggy drain fields, and well-water issues should be named in the details.",
      },
      {
        question: "Why do rural Keithville lines freeze?",
        answer:
          "Exposed well-house piping and long runs to the house freeze faster than buried urban lines. After a freeze, check the well house first.",
      },
      {
        question: "Can I request plumbing for a Keithville shop?",
        answer:
          "Yes. Include the shop sink, hose bib, or well equipment in the project notes.",
      },
    ],
    "plumbing:stonewall": [
      {
        question: "Is Stonewall plumbing DeSoto Parish work?",
        answer:
          "Yes. Stonewall, ZIP 71078, is DeSoto Parish. Routing looks for a Stonewall, DeSoto, or all-NWLA plumbing slot.",
      },
      {
        question: "Do Stonewall homes need extra freeze prep?",
        answer:
          "Open lots and well houses south of Shreveport can see colder nights. Insulate exposed piping before a forecast freeze.",
      },
      {
        question: "What details help a Stonewall plumbing quote?",
        answer:
          "Say whether you have a well or public water, septic or sewer, and whether the problem is a leak, clog, heater, or freeze break.",
      },
    ],
    "roofing:shreveport": [
      {
        question: "How do I know if a Shreveport roof needs more than a patch?",
        answer:
          "Widespread granule loss, lifted tabs, or interior stains in more than one room usually mean a broader repair or replacement, especially on older Highland and Broadmoor roofs.",
      },
      {
        question: "Does summer heat age Shreveport roofs faster?",
        answer:
          "Yes. Long UV exposure and attic heat dry out shingles. Combined with spring hail, many roofs fail before the calendar age suggests.",
      },
      {
        question: "Which ZIPs are covered for Shreveport roofing?",
        answer: `Shreveport roofing covers ${zips}.`,
      },
    ],
    "roofing:bossier-city": [
      {
        question: "Are Bossier City roofs more exposed to wind?",
        answer:
          "Many east-bank subdivisions have less mature tree cover, so straight-line wind can lift shingles in 71111 and 71112.",
      },
      {
        question: "Should I tarp after a Bossier City storm?",
        answer:
          "If the deck is open or water is entering, Emergency tarping comes first. A full replacement quote can follow once the house is dry.",
      },
      {
        question: "Do algae streaks mean the roof is failing?",
        answer:
          "Dark streaks are common in humid Bossier summers. They are often cosmetic unless the covering is also brittle or leaking.",
      },
    ],
    "roofing:benton": [
      {
        question: "Do Benton trees damage roofs?",
        answer:
          "Pine and hardwood limbs around 71006 can scour shingles and clog valleys. After wind, check valleys and the uphill side of dormers.",
      },
      {
        question: "Is a Benton roof inspection a Bossier Parish job?",
        answer:
          "Yes. Benton roofing is Bossier Parish work. Name Benton and ZIP 71006 on the form.",
      },
      {
        question: "When should a Benton roof be replaced rather than repaired?",
        answer:
          "If decking is soft in several areas or the covering is near the end of its rated life, replacement is usually the sounder spend.",
      },
    ],
    "roofing:haughton": [
      {
        question: "Does hail hit Haughton roofs often?",
        answer:
          "I-20 corridor storms can drop hail on 71037 with little warning. Bruised shingles may not leak until the next heavy rain.",
      },
      {
        question: "Should I wait for a leak to call about a Haughton roof?",
        answer:
          "No. After hail or wind, a Planning or Within 1 Week inspection can catch damage before the ceiling stains.",
      },
      {
        question: "What roof details help a Haughton quote?",
        answer:
          "Approximate age, stories, known leaks, and whether the damage followed a named storm date.",
      },
    ],
    "roofing:greenwood": [
      {
        question: "Do west Caddo storms damage Greenwood roofs?",
        answer:
          "Yes. Storms arriving from the west can lift ridge and rake shingles on 71033 homes. Look at the windward slopes first.",
      },
      {
        question: "Is Greenwood roofing separate from Shreveport?",
        answer:
          "Yes. Greenwood is Caddo Parish but a different city slot from Shreveport.",
      },
      {
        question: "Can I request emergency tarping in Greenwood?",
        answer:
          "Yes. Choose Roofing, Greenwood, and Emergency if water is entering the house.",
      },
    ],
    "roofing:keithville": [
      {
        question: "Are Keithville roofs harder to access?",
        answer:
          "Rural 71047 lots can have steep drives, trees, and outbuilding roofs. Mention shops or barns that also need work.",
      },
      {
        question: "Does humidity affect Keithville roofs under trees?",
        answer:
          "Shaded roofs stay damp longer, which encourages algae and can hide soft decking near valleys.",
      },
      {
        question: "Is Keithville roofing Caddo Parish?",
        answer:
          "Yes. A Caddo Parish roofing slot can cover Keithville when the city slot is open or filled according to occupancy.",
      },
    ],
    "roofing:stonewall": [
      {
        question: "Is Stonewall roofing DeSoto Parish work?",
        answer:
          "Yes. Stonewall, ZIP 71078, is DeSoto Parish. Do not list it as Shreveport if the property is in Stonewall.",
      },
      {
        question: "Do open Stonewall lots take more wind?",
        answer:
          "Pasture and timber edges can see stronger gusts than sheltered city streets. After a front, check ridge caps and metal edges.",
      },
      {
        question: "Can manufactured-home roofs be requested?",
        answer:
          "Yes. Say if the structure is a manufactured home so the matched roofer understands the covering and fastening.",
      },
    ],
    "water-damage-restoration:shreveport": [
      {
        question: "Why do Shreveport water losses turn into mold jobs?",
        answer:
          "River humidity keeps wet drywall, carpet pad, and cabinets from drying on their own. After a slab leak or storm intrusion in 71104 or 71105, extraction and drying should start before materials stay damp overnight.",
      },
      {
        question: "Are older Shreveport houses harder to dry?",
        answer:
          "Yes. Highland and South Highlands pier-and-beam homes can hide wet insulation under floors. Say if the house is raised or on a slab so the drying plan matches the structure.",
      },
      {
        question: "Which Shreveport ZIPs does restoration cover?",
        answer: "This page covers Shreveport restoration requests in Caddo Parish, including the listed city ZIPs.",
      },
    ],
    "water-damage-restoration:bossier-city": [
      {
        question: "What water damage is common in Bossier City slab homes?",
        answer:
          "Many 71111 and 71112 houses are slab-on-grade. A supply-line leak or storm-driven roof leak can soak carpet and baseboards quickly because water has nowhere to drain under the floor.",
      },
      {
        question: "Should storm water in a Bossier City house be marked Emergency?",
        answer:
          "Yes if water is still entering, a ceiling is sagging, or outlets are wet. Extraction and dry-out come before cosmetic repairs.",
      },
      {
        question: "Does east-bank humidity slow drying?",
        answer:
          "Yes. Open lots do not remove indoor humidity. Restoration crews still need dehumidifiers after extraction.",
      },
    ],
    "water-damage-restoration:benton": [
      {
        question: "Do Benton crawlspaces change water restoration?",
        answer:
          "Yes. 71006 homes near lake moisture often have damp crawlspaces. A leak can wet floor insulation from below, so the request should mention crawlspace odor or standing water.",
      },
      {
        question: "Is Benton restoration Bossier Parish work?",
        answer:
          "Yes. Benton is the Bossier Parish seat. Name Benton and ZIP 71006 rather than a generic Shreveport water-damage request.",
      },
      {
        question: "Can a burst pipe wait until morning in Benton?",
        answer:
          "No if water is spreading. Shut the main if you can do so safely, then submit an Emergency restoration request.",
      },
    ],
    "water-damage-restoration:haughton": [
      {
        question: "What should a Haughton water-damage request include?",
        answer:
          "Name Haughton, ZIP 71037, the water source if known, and which rooms are wet. Ranch homes here often have one HVAC system trying to dry a whole slab.",
      },
      {
        question: "Can summer humidity hide a Haughton leak?",
        answer:
          "A musty closet or cupped floor after a storm can mean water is still in the pad. Ask for moisture readings, not only visible drying.",
      },
      {
        question: "Is mold remediation part of Haughton restoration?",
        answer:
          "It should be if growth or odor is present. Include that in the project details so the matched crew scopes drying and mold together.",
      },
    ],
    "water-damage-restoration:greenwood": [
      {
        question: "Are Greenwood water losses different from Shreveport city jobs?",
        answer:
          "Often yes. 71033 addresses may sit outside Shreveport city services, and some homes have wells or longer drain runs that change how a flood is cleaned.",
      },
      {
        question: "Do west Caddo storms cause indoor water damage?",
        answer:
          "Yes. Wind-driven rain can enter around windows, roofs, and doors. Say if the water started during a storm.",
      },
      {
        question: "Is Greenwood restoration Caddo Parish?",
        answer:
          "Yes. Greenwood is Caddo Parish and is routed separately from a Shreveport-only restoration slot.",
      },
    ],
    "water-damage-restoration:keithville": [
      {
        question: "How do wells and septic systems affect Keithville restoration?",
        answer:
          "A 71047 well house leak or septic backup is a different cleanup from a city-water slab leak. Name the source so the crew brings the right drying and sanitation plan.",
      },
      {
        question: "Can rural humidity keep a Keithville crawlspace wet?",
        answer:
          "Yes. After heavy rain, crawlspaces can stay damp for days. Include crawlspace water or odor in the request.",
      },
      {
        question: "Is Keithville restoration Caddo Parish?",
        answer:
          "Yes. Keithville is Caddo Parish. A parish-wide Caddo restoration slot can cover it when routing falls through from the city slot.",
      },
    ],
    "water-damage-restoration:stonewall": [
      {
        question: "Is Stonewall restoration DeSoto Parish work?",
        answer:
          "Yes. Stonewall, ZIP 71078, is DeSoto Parish. Do not list it as Shreveport if the property is in Stonewall.",
      },
      {
        question: "Do freeze bursts flood Stonewall homes?",
        answer:
          "They can. Exposed well-house and utility-room lines south of Shreveport can split, then flood a slab or manufactured-home floor when they thaw.",
      },
      {
        question: "What details help a Stonewall mold request?",
        answer:
          "Say whether the structure is a site-built house or manufactured home, where you see growth, and whether water is still present.",
      },
    ],
    "tree-removal:shreveport": [
      {
        question: "When is a Shreveport tree an emergency?",
        answer:
          "If a limb is on the roof, blocking the drive, or hanging on a service drop in Highland, Broadmoor, or similar neighborhoods, request Emergency tree help and keep people clear.",
      },
      {
        question: "Do older Shreveport lots have tighter tree access?",
        answer:
          "Yes. Mature oaks on smaller city lots can sit close to houses and fences. Mention nearby structures so the crew plans the removal.",
      },
      {
        question: "Which Shreveport ZIPs does tree work cover?",
        answer: "Shreveport tree removal and storm cleanup cover the Caddo Parish city ZIPs listed on this page.",
      },
    ],
    "tree-removal:bossier-city": [
      {
        question: "Do Bossier City storms drop trees on newer lots?",
        answer:
          "Yes. 71111 and 71112 subdivisions can lose younger pines and Bradford-style trees in straight-line wind, even with less mature canopy than older Shreveport streets.",
      },
      {
        question: "Should stump grinding be on the same Bossier City request?",
        answer:
          "Yes if you want the stump gone after removal. Say whether the stump is in a lawn, near a driveway, or against a fence.",
      },
      {
        question: "Is debris haul-off part of Bossier City storm cleanup?",
        answer:
          "It can be. Describe whether limbs are still hanging, already down, or piled at the curb.",
      },
    ],
    "tree-removal:benton": [
      {
        question: "Are Benton trees often larger hardwoods?",
        answer:
          "Many 71006 lots have mature pines and hardwoods near houses, shops, and lake-adjacent yards. Hazardous leaners should be named in the request.",
      },
      {
        question: "Is Benton tree work Bossier Parish?",
        answer:
          "Yes. Benton tree removal is Bossier Parish work. Include ZIP 71006 and whether equipment can reach the tree from the drive.",
      },
      {
        question: "Can storm debris wait in Benton?",
        answer:
          "Hanging limbs over a roof or drive should not wait. Ground debris can be a Within 1 Week or Planning request.",
      },
    ],
    "tree-removal:haughton": [
      {
        question: "What tree problems show up in Haughton?",
        answer:
          "71037 lots often have pines along fence lines and open yards. Wind can drop a whole tree onto a ranch roof or across the only driveway.",
      },
      {
        question: "Should I mention power lines on a Haughton tree form?",
        answer:
          "Yes. If a limb is on a line, keep clear and say so. Utility-line contact changes how the job is handled.",
      },
      {
        question: "Does Haughton tree cleanup include nearby 71037 roads?",
        answer:
          "Yes. Use Haughton and ZIP 71037 even if the mailbox name is a nearby east Bossier road.",
      },
    ],
    "tree-removal:greenwood": [
      {
        question: "Do west Caddo storms hit Greenwood trees hard?",
        answer:
          "Yes. Storms arriving from the west can uproot or split trees on 71033 lots. Check the windward side of the house first.",
      },
      {
        question: "Is Greenwood tree removal separate from Shreveport?",
        answer:
          "Yes. Greenwood is Caddo Parish but a different city slot from Shreveport.",
      },
      {
        question: "Can I request stump grinding in Greenwood?",
        answer:
          "Yes. Include stump count and whether the yard is fenced or has limited equipment access.",
      },
    ],
    "tree-removal:keithville": [
      {
        question: "Are Keithville tree jobs harder to access?",
        answer:
          "Rural 71047 lots can have long drives, timber edges, and trees near shops or barns. Mention gates, soft ground, and outbuildings.",
      },
      {
        question: "Should storm debris from woods edges be included?",
        answer:
          "Yes. Say if limbs came from a neighbor line, a pasture edge, or a single yard tree.",
      },
      {
        question: "Is Keithville tree work Caddo Parish?",
        answer:
          "Yes. A Caddo Parish tree slot can cover Keithville according to exclusive-slot occupancy.",
      },
    ],
    "tree-removal:stonewall": [
      {
        question: "Is Stonewall tree removal DeSoto Parish work?",
        answer:
          "Yes. Stonewall, ZIP 71078, is DeSoto Parish. Name Stonewall rather than Shreveport.",
      },
      {
        question: "Do open Stonewall lots lose trees in wind?",
        answer:
          "Pasture and timber edges can drop pines onto houses, fences, and drives. After a front, look for hung limbs before walking under the canopy.",
      },
      {
        question: "Can manufactured-home lots request tree cleanup?",
        answer:
          "Yes. Say if a tree or limb is on a manufactured home so the crew understands clearance and roof risk.",
      },
    ],
    "pest-control:shreveport": [
      {
        question: "Why are termites a Shreveport concern?",
        answer:
          "Warm humidity and older wood in Highland, South Highlands, and mid-century neighborhoods keep subterranean termites active. Mud tubes on a foundation wall deserve an inspection.",
      },
      {
        question: "Can I request a WDI certificate in Shreveport?",
        answer:
          "Yes. Say if you need a wood-destroying insect certificate for a sale or refinance, a treatment, or both.",
      },
      {
        question: "Which Shreveport ZIPs does pest control cover?",
        answer: "Shreveport pest and termite requests cover the Caddo Parish city ZIPs listed on this page.",
      },
    ],
    "pest-control:bossier-city": [
      {
        question: "Do Bossier City slab homes still get termites?",
        answer:
          "Yes. 71111 and 71112 slabs can hide termite entry at expansion joints, bath traps, and wood that touches soil near patios.",
      },
      {
        question: "Are mosquitoes part of Bossier City pest plans?",
        answer:
          "Yes. Warm months bring mosquito pressure around drainage and shaded yards. A barrier plan can include mosquitoes, ants, and roaches.",
      },
      {
        question: "Should a Bossier City request mention a home sale?",
        answer:
          "Yes. If a WDI certificate is needed on a deadline, put that in the project details and choose Within 1 Week or Emergency as appropriate.",
      },
    ],
    "pest-control:benton": [
      {
        question: "Do Benton crawlspaces change termite inspections?",
        answer:
          "Yes. 71006 crawlspaces need a look at piers, sills, and damp wood. Say if the house is raised rather than slab.",
      },
      {
        question: "Is Benton pest control Bossier Parish?",
        answer:
          "Yes. Benton pest and termite work is Bossier Parish. Include ZIP 71006.",
      },
      {
        question: "Can lake-area moisture increase Benton pests?",
        answer:
          "Yes. Damp crawlspaces and shaded lots favor termites, mosquitoes, and roaches. Mention standing water or crawlspace humidity.",
      },
    ],
    "pest-control:haughton": [
      {
        question: "What pest calls are common in Haughton?",
        answer:
          "Termite inspections, ant trails, and summer mosquitoes show up in 71037 ranch homes. Wood fences and sheds that touch soil are common entry points.",
      },
      {
        question: "Do I need a year-round barrier in Haughton?",
        answer:
          "Many homeowners do, because humidity keeps pests active beyond a single summer spray. Say if you want a recurring plan.",
      },
      {
        question: "How do I request Haughton termite service?",
        answer:
          "Choose Pest & Termite Control, Haughton, ZIP 71037, and say whether you need treatment, a WDI certificate, or general pest control.",
      },
    ],
    "pest-control:greenwood": [
      {
        question: "Are Greenwood pest jobs different from Shreveport city service?",
        answer:
          "They can be. 71033 homes may have crawlspaces, wells, or outbuildings that need inspection along with the main house.",
      },
      {
        question: "Should I mention a detached shop in Greenwood?",
        answer:
          "Yes. Termites and rodents often show up in shops and sheds first. Include outbuildings in the details.",
      },
      {
        question: "Is Greenwood pest control Caddo Parish?",
        answer:
          "Yes. Greenwood is Caddo Parish and is not automatically covered by a Shreveport-only pest slot.",
      },
    ],
    "pest-control:keithville": [
      {
        question: "Why mention acreage on a Keithville pest form?",
        answer:
          "71047 properties often have barns, wood piles, and moisture near ditches. Those conditions change mosquito, termite, and rodent pressure.",
      },
      {
        question: "Can I request a WDI certificate for a Keithville sale?",
        answer:
          "Yes. Say that a certificate is needed and whether the house is on a slab or piers.",
      },
      {
        question: "Is Keithville pest control Caddo Parish?",
        answer:
          "Yes. Keithville is Caddo Parish. Routing looks for a Keithville, Caddo, or all-NWLA pest slot.",
      },
    ],
    "pest-control:stonewall": [
      {
        question: "Is Stonewall pest control DeSoto Parish work?",
        answer:
          "Yes. Stonewall, ZIP 71078, is DeSoto Parish. Include that city rather than Shreveport.",
      },
      {
        question: "Do rural Stonewall homes need termite checks?",
        answer:
          "Yes. Wood-to-soil contact, older siding, and outbuildings on pasture lots are common inspection points.",
      },
      {
        question: "Can manufactured homes request pest service in Stonewall?",
        answer:
          "Yes. Say if the structure is a manufactured home so the inspection covers skirting, piers, and moisture under the floor.",
      },
    ],
    "fencing-concrete:shreveport": [
      {
        question: "Do older Shreveport lots need fence permits?",
        answer:
          "Often yes. City of Shreveport rules can apply inside city limits, while some Caddo addresses follow parish rules. Confirm before posts go in.",
      },
      {
        question: "Why do Shreveport driveways crack?",
        answer:
          "Expansive clay and drainage problems move slabs in neighborhoods from 71105 to 71118. A replacement quote should mention cracks, low spots, and ponding.",
      },
      {
        question: "Which Shreveport ZIPs does fencing and concrete cover?",
        answer: "Shreveport fencing and concrete requests cover the Caddo Parish city ZIPs listed on this page.",
      },
    ],
    "fencing-concrete:bossier-city": [
      {
        question: "Are privacy fences common in Bossier City?",
        answer:
          "Yes. Many 71111 and 71112 yards use wood or vinyl privacy fences. Storm wind can rack older wood runs, so say if this is a repair or a full replacement.",
      },
      {
        question: "Should drainage be part of a Bossier City patio quote?",
        answer:
          "Yes. Flat east-bank lots can pond water against a patio or foundation after heavy rain. Mention standing water.",
      },
      {
        question: "Who permits a new Bossier City driveway?",
        answer:
          "Bossier City or Bossier Parish may apply depending on the boundary. Confirm before forms are set.",
      },
    ],
    "fencing-concrete:benton": [
      {
        question: "Do larger Benton lots change fence pricing?",
        answer:
          "Yes. 71006 properties often need longer runs, extra gates, and posts set in clay that stays wet near drainage swales.",
      },
      {
        question: "Is Benton fencing and concrete Bossier Parish work?",
        answer:
          "Yes. Benton is the Bossier Parish seat. Include ZIP 71006 and whether the job is a fence, driveway, patio, or slab.",
      },
      {
        question: "Can clay soil heave Benton fence posts?",
        answer:
          "Yes. Seasonal clay movement can lean posts if holes are shallow or drainage is poor. Ask how posts will be set.",
      },
    ],
    "fencing-concrete:haughton": [
      {
        question: "What fencing and concrete work is common in Haughton?",
        answer:
          "Privacy fences, driveway replacements, and patio slabs show up in 71037. Open lots also need grading so water does not sit along the fence line.",
      },
      {
        question: "Should I mention an existing cracked Haughton driveway?",
        answer:
          "Yes. Note crack width, settlement, and whether water ponds after rain so the quote can include tear-out or overlay.",
      },
      {
        question: "Does Haughton concrete include nearby 71037 addresses?",
        answer:
          "Yes. Use Haughton and ZIP 71037 for east Bossier addresses that identify with the town.",
      },
    ],
    "fencing-concrete:greenwood": [
      {
        question: "Are Greenwood fence and concrete jobs Caddo Parish?",
        answer:
          "Yes. Greenwood, ZIP 71033, generally follows Caddo Parish rules rather than Shreveport city permits.",
      },
      {
        question: "Does west Caddo clay affect Greenwood slabs?",
        answer:
          "Yes. Seasonal soil movement can crack driveways and patios. A quote should include base prep and drainage.",
      },
      {
        question: "Can I request both a fence and a patio in Greenwood?",
        answer:
          "Yes. Put both scopes in the project details so the matched contractor can price them together or separately.",
      },
    ],
    "fencing-concrete:keithville": [
      {
        question: "Do Keithville acreage lots need different fencing?",
        answer:
          "Often yes. 71047 properties may want privacy near the house and a longer rural fence or gate farther out. Describe both if needed.",
      },
      {
        question: "Why mention drainage on a Keithville slab request?",
        answer:
          "Ditches and clay soil can send water toward a shop slab or driveway. Grading belongs in the same request as the pour.",
      },
      {
        question: "Is Keithville fencing and concrete Caddo Parish?",
        answer:
          "Yes. Keithville is Caddo Parish. Routing looks for a Keithville, Caddo, or all-NWLA fencing and concrete slot.",
      },
    ],
    "fencing-concrete:stonewall": [
      {
        question: "Is Stonewall fencing and concrete DeSoto Parish work?",
        answer:
          "Yes. Stonewall, ZIP 71078, is DeSoto Parish. Do not list it as Shreveport.",
      },
      {
        question: "Do rural Stonewall drives need heavier concrete?",
        answer:
          "Some do, especially if trucks or equipment use the drive. Say how the driveway or slab will be used.",
      },
      {
        question: "Can I request a privacy fence for a Stonewall yard?",
        answer:
          "Yes. Include material, approximate length, gates, and whether old fence tear-out is needed.",
      },
    ],
  };

  return (
    byKey[`${trade}:${city}`] ?? [
      {
        question: `How do I request ${tradeName} help in ${cityName}?`,
        answer: `Submit the quote form with ${cityName}, ${parish} Parish, and one of these ZIPs: ${zips}.`,
      },
      {
        question: `What local conditions affect ${tradeName.toLowerCase()} in ${cityName}?`,
        answer: `${CITY_COPY[city].climate} ${TRADE_COPY[trade].warning}`,
      },
      {
        question: `Who handles permits for ${cityName}?`,
        answer: CITY_COPY[city].permits,
      },
    ]
  );
}

export function getLocalPage(tradeSlug: string, citySlug: string) {
  const trade = getTrade(tradeSlug);
  const city = getCity(citySlug);
  if (!trade || !city) return null;
  const cityCopy = CITY_COPY[city.slug];
  const tradeCopy = TRADE_COPY[trade.slug];
  const faqs = uniqueFaqs(trade.slug, city.slug);
  const title = `${trade.name} in ${city.name}, LA`;
  const description = `${trade.name} matching for ${city.name}, ${city.parish} Parish, Louisiana. Local quotes for ${tradeCopy.work} in ZIPs ${city.zips.join(", ")}.`;
  const intro = `${city.name} sits in ${city.setting}. Homeowners here request ${tradeCopy.work} from an independent Northwest Louisiana matching network that covers ${city.parish} Parish without sending the job through a national call center.`;
  const tradeCity = TRADE_CITY_NOTES[trade.slug]?.[city.slug];
  const body = [
    tradeCity?.site ?? cityCopy.housing,
    tradeCity?.conditions ?? cityCopy.climate,
    `${trade.name} work in ${city.name} follows a local calendar: ${tradeCopy.season} ${tradeCopy.warning}`,
    cityCopy.landmarks,
    cityCopy.permits,
    `When you submit a request, include ${city.name}, ZIP codes such as ${city.zips[0]}, and whether the job is an emergency, needed within a week, or still in planning. The network looks for an exclusive ${trade.short} contractor covering ${city.name}, then ${city.parish} Parish, then all seven Northwest Louisiana cities.`,
  ];
  return { trade, city, title, description, intro, body, faqs };
}

export function allLocalPages() {
  return TRADES.flatMap((trade) =>
    CITIES.map((city) => getLocalPage(trade.slug, city.slug)!),
  );
}
