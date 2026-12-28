/**
 * What the service pages show besides lib/services.ts: a plain heading, a starting price
 * and one piece of real work. A service without a published price says so. Never guess one.
 */

import { APP_PRICE, CUSTOM_CRM_PRICE } from "./websitePrices";

export type ServiceExtra = {
  title?: string;
  text?: string;
  price?: string;
  work?: { href: string; image: string; name: string };
  /** Pages that go deeper into one part of this service. */
  more?: { href: string; name: string }[];
};

const RAGA = { href: "/case-studies", image: "/film/raga-valley.webp", name: "Raga on the Ganges, resort film" };
const YOGI_FILM = { href: "/recent-work/himalayan-yogi", image: "/film/neelkanth.webp", name: "Neelkanth, film for A Himalayan Yogi" };
const YOGI_POSTER = { href: "/recent-work/himalayan-yogi", image: "/home/campaign.webp", name: "Posters for A Himalayan Yogi" };
const site = (href: string, image: string, name: string) => ({ href: `/case-studies/${href}`, image: `/work/sites/${image}.webp`, name });

const RUDRA = site("rudradharma-spiritual-ecommerce", "rudradharma", "Rudradharma, online store and Meta ads");
const DOHA = site("dohabus-qatar-tourism-platform", "dohabus", "Dohabus, tour booking website in Qatar");
const WAFEEQ = site("wafeeq-inclusive-digital-learning", "wafeeq", "Wafeeq, learning platform in Arabic and English");
const SOLBIT = site("solbit-crm-ai-business-os", "solbit", "SOLBiT, business software");

export const SERVICE_EXTRAS: Record<string, ServiceExtra> = {
  "web-development": {
    title: "Websites that are easy to use and easy to find",
    text: "We design and build websites for shops, institutes, hotels and service companies. They open fast on a phone, answer the questions customers ask, and make it simple to call, book or message you.",
    price: "From ₹15,000 in India and AED 2,499 in Dubai and Qatar",
    work: DOHA,
    more: [{ href: "/website-development-cost-in-india", name: "Work out your website price" }, { href: "/hotel-website-design", name: "Websites for hotels" }],
  },
  "ecommerce-development": {
    title: "Online stores people can trust",
    text: "Clear photos, honest details, online payment and delivery, all set up and tested. We build on Shopify or a custom store, whichever suits your products.",
    price: "From ₹35,000 in India and AED 4,999 in Dubai and Qatar",
    work: RUDRA,
  },
  "app-development": { title: "Mobile apps for Android and iPhone", price: `From ${APP_PRICE.india} in India and ${APP_PRICE.gulf} in Dubai and Qatar`, work: WAFEEQ },
  "ui-ux-design": { title: "Design for apps and websites", work: WAFEEQ },
  "software-development": { title: "Software made for the way you work", work: SOLBIT },
  "crm-solutions": {
    title: "A CRM so no enquiry is forgotten",
    text: "Most businesses can start with Sidpin CRM, our own app for enquiries, bookings, bills and follow-ups. If you need something it does not do, we build it for you.",
    price: `Sidpin CRM is free to start, then from ₹999 a month. A custom CRM starts at ${CUSTOM_CRM_PRICE.india}`,
    work: SOLBIT,
  },
  "social-media-management": {
    title: "Your social media, planned and posted every month",
    text: "We plan the month, film or design what is needed, write the captions, post on time and answer simple questions. You see the full plan and approve it first.",
    price: "₹49,999 a month with one shoot day, 8 reels, 4 photo posts, ads and Sidpin CRM. Smaller plans are quoted after a call",
  },
  "social-media-marketing": {
    title: "Facebook and Instagram ads that bring enquiries",
    text: "We make the ads, choose who sees them, watch the cost every week and stop what does not work. The ad account is yours and you pay Meta directly.",
    price: "₹18,000 a month, plus your ad budget",
    work: RUDRA,
  },
  ppc: {
    title: "Google ads for people already searching",
    text: "When someone searches for what you sell, you can be there. We choose the searches, write the ads, track calls and forms, and show you the cost of every enquiry.",
    price: "₹18,000 a month, plus your ad budget",
  },
  seo: {
    title: "Get found on Google Search and Maps",
    text: "We fix the listing, the website and the words on it, then keep working every month. It is slow, steady work, and we show you where you stand each month, good or bad.",
  },
  "video-production": {
    title: "Films for brands, products and places",
    text: "We plan, shoot and edit films for hotels, shops, schools, factories and new products. You get the main film and short versions for Instagram and WhatsApp.",
    price: "Hotel films from ₹18,000. Other films are quoted after a call",
    work: RAGA,
  },
  "video-editing": {
    title: "Send us the footage. We finish the film.",
    text: "Phone clips or camera files, we cut them, clean the sound, match the colour and add captions, for reels, YouTube or your website.",
    work: YOGI_FILM,
  },
  "graphic-designing": {
    title: "Logos, posts, menus and packaging",
    text: "Design that looks like one brand everywhere, on the phone, on paper and on the shop wall.",
    work: YOGI_POSTER,
  },
  "marketing-automation": {
    title: "Follow-up that happens on time, by itself",
    text: "Most sales are lost quietly, because nobody wrote back. We set up reminders and messages that go out on time and stop as soon as the customer replies.",
  },
  "ai-chatbot": {
    title: "A chat assistant that answers when you cannot",
    text: "It replies on WhatsApp or your website from a list of facts you approve, takes the details and hands over to you.",
    work: SOLBIT,
  },
};

