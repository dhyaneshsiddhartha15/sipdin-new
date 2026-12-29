/**
 * Ready-made websites: one finished design per kind of business, sold at a fixed price.
 *
 * Prices were set on 29 December 2026. The one-page price only works if a website takes us under two hours,
 * so the limits (one page, 12 photos, one round of changes) belong to the price. Change numbers here only.
 */

import { rupees } from "./money";

export const READY = {
  onePage: 2499,
  onePageYear: 1499,
  full: 6999,
  fullYear: 2999,
  wordpress: 9999,
  shopify: 14999,
};

export type DesignKey = "stay" | "cafe" | "yoga" | "gym" | "travel";

export type Niche = {
  key: DesignKey;
  path: string;
  /** Name in menus and lists. */
  name: string;
  /** What the owner calls the business, for "Your hotel". */
  yours: string;
  photo: string;
  photoAlt: string;
  seo: { title: string; description: string };
  title: string;
  intro: string;
  reasons: { title: string; rows: { title: string; text: string }[] };
  /** Case studies in this line of work: [base, slug]. */
  work: ["case-studies" | "recent-work", string][];
  workTitle: string;
  bigger: string[];
  also?: { text: string; label: string; href: string };
  faq?: { q: string; a: string }[];
};

const from = rupees(READY.onePage);

export const NICHES: Niche[] = [
  {
    key: "stay",
    path: "/hotel-website-design",
    name: "Hotels and homestays",
    yours: "Your Homestay",
    photo: "1786384618389-0be60f14d73b",
    photoAlt: "A small mountain house with clouds behind it",
    seo: {
      title: `Hotel & Homestay Website Design from ${from} | Sidpin Digital`,
      description: `See a finished hotel or homestay website with your own name on it. Rooms, prices, photos and enquiries on your WhatsApp. Ready-made from ${from}, or made only for you.`,
    },
    title: "A hotel website that brings the guest to you",
    intro: `Booking sites keep a part of every booking. A guest who finds your own website writes to you directly. Pick this design, type your name and see it. From ${from}.`,
    reasons: {
      title: "What a guest checks before writing to you",
      rows: [
        { title: "The real room, with its price", text: "Big photos and the price for a night on the same screen, so nobody has to ask first." },
        { title: "What is included", text: "Breakfast, hot water, Wi-Fi, parking, check-in time. The questions you answer on the phone every day." },
        { title: "What a day there feels like", text: "The view, the food, the fire in the evening. This is what they remember after looking at the other hotels." },
        { title: "One tap to you", text: "Their dates and number of guests are already written in the WhatsApp message." },
      ],
    },
    work: [["recent-work", "raga-rishikesh"], ["case-studies", "ritm-hospitality-institute-website"], ["case-studies", "dohabus-qatar-tourism-platform"]],
    workTitle: "Our work in hotels and tourism",
    bigger: ["Many rooms, seasons and offers", "Online payment or live room booking", "A blog, so people find you on Google", "English and another language"],
    also: { text: "No good photos of your rooms? We film and photograph hotels and homestays from ₹18,000.", label: "See hotel shoots", href: "/hotel-video-production-rishikesh" },
  },
  {
    key: "cafe",
    path: "/cafe-website-design",
    name: "Cafes and restaurants",
    yours: "Your Cafe",
    photo: "1633944241961-e511ab23455f",
    photoAlt: "The bright front room of a cafe with plants on the counter",
    seo: {
      title: `Cafe & Restaurant Website Design from ${from} | Sidpin Digital`,
      description: `See a finished cafe or restaurant website with your own name on it. Menu with prices, opening hours, map, WhatsApp orders and a QR code for your tables. From ${from}.`,
    },
    title: "A cafe website with the menu one tap away",
    intro: `Hungry people want three things: the menu, the prices and the way there. Type your cafe's name and see it on a finished design. From ${from}, with a QR code for your tables.`,
    reasons: {
      title: "What hungry people look for",
      rows: [
        { title: "The menu, as text", text: "Not a photo of a printed card. People can read it on a phone, and Google can read it too." },
        { title: "Are you open now?", text: "Your hours are at the top, so nobody drives to a closed door." },
        { title: "The way there", text: "A tap opens Google Maps with your door already set." },
        { title: "The same menu on your tables", text: "We make a QR code. Change a price once and every table has the new one." },
      ],
    },
    work: [["recent-work", "raga-rishikesh"], ["case-studies", "rishikesh-pottery-studio-brand"], ["case-studies", "camera-market-dehradun-photography-e-commerce"]],
    workTitle: "Local businesses we work for",
    bigger: ["Online orders with payment", "More than one branch", "Table booking with times", "A blog and work for Google"],
    also: { text: "Need photos and reels of the food first? One visit, 3 finished reels, ₹6,999.", label: "See the Cafe Reel Pack", href: "/cafe-reels-rishikesh" },
    faq: [{ q: "Can people order and pay on it?", a: "On the ready-made design they order on WhatsApp and pay you as usual. If you want an online basket with payment, that is a bigger website and we give you a price." }],
  },
  {
    key: "yoga",
    path: "/yoga-website-design",
    name: "Yoga schools and studios",
    yours: "Your Yoga School",
    photo: "1721544608294-fb8a28f1d832",
    photoAlt: "The Ganga at Rishikesh with hills in evening light",
    seo: {
      title: `Yoga Website Design for Schools & Studios from ${from} | Sidpin Digital`,
      description: `See a finished yoga school website with your own name on it. Courses with dates and fees, the daily timetable, your teacher and WhatsApp enquiries. From ${from}.`,
    },
    title: "A yoga website that answers students before they write",
    intro: `Students abroad compare many schools before they write to one. The clear one has the best chance. Type your school's name and see it on a finished design. From ${from}.`,
    reasons: {
      title: "What a student needs before choosing",
      rows: [
        { title: "Dates and fees", text: "When the next course starts, how long it takes and what the fee covers." },
        { title: "The teacher", text: "Who will teach them, where that person learned and how a class feels." },
        { title: "One real day", text: "From the first class to dinner, so they can imagine being there." },
        { title: "An easy first step", text: "A question on WhatsApp, or one morning class, before they decide on a month." },
      ],
    },
    work: [["recent-work", "himalayan-yogi"], ["recent-work", "raga-rishikesh"], ["case-studies", "akhil-bhartiya-shri-shyam-akhada-parishad"]],
    workTitle: "Our work in yoga and faith",
    bigger: ["Course booking with advance payment", "Pages for each course and teacher", "A blog, so students abroad find you", "Several languages"],
    also: { text: "Students believe what they see. We film teachers, classes and places in Rishikesh.", label: "See our films", href: "/services/video-production" },
  },
  {
    key: "gym",
    path: "/gym-website-design",
    name: "Gyms and fitness studios",
    yours: "Your Gym",
    photo: "1541534741688-6078c6bfb5c5",
    photoAlt: "A woman lifting a barbell above her head, seen from behind",
    seo: {
      title: `Gym Website Design from ${from}, See Yours Now | Sidpin Digital`,
      description: `See a finished gym website with your own name on it. Fees, batches, trainers, photos and trial bookings on your WhatsApp. Ready-made from ${from}.`,
    },
    title: "A gym website that shows the fees first",
    intro: `People compare a few gyms and join one. When the fees are missing, they may just call the next one. Type your gym's name and see it on a finished design. From ${from}.`,
    reasons: {
      title: "What people want to know before joining",
      rows: [
        { title: "The fees", text: "One month, three months, a year. Clear numbers bring people who are ready to pay." },
        { title: "The batches", text: "Morning, evening, and the women's batch with its time." },
        { title: "The floor and the trainers", text: "Real photos of the machines and of the person who will help them." },
        { title: "A small first step", text: "A trial day, asked for on WhatsApp in one tap." },
      ],
    },
    work: [["case-studies", "ag-fitness-gym-website"], ["recent-work", "himalayan-yogi"], ["case-studies", "trimurti-photography-wedding-website"]],
    workTitle: "A gym we built for, and more",
    bigger: ["Members log in and see their dates", "Online fee payment", "More than one branch", "A blog and work for Google"],
    also: { text: "Fees, renewals and attendance can run in Sidpin CRM, our own app. It is free to start.", label: "See the CRM", href: "/services/crm-solutions" },
  },
  {
    key: "travel",
    path: "/travel-website-design",
    name: "Tour and travel companies",
    yours: "Your Travels",
    photo: "1580248363369-c93af5a65315",
    photoAlt: "A green Himalayan valley with snow peaks",
    seo: {
      title: `Travel Website Design from ${from}, See Yours Now | Sidpin Digital`,
      description: `See a finished tour and travel website with your own name on it. Trips with days and prices, day-by-day plans and WhatsApp enquiries. Ready-made from ${from}.`,
    },
    title: "A travel website that sells the trip before the call",
    intro: `When the days, the price and the plan are on the page, people call to book and not to ask. Type your company's name and see it on a finished design. From ${from}.`,
    reasons: {
      title: "What a traveller checks before paying an advance",
      rows: [
        { title: "Days and price together", text: "Every trip shows how long it takes and what one person pays." },
        { title: "What is included, and what is not", text: "Car, stay, food and guide on one side. Extras on the other, so there is no argument later." },
        { title: "The plan, day by day", text: "Where they sleep each night and how far they walk." },
        { title: "Who you are", text: "Your address, registration number and phone. People send an advance to a company, not to a poster." },
      ],
    },
    work: [["case-studies", "panchbhoot-yatra-travel-website"], ["case-studies", "dohabus-qatar-tourism-platform"], ["recent-work", "raga-rishikesh"]],
    workTitle: "Travel companies we built for",
    bigger: ["More than ten trips, with search", "Online advance payment", "Customer login and trip papers", "Work for Google, trip by trip"],
    also: { text: "A company in Doha sells its tours on a website we made, with online booking.", label: "Read that story", href: "/case-studies/dohabus-qatar-tourism-platform" },
  },
];

