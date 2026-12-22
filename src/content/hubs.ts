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
  };
  return {
    trade,
    title: `${trade.name} in Northwest Louisiana`,
    description: `${trade.summary} Serving ${cities}.`,
    ...copy[trade.slug],
    cities: CITIES,
  };
}
