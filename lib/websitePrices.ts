/**
 * Website prices, in one place.
 * India prices match lib/pricing.ts. Gulf prices are the AED prices the site has
 * published since the first pricing section. Never convert one from the other.
 */

export type Market = "india" | "gulf";

export type WebsitePlan = {
  name: string;
  forWhom: string;
  price: Record<Market, string>;
  /** Shows "From" above the price. */
  from?: boolean;
  items: string[];
};

export const WEBSITE_PLANS: WebsitePlan[] = [
  {
    name: "Starter",
    forWhom: "A first website for a small business",
    price: { india: "₹15,000", gulf: "AED 2,499" },
    items: [
      "Up to 6 pages",
      "Contact form, WhatsApp and Google Maps",
      "Set up so Google can read it",
      "Domain and hosting for the first year",
      "15 days of help after launch",
    ],
  },
  {
    name: "Business",
    forWhom: "More pages, and you can edit them yourself",
    price: { india: "₹25,000", gulf: "AED 6,999" },
    items: [
      "Up to 15 pages",
      "You can change text and pictures yourself",
      "Blog, and up to 5 business email addresses",
      "Domain and hosting for the first year",
      "30 days of help after launch",
    ],
  },
  {
    name: "Enterprise",
    forWhom: "Bookings, payments or several branches",
    price: { india: "₹40,000", gulf: "AED 17,999" },
    from: true,
    items: [
      "As many pages as you need",
      "Booking, online payment and CRM connected",
      "More than one language or location",
      "Domain and hosting for the first year",
      "Priority help after launch",
    ],
  },
];

export const STORE_PRICE: Record<Market, string> = { india: "₹35,000", gulf: "AED 4,999" };

/** One starting price each, used on every page. The old pages showed three different ones. */
export const APP_PRICE: Record<Market, string> = { india: "₹2,00,000", gulf: "AED 16,999" };
export const CUSTOM_CRM_PRICE: Record<Market, string> = { india: "₹2,50,000", gulf: "AED 34,999" };
