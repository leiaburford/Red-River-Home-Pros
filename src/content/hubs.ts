import { CITIES, getTrade, type TradeSlug } from "@/lib/catalog";

export function getTradeHub(slug: string) {
  const trade = getTrade(slug);
  if (!trade) return null;
  const cities = CITIES.map((city) => city.name).join(", ");
  const copy: Record<TradeSlug, { intro: string; points: string[] }> = {
    "construction-remodeling": {
      intro:
        "Construction and remodeling requests across Northwest Louisiana cover kitchens, baths, additions, and storm rebuilds. Housing age and parish rules change from Shreveport's older streets to Stonewall acreage.",
      points: [
        "Match the scope to the structure: pier-and-beam, slab, or rural foundation.",
        "Plan for humidity during finish work.",
        "Confirm whether the permit desk is city or parish.",
      ],
    },
    hvac: {
      intro:
        "HVAC work in this valley is mostly humidity, long cooling seasons, and occasional freeze-week heating failures. Exclusive contractors can cover one city, one parish, or all seven cities.",
      points: [
        "Sticky rooms are often airflow and drain problems.",
        "Attic heat shortens duct and equipment life.",
        "Rural heat pumps need a winter defrost check.",
      ],
    },
    electrical: {
      intro:
        "Electrical matching covers panel upgrades, storm damage, and safety troubleshooting. Older urban panels and rural shop feeds both show up in local requests.",
      points: [
        "Treat hot panels and sparking as emergencies.",
        "Storm-damaged masts need urgent attention.",
        "Say if a well, shop, or generator is involved.",
      ],
    },
    plumbing: {
      intro:
        "Plumbing calls here often involve slab leaks, water heaters, clay-soil movement, and freeze breaks. Wells and septic systems are common outside the urban core.",
      points: [
        "Shut off spreading water if you can do so safely.",
        "Name well or septic systems on the form.",
        "Protect exposed lines before a forecast freeze.",
      ],
    },
    roofing: {
      intro:
        "Roofing requests follow hail, wind, heat aging, and humid algae. Emergency tarping and planned replacement both route through the same exclusive-slot network.",
      points: [
        "Tarp first if water is entering.",
        "Hail bruises may leak later.",
        "Parish location matters for routing and permits.",
      ],
    },
    "water-damage-restoration": {
      intro:
        "Restoration requests cover emergency extraction, storm and flood cleanup, mold remediation, and drying after burst pipes. Humidity in Caddo, Bossier, and DeSoto can keep materials wet long after the water is gone.",
      points: [
        "Extract standing water and start drying quickly.",
        "Say whether the source was a storm, roof leak, or burst pipe.",
        "Mold concerns belong on the same request as the water event.",
      ],
    },
    "tree-removal": {
      intro:
        "Tree work here is mostly hazardous removals, storm debris, stump grinding, and trimming. Pine and oak cover changes from shaded Shreveport streets to open Haughton and Stonewall lots.",
      points: [
        "Treat a tree on a roof, drive, or line as urgent.",
        "Mention stumps, access, and nearby structures.",
        "Storm debris piles should be described separately from standing trees.",
      ],
    },
    "pest-control": {
      intro:
        "Pest and termite matching covers WDI certificates, treatments, mosquitoes, ants, roaches, and year-round barrier plans. Humid summers keep pressure high across all seven cities.",
      points: [
        "Ask for a WDI certificate if a sale or refinance needs one.",
        "Name the pest if you already know it.",
        "Crawlspaces, slabs, and wood-to-soil contact change the treatment plan.",
      ],
    },
    "fencing-concrete": {
      intro:
        "Fencing and concrete requests include privacy fences, driveways, patios, slabs, and drainage grading. Clay soil and parish setbacks affect both posts and pours.",
      points: [
        "Describe fence material, height, and whether it is a replacement.",
        "Note ponding, cracks, or drainage problems on existing concrete.",
        "Confirm city or parish rules before a new fence or driveway.",
      ],
    },
  };
  return {
    trade,
    title: `${trade.name} in Northwest Louisiana`,
    description: `${trade.summary} Serving ${cities}.`,
    ...copy[trade.slug],
    cities: CITIES,
  };
}
