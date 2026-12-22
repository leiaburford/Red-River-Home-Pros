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
  };

  const article = articles[slug];
  if (!article) return null;
  return { ...guide, ...article, trade: guide.trade as TradeSlug };
}