export const getNiche = (key: string) => NICHES.find((niche) => niche.key === key);

/** Questions every owner asks, whatever the business. */
export const READY_FAQ: { q: string; a: string }[] = [
  { q: "What do I pay next year?", a: `${rupees(READY.onePageYear)} for the one-page website and ${rupees(READY.fullYear)} for the full one, with its .in address. That covers hosting, security and small changes. If you stop, the website goes offline. Your web address, text and photos stay yours.` },
  { q: "Is the web address mine?", a: "Yes. It is registered in your name. The full website includes a .in address for the first year. With the one-page website you can start on a free address, or connect one that you buy." },
  { q: "Will other businesses have the same design?", a: "They can choose the same layout. Your photos, colours, prices and words make it yours. If nobody else may have it, choose the website made only for you." },
  { q: "Will it come first on Google?", a: "Not by itself, and nobody can promise that. People who search your name should find it, and it gives your Google listing a proper page. To be found by people who don't know you yet, a website needs more pages and monthly work." },
  { q: "Can I change a price or a photo later?", a: "Send it to us on WhatsApp. Four small changes a year are included. If you want to change things yourself, choose the WordPress version." },
  { q: "I already have a website. Can I use this design?", a: "Yes, in most cases. Send us the link. We tell you if your platform allows it and what it costs." },
];
