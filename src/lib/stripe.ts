import Stripe from "stripe";

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (!key) return null;
  return new Stripe(key);
}

export function coveragePrice(coverage: "city" | "parish" | "nwla") {
  if (coverage === "city") return 29900;
  if (coverage === "parish") return 39900;
  return 79900;
}

export function coverageLabel(coverage: "city" | "parish" | "nwla", city?: string, parish?: string) {
  if (coverage === "city") return `Single-city exclusive (${city})`;
  if (coverage === "parish") return `Parish-wide exclusive (${parish})`;
  return "All-NWLA trade exclusive";
}
