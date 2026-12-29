/**
 * The selling half of every case study: what the client's customers ask and what answers them now,
 * and what a reader would pay, wait and do first to get something similar.
 * Only what the work really does. No results without proof.
 */

import type { CaseStudy, WorkGroup } from "./caseStudies";
import { rupees } from "./money";
import { READY } from "./readySites";
import { planPrice } from "./servicePrices";

type Answers = NonNullable<CaseStudy["answers"]>;

export const ANSWERS: Record<string, Answers> = {
  "panchbhoot-yatra-travel-website": {
    title: "What pilgrims ask, and what answers now",
    rows: [
      { ask: "How many days, and what will it cost?", answer: "The trip planner shows the route, the days and a starting price while they choose. They don't have to call for it." },
      { ask: "Is the temple open on my dates?", answer: "A live board has the opening dates and the weather in the mountains." },
      { ask: "I wrote last week. Who is calling me?", answer: "Every plan, booking and question is in one list, so the team can see who is waiting." },
    ],
  },
  "dohabus-qatar-tourism-platform": {
    title: "What visitors to Doha ask, and what answers now",
    rows: [
      { ask: "Which tours do you have?", answer: "All seven kinds of tours and transport are on one website, sorted clearly." },
      { ask: "Can I book now, from my phone?", answer: "Yes. They pick the tour, see the price and book it, without a call and without a travel portal in between." },
      { ask: "I only want a desert safari.", answer: "Every tour has its own page, so a person who searches for that tour can land on it." },
    ],
  },
  "raga-rishikesh": {
    title: "What a guest wonders, and what answers now",
    rows: [
      { ask: "What is it like to be there?", answer: "The film shows the river, the mornings and the walk down to the water." },
      { ask: "Why this place and not another one?", answer: "Each reel gives one reason to stay, not all of them at once." },
      { ask: "Is this the same place I saw on Instagram?", answer: "The colours, the words and the pace are the same everywhere, so guests recognise it." },
    ],
  },
  "ritm-hospitality-institute-website": {
    title: "What students and parents ask, and what answers now",
    rows: [
      { ask: "Which course is right for me?", answer: "All six courses are shown in the same order: how long, who can join, where it can lead." },
      { ask: "My parents don't read English.", answer: "One tap changes the whole page to Hindi." },
      { ask: "Whom do I ask?", answer: "A call or a WhatsApp message is one tap away, wherever they are on the page." },
    ],
  },
  "himalayan-yogi": {
    title: "What a new viewer asks, and what answers now",
    rows: [
      { ask: "Who is he?", answer: "The longer films let people sit with him beside the Ganga and listen." },
      { ask: "What does he teach?", answer: "One thought in each reel, so a person who has a minute takes something with them." },
      { ask: "How do I hear about the next talk?", answer: "Posters for talks and initiations share one quiet style, so people know at once whose they are." },
    ],
  },
  "akhil-bhartiya-shri-shyam-akhada-parishad": {
    title: "What devotees ask, and what answers now",
    rows: [
      { ask: "Where are the ashrams?", answer: "All five have their own place on the website, with the location and an introduction." },
      { ask: "What does the trust do?", answer: "Langar, care for cows, education and health are each shown clearly." },
      { ask: "Who is Khatu Shyam Baba?", answer: "His story is told in simple words, for people who hear it for the first time." },
    ],
  },
  "ag-fitness-gym-website": {
    title: "What people ask before joining, and what answers now",
    rows: [
      { ask: "What does it look like inside?", answer: "Programs, facilities and a tour of the gym are on the website, so the first visit feels familiar." },
      { ask: "Can I try it first?", answer: "It is the first thing on the screen: book a free trial." },
      { ask: "Whom do I ask?", answer: "The WhatsApp button opens a chat with the gym." },
    ],
  },
  "panchbhoot-yog": {
    title: "What a new follower asks, and what answers now",
    rows: [
      { ask: "What are the five elements?", answer: "Each post explains one of them, in words a beginner understands." },
      { ask: "Where do I start?", answer: "Short practices in the reels can be followed at home." },
      { ask: "Is this page still active?", answer: "Posts are planned ahead, so they also appear in busy weeks." },
    ],
  },
  "hith-yoga": {
    title: "What a new follower asks, and what answers now",
    rows: [
      { ask: "Is this for beginners?", answer: "The captions use simple words that a beginner can follow." },
      { ask: "What will I learn?", answer: "Every reel teaches one posture or one breath." },
      { ask: "How do I join a class?", answer: "The posts say it clearly, so an interested person knows the next step." },
    ],
  },
  "rudradharma-spiritual-ecommerce": {
    title: "What buyers and the owner ask, and what answers now",
    rows: [
      { ask: "Which bead will I receive?", answer: "The one in the photos. Every bead is shown from two or three sides, with its real size and weight." },
      { ask: "Which one is for me?", answer: "Each product page explains the bead in simple words." },
      { ask: "Do the ads earn their money?", answer: "The owner can see it: each enquiry and order is tracked back to the ad." },
    ],
  },
  "camera-market-dehradun-photography-e-commerce": {
    title: "What photographers ask, and what answers now",
    rows: [
      { ask: "Do you have it, and what does it cost?", answer: "Photos, price and stock are on every product page, also at night when the shop is closed." },
      { ask: "Is it good for what I shoot?", answer: "Each page says what the product is good for." },
      { ask: "Can I get a better camera for less?", answer: "Used equipment has a separate place in the store." },
    ],
  },
  "trimurti-photography-wedding-website": {
    title: "What couples ask, and what answers now",
    rows: [
      { ask: "Do you shoot the way we like?", answer: "Couples tap a heart on the photos they love. The studio knows their taste before the first call." },
      { ask: "We live abroad. When can we talk?", answer: "They pick a time where they live, and the website shows the same time in India." },
      { ask: "What does a whole wedding look like?", answer: "Full stories of real weddings, with their films, not only the best single photos." },
    ],
  },
  "rishikesh-pottery-studio-brand": {
    title: "What the studio asked, and what answers now",
    rows: [
      { ask: "Do we need a new logo?", answer: "No. People knew the round terracotta logo, so we kept it and built around it." },
      { ask: "How do we keep everything in one look?", answer: "One guide holds the colours, the fonts and the photo style. Anyone can follow it." },
      { ask: "How do people hear about a workshop?", answer: "Posters, posts and highlights are ready in the same warm look." },
    ],
  },
  "dharohar-dhaagon-ki-brand-identity": {
    title: "What the boutique asked, and what answers now",
    rows: [
      { ask: "Will it still read on a small label?", answer: "We tested it on labels, bags and the shop sign before we finished it." },
      { ask: "Does it look like us?", answer: "The first letter of the name, a needle, a thread and a fold of cloth are all in the mark." },
      { ask: "How long will it take?", answer: "One week from the first talk to the final files, with two rounds of changes." },
    ],
  },
  "anvi-partners-landing-page": {
    title: "What a visitor asks, and what answers now",
    rows: [
      { ask: "What do you do?", answer: "It is the first thing on the page." },
      { ask: "Have you done it before?", answer: "Past work comes before the form, not after it." },
      { ask: "What do I do next?", answer: "Every button leads to one small step: a free 15-minute check." },
    ],
  },
  "cro-fragrance-beauty-retailer": {
    title: "What shoppers ask, and what answers now",
    rows: [
      { ask: "What does it cost?", answer: "The price range and the discount show on the list, before they open a product." },
      { ask: "Which size do I need?", answer: "Size, price and options can be compared without leaving the list." },
      { ask: "How do I get free delivery?", answer: "The cart shows small items that complete it." },
    ],
  },
  "wafeeq-inclusive-digital-learning": {
    title: "What learners and companies ask, and what answers now",
    rows: [
      { ask: "Is my sign right?", answer: "They make the sign in front of the camera and get a score. The video never leaves their device." },
      { ask: "Is this certificate real?", answer: "Each one has its own link and QR code, so an employer can check it." },
      { ask: "How does our company pay?", answer: "With a proper invoice in English or Arabic and a payment link. No account needed." },
    ],
  },
  "solbit-crm-ai-business-os": {
    title: "What an owner asks every morning, and what answers now",
    rows: [
      { ask: "Who wrote to us?", answer: "WhatsApp, Instagram, Messenger, email and website chat are in one list." },
      { ask: "Whom do we call first?", answer: "Each lead has a score, so the team starts with the right one." },
      { ask: "Did anyone follow up?", answer: "Reminders and next steps start on their own." },
    ],
  },
};

