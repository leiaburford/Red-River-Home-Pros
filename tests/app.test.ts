import { beforeAll, describe, expect, it } from "vitest";
import { allLocalPages, getLocalPage } from "../src/content/local";
import { HOME_CITY_ANCHORS, RANKING_LINKS, RANKING_PAGES } from "../src/content/ranking-push";
import { CITIES, TRADES } from "../src/lib/catalog";
import { homepageJsonLd } from "../src/lib/homepage-jsonld";
import { allIndexedSeoPages } from "../src/lib/seo-metadata";
import sitemap from "../src/app/sitemap";
import { readFileSync } from "node:fs";
import path from "node:path";
import { leadSchema, isSafeWebhookUrl } from "../src/lib/validation";
import { sql } from "../src/lib/db";
import { findExclusiveContractor } from "../src/lib/routing";
import { enforceRateLimit } from "../src/lib/rate-limit";
import { POST as submitLead } from "../src/app/api/leads/route";
import { POST as checkout } from "../src/app/api/contractors/checkout/route";


describe("local SEO pages", () => {
  it("builds 63 unique trade-city pages", () => {
    const pages = allLocalPages();
    expect(pages).toHaveLength(63);
    const titles = new Set(pages.map((page) => page.title));
    expect(titles.size).toBe(63);
    const intros = new Set(pages.map((page) => page.intro + page.body.join(" ")));
    expect(intros.size).toBe(63);
  });

  it("includes parish, ZIP, and FAQs on a new restoration page", () => {
    const page = getLocalPage("water-damage-restoration", "benton");
    expect(page?.city.parish).toBe("Bossier");
    expect(page?.city.zips).toContain("71006");
    expect(page?.faqs.length).toBeGreaterThanOrEqual(3);
  });

  it("includes parish, ZIP, and FAQs on a sample page", () => {
    const page = getLocalPage("hvac", "stonewall");
    expect(page?.city.parish).toBe("DeSoto");
    expect(page?.city.zips).toContain("71078");
    expect(page?.faqs.length).toBeGreaterThanOrEqual(3);
  });
});

describe("validation", () => {
  it("rejects missing TCPA consent", () => {
    const result = leadSchema.safeParse({
      name: "Pat Homeowner",
      phone: "3185550100",
      email: "pat@example.com",
      zip: "71101",
      city: "shreveport",
      trade: "hvac",
      details: "AC is blowing warm air upstairs.",
      urgency: "Emergency",
      tcpaConsent: false,
    });
    expect(result.success).toBe(false);
  });

  it("blocks private webhook URLs", () => {
    expect(isSafeWebhookUrl("https://example.com/hooks/leads")).toBe(true);
    expect(isSafeWebhookUrl("http://example.com/hooks")).toBe(false);
    expect(isSafeWebhookUrl("https://127.0.0.1/hooks")).toBe(false);
  });
});

describe("lead routing and rate limits", () => {
  beforeAll(async () => {
    await sql("select 1");
  });

  it("stores an unassigned lead when no slot is active", async () => {
    const response = await submitLead(
      new Request("http://localhost/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.10" },
        body: JSON.stringify({
          name: "Pat Homeowner",
          phone: "3185550100",
          email: "pat@example.com",
          zip: "71101",
          city: "shreveport",
          trade: "plumbing",
          details: "Kitchen sink is leaking under the cabinet.",
          urgency: "Within 1 Week",
          tcpaConsent: true,
        }),
      }),
    );
    expect(response.status).toBe(200);
    const payload = await response.json();
    expect(payload.status).toBe("unassigned");
  });

  it("routes a lead to an active exclusive contractor", async () => {
    const contractors = await sql<{ id: string }>(
      `insert into contractors (business_name, contact_name, email, active)
       values ('Red River Air', 'Alex Tech', 'hvac@example.com', true) returning id`,
    );
    await sql(
      `insert into contractor_slots (contractor_id, trade, coverage, city, monthly_cents, active)
       values ($1, 'hvac', 'city', 'bossier-city', 29900, true)`,
      [contractors[0].id],
    );
    const match = await findExclusiveContractor("hvac", "bossier-city");
    expect(match?.business_name).toBe("Red River Air");

    const response = await submitLead(
      new Request("http://localhost/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.11" },
        body: JSON.stringify({
          name: "Jordan Homeowner",
          phone: "3185550199",
          email: "jordan@example.com",
          zip: "71111",
          city: "bossier-city",
          trade: "hvac",
          details: "Downstairs AC will not start after the storm.",
          urgency: "Emergency",
          tcpaConsent: true,
        }),
      }),
    );
    const payload = await response.json();
    expect(payload.status).toBe("routed");
  });

  it("rate limits repeated submissions from one IP", async () => {
    const bucket = "test-bucket";
    let last = { allowed: true, count: 0, remaining: 0 };
    for (let i = 0; i < 9; i += 1) {
      last = await enforceRateLimit(bucket, 8);
    }
    expect(last.allowed).toBe(false);
  });

  it("records a contractor reservation when Stripe is unset", async () => {
    delete process.env.STRIPE_SECRET_KEY;
    const response = await checkout(
      new Request("http://localhost/api/contractors/checkout", {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": "203.0.113.12" },
        body: JSON.stringify({
          businessName: "Parish Roof Co",
          contactName: "Sam Roofer",
          email: "sam@example.com",
          phone: "3185550144",
          trade: "roofing",
          coverage: "parish",
          parish: "caddo",
        }),
      }),
    );
    expect(response.status).toBe(200);
    const payload = await response.json();
    expect(payload.mode).toBe("preview");
  });
});

