/**
 * One place for the starting prices. The home page, the pricing page and the service pages all
 * read from here, so they can never disagree. Three numbers are the three plans, smallest first.
 *
 * How the app and custom CRM prices were set (29 December 2026): by the weeks of work in each plan,
 * then checked against what other firms in India publish. Change them here only.
 */

export type PriceRegion = "india" | "gulf" | "usa";
export type PricedService = "website" | "ecommerce" | "app" | "crm" | "3d-website";
type Three = [number, number, number];

export const SERVICE_PRICES: Record<PricedService, Record<PriceRegion, Three>> = {
  website: { india: [15000, 29999, 40000], gulf: [2500, 7000, 18000], usa: [1000, 3000, 7000] },
  ecommerce: { india: [35000, 55000, 110000], gulf: [5000, 13000, 28000], usa: [2500, 6500, 14000] },
  app: { india: [150000, 350000, 800000], gulf: [17000, 40000, 85000], usa: [9000, 22000, 47000] },
  crm: { india: [250000, 550000, 1200000], gulf: [35000, 90000, 240000], usa: [19000, 45000, 95000] },
  "3d-website": { india: [65000, 150000, 350000], gulf: [9000, 20000, 45000], usa: [2500, 6000, 14000] },
};

const SYMBOL: Record<PriceRegion, string> = { india: "₹", gulf: "AED ", usa: "$" };

/** Price of one plan as text, such as "₹1,50,000". The largest plan always reads "From". */
export function planPrice(service: PricedService, plan: 0 | 1 | 2, region: PriceRegion = "india") {
  const amount = SERVICE_PRICES[service][region][plan].toLocaleString(region === "india" ? "en-IN" : "en-US");
  return `${plan === 2 && service !== "3d-website" ? "From " : ""}${SYMBOL[region]}${amount}`;
}

/**
 * The device's time zone is enough to pick a currency, so no location lookup is needed.
 * India sees rupees, the six Gulf countries see AED and everyone else sees dollars.
 * A device that hides its time zone reports UTC or nothing: that says nothing about the country, so it keeps rupees.
 */
export function regionFromClock(): PriceRegion {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  if (/^Asia\/(Kolkata|Calcutta)$/.test(zone)) return "india";
  if (/^Asia\/(Dubai|Qatar|Riyadh|Kuwait|Bahrain|Muscat)$/.test(zone)) return "gulf";
  if (!zone || /^(UTC|GMT|Etc\/.*)$/.test(zone)) return "india";
  return "usa";
}

/** Why the two larger services cost what they cost. Every point is part of the smallest plan. */
export type PriceReason = { title: string; points: string[]; instead: { text: string; link: string; href: string } };

export const PRICE_REASONS: Partial<Record<PricedService, PriceReason>> = {
  app: {
    title: "Why a mobile app costs this much",
    points: [
      "You get three things: the app, the system behind it, and a dashboard where you run it.",
      "Even the smallest plan takes 6 to 8 weeks to design, build and test.",
      "The code is yours, and help after launch is included.",
    ],
    instead: { text: "If a website can do the job, we'll tell you. It costs much less.", link: "See website prices", href: "/services/web-development" },
  },
  crm: {
    title: "Why a custom CRM costs this much",
    points: [
      "It is built only for you, around the way your team already works.",
      "Even the smallest plan takes 6 to 8 weeks, and has logins, reports and backups.",
      "You pay for the project once. The code is yours, and we help your team for 60 days.",
    ],
    instead: { text: "Most small teams don't need one. Sidpin CRM is ready now and free to start. Plans begin at ₹999 a month.", link: "See Sidpin CRM", href: "https://www.sidpin.com" },
  },
};