export type Start = { price: string; time: string; first: string };

const CHECK = "Send us your website or Instagram on WhatsApp. We tell you what is missing. That check is free.";
const website = `A website made for you is ${planPrice("website", 1)} for up to 15 pages. Ready-made ones start at ${rupees(READY.own)}.`;

/** By service, for a reader who wants something similar. */
const START: Record<string, Start> = {
  "/services/web-development": { price: website, time: "2 to 4 weeks for most websites. One you make in our builder can be ready the same day.", first: CHECK },
  "/ngo-website-design": { price: `A website starts at ${planPrice("website", 0)}. Run from the app like this one, it is priced after we talk.`, time: "You get the date in writing before we start.", first: CHECK },
  "/services/ecommerce-development": { price: `An online store is ${planPrice("ecommerce", 0)} with up to 50 products.`, time: "You get the opening date in writing before we start.", first: "Send us five product photos and your prices on WhatsApp. We tell you which plan fits." },
  "/services/app-development": { price: `An app starts at ${planPrice("app", 0)}. A platform of this size is priced after we talk.`, time: "The smallest app takes 6 to 8 weeks.", first: "Tell us in two lines who will use it and what they should be able to do." },
  "/services/crm-solutions": { price: `Sidpin CRM, our own app, is free to start. One built only for you starts at ${planPrice("crm", 0)}.`, time: "Sidpin CRM works today. A custom one takes from 6 to 8 weeks.", first: "Tell us where your enquiries come from now, and where they get lost." },
  "/services/video-production": { price: "Hotel and homestay films start at ₹18,000, and three cafe reels cost ₹6,999. Other films are priced from your idea.", time: "2 to 4 weeks from the idea to the finished film. Reels are quicker.", first: "Send us the name of your place and one video you like." },
  "/services/social-media-management": { price: "It depends on how many posts, reels and shoots you need. You get one monthly amount in writing.", time: "We plan the first month with you, then start.", first: CHECK },
  "/services/graphic-designing": { price: "It depends on what you need made. You get the amount in writing first.", time: "The Dharohar logo took one week from the first talk to the final files.", first: "Send us your logo, or your name if you don't have one yet." },
};

