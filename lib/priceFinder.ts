import { STORE_PRICE, WEBSITE_PLANS } from "./websitePrices";

/** The three questions that decide a website price, and the plan each answer leads to. */
export type Pages = "6" | "15" | "more";
export type Job = "message" | "book" | "sell";
export type Extra = "edit" | "language" | "branch";
export type Answers = { pages: Pages; job: Job; extras: Extra[] };

export const PAGES: { key: Pages; label: string }[] = [
  { key: "6", label: "Up to 6" },
  { key: "15", label: "7 to 15" },
  { key: "more", label: "More than 15" },
];
export const JOBS: { key: Job; label: string }[] = [
  { key: "message", label: "Read and message us" },
  { key: "book", label: "Book or pay online" },
  { key: "sell", label: "Buy products" },
];
export const EXTRAS: { key: Extra; label: string }[] = [
  { key: "edit", label: "I want to edit it myself" },
  { key: "language", label: "More than one language" },
  { key: "branch", label: "More than one branch" },
];

const [STARTER, BUSINESS, ENTERPRISE] = WEBSITE_PLANS;

export type Found = { name: string; price: string; from: boolean; why: string; items: string[] };

export function findPrice({ pages, job, extras }: Answers): Found {
  const big = pages === "more" || extras.includes("language") || extras.includes("branch");
  if (job === "sell") {
    return {
      name: "Online store",
      price: STORE_PRICE.india,
      from: true,
      why: big ? "You are selling products, and you need more than a simple store, so we confirm the price after a short call." : "You are selling products, so you need a shop, a cart and online payment.",
      items: ["Your products added, up to 50 to begin", "Cart, online payment and delivery set up", "WhatsApp and order emails", "Set up so Google can read it"],
    };
  }
  if (job === "book" || big) {
    const reason = job === "book" ? "Booking and online payment take more work to build and test" : pages === "more" ? "More than 15 pages is above our Business plan" : "Each language or branch needs its own pages";
    return { name: ENTERPRISE.name, price: ENTERPRISE.price.india, from: true, why: `${reason}, so this is the right place to start.`, items: ENTERPRISE.items };
  }
  if (pages === "15" || extras.includes("edit")) {
    return { name: BUSINESS.name, price: BUSINESS.price.india, from: false, why: pages === "15" ? "You have more to say than six pages can hold." : "This plan lets you change words and pictures yourself.", items: BUSINESS.items };
  }
  return { name: STARTER.name, price: STARTER.price.india, from: false, why: "Six pages are enough for most small businesses. You can add more later.", items: STARTER.items };
}
