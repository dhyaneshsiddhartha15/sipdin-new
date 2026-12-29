/**
 * What people can buy online, without a call first. Only things with one clear price and a clear list belong here.
 * Prices for websites and stores come from lib/servicePrices.ts. The shoot prices repeat /hotel-video-production-rishikesh.
 *
 * Payment opens Sidpin Digital's own Razorpay Payment Page (the one for invoices) with the amount and the item
 * already filled in. When an item gets a Razorpay page of its own, put that address in `payUrl`.
 */

import { rupees } from "./money";
import { READY } from "./readySites";
import { SERVICE_PRICES } from "./servicePrices";

const RAZORPAY_PAGE = "https://pages.razorpay.com/pl_UANngp3wBCAafd/view";

export type BuyItem = {
  slug: string;
  name: string;
  group: "Websites and stores" | "Films and reels" | "Ads";
  price: number;
  /** Shown after the price, such as "for the first month". */
  per?: string;
  line: string;
  gets: string[];
  /** What the price does not cover, said before anyone pays. */
  notIncluded: string;
  /** Shoots need a date first. */
  dateFirst?: boolean;
  afterPayment: string;
  more: { label: string; href: string };
  payUrl?: string;
  /** Paid inside our own tool, after people have made what they pay for. */
  inside?: string;
  /** Items with a page of their own. */
  page?: string;
};

export { rupees };