/** Work that is bigger than a standard plan says so. */
const SPECIAL: Record<string, Partial<Start>> = {
  "panchbhoot-yatra-travel-website": { price: `A travel website made for you starts at ${planPrice("website", 1)}, and a ready-made one at ${rupees(READY.own)}. A trip planner and customer login like these are priced after we talk.`, time: "Most websites take 2 to 4 weeks. One with a planner or bookings takes longer." },
  "dohabus-qatar-tourism-platform": { price: `A travel website made for you starts at ${planPrice("website", 1)}, and a ready-made one at ${rupees(READY.own)}. Online booking like this is priced after we talk.`, time: "Most websites take 2 to 4 weeks. One with bookings takes longer." },
};

const OFFER: Record<WorkGroup, { title: string; text: string }> = {
  travel: { title: "Do you run a hotel or a travel company?", text: "Send us your website or Instagram. We look at it the way a guest would and tell you what is missing. That check is free." },
  faith: { title: "Do you teach, or run a trust or a studio?", text: "Send us your website or Instagram. We look at it the way a new visitor would and tell you what is missing. That check is free." },
  shops: { title: "Do you run a shop or a studio?", text: "Send us your website or Instagram. We look at it the way a buyer would and tell you what is missing. That check is free." },
  software: { title: "Is your team's work spread over too many places?", text: "Tell us how it works today. We show you the simplest way to put it in one place. The first talk is free." },
};

const CHECK_OFFER = (who: string) => `Send us your website or Instagram. We look at it the way ${who} would and tell you what is missing. That check is free.`;

/** A closer question and the matching ready-made design, where we have one. */
const CLOSER: Record<string, { title: string; text: string; design?: { label: string; href: string } }> = {
  "ag-fitness-gym-website": { title: "Do you run a gym?", text: CHECK_OFFER("a new member"), design: { label: "See your gym's name on a website", href: "/gym-website-design" } },
  "panchbhoot-yatra-travel-website": { title: "Do you run a travel company?", text: CHECK_OFFER("a traveller"), design: { label: "See your company's name on a travel website", href: "/travel-website-design" } },
  "dohabus-qatar-tourism-platform": { title: "Do you sell tours?", text: CHECK_OFFER("a visitor"), design: { label: "See your company's name on a travel website", href: "/travel-website-design" } },
  "raga-rishikesh": { title: "Do you run a hotel, a homestay or a resort?", text: CHECK_OFFER("a guest"), design: { label: "See your hotel's name on a website", href: "/hotel-website-design" } },
  "ritm-hospitality-institute-website": { title: "Do you run an institute or a school?", text: CHECK_OFFER("a parent") },
  "himalayan-yogi": { title: "Do you teach yoga or lead a community?", text: CHECK_OFFER("a new student"), design: { label: "See your school's name on a yoga website", href: "/yoga-website-design" } },
  "panchbhoot-yog": { title: "Do you teach yoga?", text: CHECK_OFFER("a new student"), design: { label: "See your school's name on a yoga website", href: "/yoga-website-design" } },
  "hith-yoga": { title: "Do you run a yoga studio?", text: CHECK_OFFER("a new student"), design: { label: "See your studio's name on a yoga website", href: "/yoga-website-design" } },
  "akhil-bhartiya-shri-shyam-akhada-parishad": { title: "Do you run a trust, a temple or an ashram?", text: CHECK_OFFER("a devotee"), design: { label: "Websites for trusts and NGOs", href: "/ngo-website-design" } },
  "trimurti-photography-wedding-website": { title: "Are you a photographer?", text: CHECK_OFFER("a couple") },
  "rudradharma-spiritual-ecommerce": { title: "Do you want to sell your products online?", text: CHECK_OFFER("a buyer"), design: { label: "See your shop's name on a website", href: "/shop-website-design" } },
  "camera-market-dehradun-photography-e-commerce": { title: "Is your shop only open in the day?", text: CHECK_OFFER("a buyer"), design: { label: "See your shop's name on a website", href: "/shop-website-design" } },
};

export const designFor = (study: CaseStudy) => CLOSER[study.slug]?.design;
export const answersFor = (study: CaseStudy) => study.answers ?? ANSWERS[study.slug];
export const startFor = (study: CaseStudy): Start | undefined => START[study.service.href] && { ...START[study.service.href], ...SPECIAL[study.slug] };
export const offerFor = (study: CaseStudy) => study.offer ?? CLOSER[study.slug] ?? OFFER[study.group];
