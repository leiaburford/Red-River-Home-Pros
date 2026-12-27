import { CITIES, getGuide, type TradeSlug } from "@/lib/catalog";

export function getGuideContent(slug: string) {
  const guide = getGuide(slug);
  if (!guide) return null;

  const cityList = CITIES.map((city) => `${city.name} (${city.parish} Parish, ${city.zips.join("/")})`).join("; ");

  const articles: Record<string, { intro: string; sections: { heading: string; body: string }[]; faqs: { question: string; answer: string }[] }> = {
    "nwla-remodel-costs": {
      intro:
        "Remodel pricing in Northwest Louisiana moves with humidity, clay soil, and the age of the house. A Highland kitchen in Shreveport is a different job from a Benton addition or a Stonewall bath on a rural DeSoto lot.",
      sections: [
        {
          heading: "What usually drives cost",
          body: "Cabinets, layout changes, electrical upgrades, and moisture repairs move the number more than paint. Older Shreveport houses can hide plaster and undersized circuits. Bossier City builder homes more often need finish updates than structural work.",
        },
        {
          heading: "Humidity and clay soil",
          body: "Summer humidity slows mud, paint, and flooring acclimation. Clay soils in Caddo, Bossier, and DeSoto can move slabs and piers. Check moisture and level before tile or hardwood.",
        },
        {
          heading: "Cities covered",
          body: cityList,
        },
      ],
      faqs: [
        {
          question: "Should I remodel before or after a roof replacement?",
          answer: "If the roof is leaking, dry-in first. Interior finishes should wait until the envelope is sound.",
        },
        {
          question: "Do parish lines change a remodel permit?",
          answer: "Yes. Shreveport, Bossier City, Caddo, Bossier, and DeSoto do not share one permit desk.",
        },
      ],
    },
    "hvac-humidity-season": {
      intro:
        "The Shreveport-Bossier cooling season is long, humid, and hard on equipment. Homes in Haughton, Greenwood, Keithville, and Stonewall see the same moisture with more attic heat or longer duct runs.",
      sections: [
        {
          heading: "Humidity is the local load",
          body: "A system can hit the thermostat setpoint and still leave rooms sticky. Drain clogs, dirty coils, and weak returns are common late-summer findings from 71115 to 71078.",
        },
        {
          heading: "Freeze-week heating",
          body: "Hard freezes are occasional, so heat pumps and condensate lines are often unprepared. Confirm auxiliary heat before a January north wind, especially on rural Keithville and Stonewall lots.",
        },
        {
          heading: "Cities covered",
          body: cityList,
        },
      ],
      faqs: [
        {
          question: "When should I replace an NWLA AC system?",
          answer: "Repeated summer failures, a coil leak, or a system past its reliable repair window usually justify replacement quotes.",
        },
        {
          question: "Is a no-cool call an emergency?",
          answer: "Yes during peak heat, especially for households that cannot safely stay in the home.",
        },
      ],
    },
    "electrical-older-homes": {
      intro:
        "Older Shreveport and Bossier City houses, plus rural panels in Greenwood, Keithville, and Stonewall, often carry loads they were never sized for. Storms add mast, surge, and water-intrusion calls.",
      sections: [
        {
          heading: "Panels and circuits",
          body: "Warm panels, frequent trips, and two-prong outlets deserve a safety visit. Added AC, kitchens, and shops are the usual reasons a panel is no longer enough.",
        },
        {
          heading: "Storms and rural feeds",
          body: "Wind can damage service masts. Acreage homes may have long feeds to wells and barns, which is a different diagnosis from a compact city lot.",
        },
        {
          heading: "Cities covered",
          body: cityList,
        },
      ],
      faqs: [
        {
          question: "Is a hot electrical panel an emergency?",
          answer: "Yes. Leave the area if you smell heat or see sparking, and request emergency electrical service.",
        },
        {
          question: "Do I need a permit to change a panel?",
          answer: "Typically yes. The issuing office depends on whether the address is in Shreveport, Bossier City, or unincorporated parish territory.",
        },
      ],
    },
    "plumbing-clay-and-freeze": {
      intro:
        "Northwest Louisiana plumbing fails in two local ways: clay soil and slabs hide leaks, and rare hard freezes split unprotected lines. Wells and septic systems add another layer in Keithville, Greenwood, Benton, and Stonewall.",
      sections: [
        {
          heading: "Clay, slabs, and leaks",
          body: "Expansive clay can stress supply lines under slabs in Shreveport and Bossier City. A rising water bill or warm floor spot is worth a leak search before flooring is ruined.",
        },
        {
          heading: "Freeze prep",
          body: "Hose bibs, irrigation, well houses, and crawlspace lines need protection before a cold snap. Rural nights in DeSoto and south Caddo can run colder than the urban core.",
        },
        {
          heading: "Cities covered",
          body: cityList,
        },
      ],
      faqs: [
        {
          question: "Should I shut off water during a leak?",
          answer: "If water is spreading, shut the main if you can do so safely, then request emergency plumbing.",
        },
        {
          question: "Do I need to say if I have a well?",
          answer: "Yes. Well pressure problems are diagnosed differently from city-meter leaks.",
        },
      ],
    },
    "roofing-storm-wind": {
      intro:
        "Red River valley roofs take spring hail, straight-line wind, summer UV, and humid algae. Bossier City and Haughton lots with less tree cover often show wind lift; shaded Greenwood and Benton roofs can hide moisture in valleys.",
      sections: [
        {
          heading: "After a storm",
          body: "If water is entering, tarp first. Hail bruises may not leak immediately. Photograph the roof from the ground and note the storm date.",
        },
        {
          heading: "Heat and humidity",
          body: "Long summers dry shingles. Algae streaks are common and often cosmetic unless the covering is also brittle or leaking.",
        },
        {
          heading: "Cities covered",
          body: cityList,
        },
      ],
      faqs: [
        {
          question: "When is roofing an emergency?",
          answer: "Open decking, active interior leaks, or storm damage that leaves the house exposed.",
        },
        {
          question: "Does every stained ceiling mean a full replacement?",
          answer: "No. Some leaks are flashing or a single slope. An inspection should say whether repair is enough.",
        },
      ],
    },
    "water-mold-storm-restoration": {
      intro:
        "Water losses in Northwest Louisiana dry slowly because the air is already humid. A burst pipe in Shreveport, a storm-soaked Bossier City carpet, or a Benton crawlspace leak can all become mold jobs if extraction and drying wait.",
      sections: [
        {
          heading: "Extract, then dry",
          body: "Standing water should come out first. After that, drying equipment has to fight valley humidity, not just the original leak. Wet insulation, cabinets, and pad are common hidden costs.",
        },
        {
          heading: "Storms, freezes, and mold",
          body: "Spring wind can open a roof and soak rooms below. A January freeze can split a line that later floods a slab house. Musty odor or visible growth means the request should include mold remediation, not only drying.",
        },
        {
          heading: "Cities covered",
          body: cityList,
        },
      ],
      faqs: [
        {
          question: "Is standing water an emergency?",
          answer: "Yes. Active flooding, a ceiling that is sagging, or water near electrical equipment should be marked Emergency.",
        },
        {
          question: "Do Caddo, Bossier, and DeSoto jobs dry the same way?",
          answer: "The climate is similar, but crawlspaces, slabs, and rural access change how equipment is set and how long drying takes.",
        },
      ],
    },
    "tree-removal-storm-cleanup": {
      intro:
        "Tree calls spike after Red River valley wind. Shaded Greenwood and Benton lots often have large hardwoods; more open Haughton and Stonewall properties still lose pines and fence-line trees onto roofs and drives.",
      sections: [
        {
          heading: "Hazard first",
          body: "A tree on a house, blocking the only drive, or hanging over a service drop is urgent. Cosmetic trimming can wait for a Planning request.",
        },
        {
          heading: "Debris, stumps, and access",
          body: "Storm cleanup is faster when debris is already piled. Stump grinding needs equipment access. Rural Keithville and Stonewall lots may need a longer setup than a compact Shreveport yard.",
        },
        {
          heading: "Cities covered",
          body: cityList,
        },
      ],
      faqs: [
        {
          question: "Should I cut a storm-fallen tree myself?",
          answer: "Not if it is under tension, on a structure, or near a line. Request emergency tree help and keep people clear.",
        },
        {
          question: "Does parish location change tree work?",
          answer: "Access, debris rules, and whether the lot is city or unincorporated can change the job. Name the city and ZIP on the form.",
        },
      ],
    },
    "pest-termite-nwla": {
      intro:
        "Northwest Louisiana humidity favors subterranean termites, mosquitoes, ants, and roaches. Slab homes in Bossier City, crawlspaces in Benton, and rural wood-to-soil contact in Keithville and Stonewall each need a different inspection.",
      sections: [
        {
          heading: "Termites and WDI certificates",
          body: "A wood-destroying insect certificate is often requested for a sale or refinance. Treatment and the certificate are related but not the same visit. Say which one you need.",
        },
        {
          heading: "Seasonal pests and barrier plans",
          body: "Mosquitoes peak in warm wet months around ditches, lakes, and shaded yards. Ants and roaches follow moisture. Year-round barrier plans usually outperform a single summer spray.",
        },
        {
          heading: "Cities covered",
          body: cityList,
        },
      ],
      faqs: [
        {
          question: "When is pest control an emergency?",
          answer: "Active termite swarmers indoors, a severe infestation, or a wasp nest at the only entry can justify an Emergency request.",
        },
        {
          question: "Do I need a WDI certificate in every parish?",
          answer: "The certificate is tied to the property and the requesting party, not to one city. Include whether a sale, refinance, or treatment is the goal.",
        },
      ],
    },
    "fencing-concrete-clay": {
      intro:
        "Fences and flatwork in Caddo, Bossier, and DeSoto sit on expansive clay. Posts heave, driveways crack, and patios pond water unless base prep and drainage are part of the quote.",
      sections: [
        {
          heading: "Privacy fences",
          body: "Wood, vinyl, and chain-link all show up locally. Storm wind can rack older wood fences in Bossier City and Haughton. Say the material, length, and whether gates or a tear-out are included.",
        },
        {
          heading: "Driveways, patios, slabs, and grading",
          body: "Clay movement and poor drainage crack slabs and hold water against foundations. A concrete quote should mention existing cracks, low spots, and whether the pour is a driveway, patio, or building slab.",
        },
        {
          heading: "Cities covered",
          body: cityList,
        },
      ],
      faqs: [
        {
          question: "Do I need a permit for a new fence or driveway?",
          answer: "Often yes. Shreveport, Bossier City, and the unincorporated parish offices do not share one desk. Confirm before posts or forms go in.",
        },
        {
          question: "Why mention drainage on a fence request?",
          answer: "Water that sits along a fence line shortens post life and can undermine nearby concrete. Grading belongs in the same conversation.",
        },
      ],
    },
  };

  const article = articles[slug];
  if (!article) return null;
  return { ...guide, ...article, trade: guide.trade as TradeSlug };
}