export const BUY_ITEMS: BuyItem[] = [
  {
    slug: "your-own-website",
    name: "Your own website from the builder",
    group: "Websites and stores",
    price: READY.own,
    line: "Make it yourself in our website builder and take it with you. Building and looking is free.",
    gets: ["One website with as many pages as you like", "A download as clean code, for any hosting", "A WordPress theme you edit by clicking", "Or hosting with us for the first year, on a free address or your own", "Changes in the builder and new downloads whenever you want", "Forms and orders that open on your WhatsApp"],
    notIncluded: `Writing, photography, your own web address, card payments and customer login. If we host it, it costs ${rupees(READY.ownYear)} a year after the first one.`,
    afterPayment: "You come back to the builder and the downloads are open. If we host it for you, we put it online and send you the link.",
    inside: "/website-builder",
    more: { label: "Open the website builder", href: "/website-builder" },
  },
  {
    slug: "ready-full-website",
    name: "Ready-made website, filled in by us",
    group: "Websites and stores",
    price: READY.full,
    line: "You pick the design. We put in your photos, prices and text, and take it online.",
    gets: ["Up to 5 pages in the design you pick, in your colours", "A page for each trip, room or product, up to 15", "Up to 40 of your photos, and your text and prices", "Your own .in address and hosting for 1 year", "Page titles and Google Search Console set up", "Ready in 7 working days after we have your photos and text", "Two rounds of changes"],
    notIncluded: `Writing, photography, card payments and customer login. After the first year it costs ${rupees(READY.fullYear)} a year, with the .in address.`,
    afterPayment: "We send you a short list on WhatsApp: photos, text, prices, address and hours.",
    more: { label: "See the designs with your name", href: "/website-builder" },
  },
  {
    slug: "website-starter",
    name: "Website Starter",
    group: "Websites and stores",
    price: SERVICE_PRICES.website.india[0],
    line: "A proper website for a new business, with up to 6 pages.",
    gets: ["Up to 6 pages, for phones and computers", "Basic Google search setup (SEO)", "Contact form, WhatsApp and Google Maps", "Domain and hosting for 1 year", "15 days of support after launch"],
    notIncluded: "Online booking, online payments, a blog or more than 6 pages. If you need these, ask us first and we suggest the right plan. After the first year, you pay for the domain and hosting.",
    afterPayment: "We send you a short list of what we need: your logo, photos, text and contact details.",
    more: { label: "Compare all website plans", href: "/services/web-development" },
  },
  {
    slug: "website-business",
    name: "Business Website",
    group: "Websites and stores",
    price: SERVICE_PRICES.website.india[1],
    line: "For a growing business that wants more enquiries, with up to 15 pages you can edit yourself.",
    gets: ["Up to 15 pages you can edit yourself", "Advanced Google search setup (SEO)", "Blog and business email (5 inboxes)", "Enquiries come straight to your WhatsApp", "Domain and premium hosting for 1 year", "30 days of priority support"],
    notIncluded: "Online booking, online payments and custom features. Clinics, schools, hotels and real estate usually need these, so ask us first and we suggest the right plan. After the first year, you pay for the domain, hosting and email.",
    afterPayment: "We send you a short list of what we need: your logo, photos, text and contact details. Then we plan the pages together.",
    more: { label: "Compare all website plans", href: "/services/web-development" },
  },
  {
    slug: "online-store-starter",
    name: "Online Store Starter",
    group: "Websites and stores",
    price: SERVICE_PRICES.ecommerce.india[0],
    line: "A Shopify store with up to 50 products, ready to take orders.",
    gets: ["Up to 8 pages and 50 products", "Shopify design with secure payments", "Stock, shipping, tax and product reviews", "Domain and hosting for 1 year", "Store launch support"],
    notIncluded: "Shopify's own monthly fee and the small part that payment companies take from each sale. You pay these to them directly.",
    afterPayment: "We send you a product sheet to fill in: names, prices, sizes and photos.",
    more: { label: "Compare all store plans", href: "/services/ecommerce-development" },
  },
  {
    slug: "cafe-reel-pack",
    name: "Cafe Reel Pack",
    group: "Films and reels",
    price: 6999,
    line: "One shoot of up to 2 hours at your cafe and 3 finished reels.",
    gets: [],
    notIncluded: "",
    dateFirst: true,
    afterPayment: "",
    more: { label: "", href: "" },
    page: "/cafe-reels-rishikesh",
  },
  {
    slug: "homestay-film",
    name: "Homestay film",
    group: "Films and reels",
    price: 18000,
    line: "Half a day at your homestay, for up to 5 rooms.",
    gets: ["One film, 45 to 60 seconds", "3 vertical reels", "1 round of changes"],
    notIncluded: "Travel and stay outside Haridwar, Rishikesh and Dehradun, models, and more than 5 rooms.",
    dateFirst: true,
    afterPayment: "We send you the shot list and the plan for the day.",
    more: { label: "See hotel films and all prices", href: "/hotel-video-production-rishikesh" },
  },
  {
    slug: "hotel-film",
    name: "Hotel film",
    group: "Films and reels",
    price: 35000,
    line: "One full day at your hotel: a film, reels and photos.",
    gets: ["One film, 60 to 90 seconds", "6 vertical reels", "20 edited photos", "2 rounds of changes"],
    notIncluded: "Travel and stay outside Haridwar, Rishikesh and Dehradun, and models.",
    dateFirst: true,
    afterPayment: "We send you the shot list and the plan for the day.",
    more: { label: "See hotel films and all prices", href: "/hotel-video-production-rishikesh" },
  },
  {
    slug: "resort-film",
    name: "Resort or retreat film",
    group: "Films and reels",
    price: 65000,
    line: "Two days at your resort: a longer film, reels, photos and drone shots.",
    gets: ["One film, up to 2 minutes", "10 vertical reels", "40 edited photos", "Drone shots where permission allows", "2 rounds of changes"],
    notIncluded: "Travel and stay outside Haridwar, Rishikesh and Dehradun, and models.",
    dateFirst: true,
    afterPayment: "We send you the shot list and the plan for both days.",
    more: { label: "See hotel films and all prices", href: "/hotel-video-production-rishikesh" },
  },
  {
    slug: "ads-first-month",
    name: "Google or Meta ads, first month",
    group: "Ads",
    price: 18000,
    per: "for one month",
    line: "We set up your ads and look after them for 30 days.",
    gets: ["Ads on one platform: Google, or Facebook and Instagram", "Three ads and an enquiry page", "Call and form tracking", "A check every week and a report at the end"],
    notIncluded: "The money for the ads themselves. You pay it straight to Google or Meta from your own account. We suggest about ₹500 a day to start. We can't promise a number of enquiries.",
    afterPayment: "We look at your business together and choose the platform. Nothing runs until you approve the ads and the daily budget.",
    more: { label: "Read about Google Ads", href: "/services/ppc" },
  },
];

export const buyPath = (item: BuyItem) => item.page ?? `/buy/${item.slug}`;

export const getBuyItem = (slug: string) => BUY_ITEMS.find((item) => item.slug === slug && !item.page);

/** The Razorpay page with the amount and the item filled in. */
/** `ref` is shown with the payment, so we know which website it belongs to. */
export const payLink = (item: BuyItem, ref = "") => item.payUrl ?? `${RAZORPAY_PAGE}?amount=${item.price}&invoice_number=${encodeURIComponent(ref ? `${item.name}, ${ref}` : item.name)}`;