describe("catalog coverage", () => {
  it("covers 9 trades and 7 cities", () => {
    expect(TRADES).toHaveLength(9);
    expect(CITIES).toHaveLength(7);
  });
});

describe("homepage JSON-LD", () => {
  it("covers the website, organization, trades, and seven cities without personal or contact details", () => {
    const data = homepageJsonLd("Red River Home Pros", "https://redriverhomepros.com");
    const serialized = JSON.stringify(data);
    const [website, organization, trades] = JSON.parse(serialized) as typeof data;

    expect(website).toMatchObject({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://redriverhomepros.com/#website",
      name: "Red River Home Pros",
      url: "https://redriverhomepros.com",
      publisher: {
        "@type": "Organization",
        "@id": "https://redriverhomepros.com/#organization",
        name: "Red River Home Pros",
        url: "https://redriverhomepros.com",
      },
    });
    expect(website.areaServed.map((place) => place.name)).toEqual(CITIES.map((city) => city.name));
    expect(website.areaServed.map((place) => place.containedInPlace.name)).toEqual(
      CITIES.map((city) => `${city.parish} Parish, Louisiana`),
    );

    expect(organization).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://redriverhomepros.com/#organization",
      name: "Red River Home Pros",
      url: "https://redriverhomepros.com",
      logo: "https://redriverhomepros.com/icon-512.png",
      sameAs: [
        "https://bsky.app/profile/redriverhomepros.com",
        "https://medium.com/@redriverhomepros",
        "https://redriverhomepros.substack.com",
        "https://substack.com/@redriverhomepros",
        "https://www.pinterest.com/redriverhomepros/",
      ],
    });
    expect(website.publisher["@id"]).toBe(organization["@id"]);
    expect(organization.hasOfferCatalog.itemListElement.map((offer) => offer.itemOffered.url)).toEqual(
      TRADES.map((trade) => `https://redriverhomepros.com/services/${trade.slug}`),
    );

    expect(trades).toMatchObject({
      "@context": "https://schema.org",
      "@type": "ItemList",
      numberOfItems: 9,
    });
    expect(trades.itemListElement.map((item) => item.url)).toEqual(
      TRADES.map((trade) => `https://redriverhomepros.com/services/${trade.slug}`),
    );

    expect(serialized).not.toMatch(
      /Leia|Burford|Keller Williams|telephone|streetAddress|aggregateRating|reviewRating/i,
    );
  });
});

