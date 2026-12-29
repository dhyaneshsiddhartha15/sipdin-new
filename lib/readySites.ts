/**
 * Ready-made website designs, one for each kind of business. People change them in the website builder.
 *
 * Prices were set on 29 December 2026. ₹2,499 works because the customer fills in the website and we do almost nothing.
 * When we fill it in, it is ₹6,999, and the limits (5 pages, 40 photos, two rounds of changes) belong to that price.
 * Change numbers here only.
 */

import { rupees } from "./money";

export const READY = {
  own: 2499,
  ownYear: 1499,
  full: 6999,
  fullYear: 2999,
  wordpress: 9999,
  shopify: 14999,
};

export type DesignKey = "stay" | "cafe" | "yoga" | "gym" | "travel" | "ngo" | "shop" | "clinic";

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

/** What a sample needs: its name, its picture and the page about it. */
export type Sample = Pick<Niche, "key" | "path" | "name" | "yours" | "photo" | "photoAlt">;

const from = rupees(READY.own);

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
      description: `See a finished hotel or homestay website with your own name on it. Rooms, prices, photos and enquiries on your WhatsApp. From ${from}.`,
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
      description: `See a finished cafe or restaurant website with your own name on it. Menu, prices, hours, map, WhatsApp orders and a QR code. From ${from}.`,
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
    faq: [{ q: "Can people order and pay on it?", a: "They put dishes in a basket and send you one order on WhatsApp. You can show your UPI code there. Card payment with a receipt needs a server, and we can add it." }],
  },
  {
    key: "yoga",
    path: "/yoga-website-design",
    name: "Yoga schools and studios",
    yours: "Your Yoga School",
    photo: "1721544608294-fb8a28f1d832",
    photoAlt: "The Ganga at Rishikesh with hills in evening light",
    seo: {
      title: `Yoga Website Design for Schools & Studios from ${from}`,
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
      description: `See a finished gym website with your own name on it. Fees, batches, trainers, photos and trial bookings on your WhatsApp. From ${from}.`,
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
      title: `Travel Website Design from ${from}, See Yours Now`,
      description: `See a finished tour and travel website with your own name on it. Trips with days and prices, day-by-day plans and WhatsApp enquiries. From ${from}.`,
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
  {
    key: "shop",
    path: "/shop-website-design",
    name: "Shops and makers",
    yours: "Your Shop",
    photo: "1577576223085-3eb295cd414f",
    photoAlt: "Handmade cups and bowls on a pink table",
    seo: {
      title: `Small Shop Website Design from ${from}, with WhatsApp Orders`,
      description: `See a finished shop website with your own name on it. Products with prices, a basket, orders on WhatsApp and payment by UPI. From ${from}.`,
    },
    title: "A shop website that takes the order on WhatsApp",
    intro: `For a boutique, a bakery, a pottery studio or a gift shop. People fill a basket, and you get one message with everything in it. Type your shop's name and see it. From ${from}.`,
    reasons: {
      title: "What a buyer wants before ordering",
      rows: [
        { title: "The price, on the photo", text: "When the price is missing, most people don't ask. They scroll on." },
        { title: "Close photos", text: "The size, the back, the colour in daylight. Three honest photos do more than a long text." },
        { title: "How it reaches them", text: "Delivery time, delivery cost, and what happens if it breaks." },
        { title: "An easy way to pay", text: "Your UPI code with the order. They pay you directly, and nobody keeps a part of it." },
      ],
    },
    work: [["case-studies", "rishikesh-pottery-studio-brand"], ["case-studies", "camera-market-dehradun-photography-e-commerce"], ["case-studies", "rudradharma-spiritual-ecommerce"]],
    workTitle: "Shops and makers we work for",
    bigger: ["Card payment with an automatic receipt", "More than 50 products, with stock", "Courier labels and tracking", "Discount codes and customer accounts"],
    also: { text: "Many products, or payment by card? Then a Shopify store is the better choice.", label: "See online stores", href: "/services/ecommerce-development" },
    faq: [{ q: "Can people pay on it?", a: "By UPI, with your own QR code. The money goes straight to you. Card payment and automatic receipts need an online store." }],
  },
  {
    key: "clinic",
    path: "/clinic-website-design",
    name: "Clinics and doctors",
    yours: "Your Clinic",
    photo: "1758691463000-08b98131daf3",
    photoAlt: "A doctor explaining something on a tablet",
    seo: {
      title: `Clinic & Doctor Website Design from ${from} | Sidpin Digital`,
      description: `See a finished clinic website with your own name on it. Doctors, timings, services with prices and appointments on WhatsApp. From ${from}.`,
    },
    title: "A clinic website that answers before the phone rings",
    intro: `When does the doctor sit? What does a visit cost? Where do I park? Put it on one page and your reception gets quieter. Type your clinic's name and see it. From ${from}.`,
    reasons: {
      title: "What a patient looks for",
      rows: [
        { title: "Who the doctor is", text: "Degrees, registration number, languages and a real photo. People choose a person, not a building." },
        { title: "Days and hours", text: "For each doctor, so nobody comes on the wrong day." },
        { title: "The cost of a visit", text: "A clear number for the first visit takes away the biggest worry." },
        { title: "An appointment in one tap", text: "The day, the time and the name are already written in the message." },
      ],
    },
    work: [["case-studies", "ag-fitness-gym-website"], ["case-studies", "wafeeq-inclusive-digital-learning"], ["case-studies", "ritm-hospitality-institute-website"]],
    workTitle: "Local businesses and services we built for",
    bigger: ["Live appointment slots", "Patient login and reports", "Online payment for a visit", "Several branches or departments"],
    faq: [{ q: "What may a doctor not put on a website?", a: "Medical councils in India have rules about advertising. Promises of a cure, before and after photos and patient reviews can be a problem. Please check with your council. The design works without them." }, { q: "Is patient information safe?", a: "The website stores nothing. The appointment request goes to your WhatsApp. Ask patients not to send reports or medical details in the form." }],
  },
];

/** NGOs have a page of their own, with a different offer. */
const NGO: Sample = { key: "ngo", path: "/ngo-website-design", name: "NGOs and shelters", yours: "Your NGO", photo: "1658337921250-10578c1372fa", photoAlt: "A happy dog in front of a yellow wall" };

export const getNiche = (key: string) => NICHES.find((niche) => niche.key === key);
export const SAMPLES: Sample[] = [...NICHES, NGO];
export const getSample = (key: string) => SAMPLES.find((sample) => sample.key === key);

/** Questions every owner asks, whatever the business. */
export const READY_FAQ: { q: string; a: string }[] = [
  { q: "How much can I change?", a: "Everything: text, photos, prices, colours, letters, the order of the sections and the pages. You click on it and write. Looking and trying costs nothing." },
  { q: "What do I get for the money?", a: `For ${rupees(READY.own)} you download the website you made, as clean code for any hosting and as a WordPress theme. Or we host it for the first year, and then it is ${rupees(READY.ownYear)} a year. If we fill it in for you, it is ${rupees(READY.full)}, with a .in address.` },
  { q: "Will other businesses have the same design?", a: "They can start from the same one. Your photos, colours, prices and words make it yours. If nobody else may have it, choose the website made only for you." },
  { q: "Will it come first on Google?", a: "Not by itself, and nobody can promise that. People who search your name should find it, and it gives your Google listing a proper page. To be found by people who don't know you yet, a website needs more pages and monthly work." },
  { q: "Can I change a price or a photo later?", a: "Yes. In the builder, and then you download it again. In WordPress, on your own dashboard. If we host it, send it to us on WhatsApp: four small changes a year are included." },
  { q: "I already have a website. Can I use this design?", a: "On WordPress, yes: it installs as a new theme, and your old pages stay. On other platforms, send us the link and we tell you what is possible." },
];