describe("SEO titles, descriptions, and uniqueness", () => {
  it("keeps indexed titles and descriptions unique, short, and free of ZIP lists", () => {
    const pages = allIndexedSeoPages();
    const titles = pages.map((page) => page.title);
    const descriptions = pages.map((page) => page.description);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const page of pages) {
      expect(page.title.length).toBeLessThanOrEqual(60);
      expect(page.description.length).toBeLessThanOrEqual(155);
      expect(page.description).not.toMatch(/ZIPs?\s+\d{5}/i);
      expect(`${page.title} ${page.description}`).not.toMatch(
        /Leia|Burford|Keller Williams/i,
      );
    }
  });

  it("uses the approved homepage and Shreveport pest-control metadata", () => {
    const pages = Object.fromEntries(allIndexedSeoPages().map((page) => [page.path, page]));
    expect(pages["/"]).toMatchObject({
      title: "Northwest Louisiana Home Services | Red River Home Pros",
      description:
        "Find home services in Northwest Louisiana, including Shreveport and Bossier City, for repairs and remodeling. Compare free quotes from local pros.",
    });
    expect(pages["/services/pest-control/shreveport"]).toMatchObject({
      title: "Pest Control in Shreveport, LA | Red River Home Pros",
      description:
        "Looking for pest control near you in Shreveport, LA? Find help with termites, mosquitoes, ants, and roaches. Compare free quotes from local pros.",
    });
    expect(pages["/services/hvac/bossier-city"]?.title).toBe(
      "HVAC Repair in Bossier City, LA | AC & Heat Pumps",
    );
    expect(pages["/services/hvac/shreveport"]?.title).toBe(
      "HVAC Repair in Shreveport, LA | Red River Home Pros",
    );
  });
});

describe("ranking push content", () => {
  it("adds the specified H1, section, FAQ, and internal links without personal details", () => {
    expect(Object.keys(RANKING_PAGES)).toHaveLength(10);
    expect(RANKING_PAGES["/services/hvac/shreveport"]?.h1).toBe(
      "HVAC Repair, Heating & Cooling in Shreveport, LA",
    );
    expect(RANKING_PAGES["/services/tree-removal/benton"]?.faq.question).toBe(
      "Does Benton tree removal include the stump?",
    );
    expect(HOME_CITY_ANCHORS["hvac/shreveport"]).toBe("HVAC repair in Shreveport");
    expect(RANKING_LINKS["/guides/hvac-humidity-season"]?.map((link) => link.anchor)).toEqual([
      "Shreveport HVAC repair and replacement quotes",
      "Bossier City AC and heat pump repair",
    ]);
    const serialized = JSON.stringify({ RANKING_PAGES, RANKING_LINKS, HOME_CITY_ANCHORS });
    expect(serialized).not.toMatch(/Leia|Burford|Keller Williams|telephone|streetAddress/i);
  });
});

describe("brand and about signals", () => {
  it("lists the about page in the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://redriverhomepros.com/about");
  });

  it("describes the independent network and disclaims similarly named companies", () => {
    const about = readFileSync(path.join(__dirname, "../src/app/about/page.tsx"), "utf8");
    const footer = readFileSync(path.join(__dirname, "../src/components/SiteFooter.tsx"), "utf8");
    const site = readFileSync(path.join(__dirname, "../src/lib/site.ts"), "utf8");
    expect(about).toMatch(/independent home-services matching network/i);
    expect(about).toMatch(/Shreveport, Bossier City,/);
    expect(about).toMatch(/Benton, Haughton, Greenwood, Keithville, and Stonewall/);
    expect(about).toMatch(/Caddo, Bossier,/);
    expect(about).toMatch(/and DeSoto parishes/);
    expect(about).toMatch(/not affiliated with similarly named companies, including Red River/);
    expect(about).toMatch(/Remodelers/);
    expect(footer).toMatch(/href="\/about"/);
    expect(footer).toMatch(/Follow us/);
    expect(footer).toMatch(/FOLLOW_LINKS/);
    expect(footer).toMatch(/rel="me noopener"/);
    expect(footer).toMatch(/target="_blank"/);
    expect(site).toMatch(/https:\/\/bsky\.app\/profile\/redriverhomepros\.com/);
    expect(site).toMatch(/https:\/\/medium\.com\/@redriverhomepros/);
    expect(site).toMatch(/https:\/\/redriverhomepros\.substack\.com/);
    expect(site).toMatch(/https:\/\/substack\.com\/@redriverhomepros/);
    expect(site).toMatch(/https:\/\/www\.pinterest\.com\/redriverhomepros\//);
    const layout = readFileSync(path.join(__dirname, "../src/app/layout.tsx"), "utf8");
    expect(layout).toMatch(/p:domain_verify/);
    expect(layout).toMatch(/2a9922c877cd533e853076616e0916bd/);
    expect(`${about}\n${footer}\n${site}`).not.toMatch(
      /Leia|Burford|Keller Williams|telephone|streetAddress|aggregateRating|reviewRating/i,
    );
  });
});
