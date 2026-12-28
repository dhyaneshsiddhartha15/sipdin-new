/**
 * "Our Recent Work" — social-media campaign case studies shown as a poster
 * gallery on the homepage, each linking to a detailed campaign page.
 * Content is based on real Sidpin client Instagram pages.
 */

import { CLIENTS, type ClientCard } from "./clients";
import { HIMALAYAN_YOGI_FILMS, RAGA_FILMS, type Film } from "./films";

export type RecentWork = {
  slug: string;
  brand: string;
  industry: string;
  platforms: string[]; // what we worked on
  intro: string;
  handle?: string; // @handle
  instagramUrl?: string;
  websiteUrl?: string;
  duration?: string; // only for a campaign with an end
  /** Our work, one point for each part. */
  did?: { title: string; text: string }[];
  /** Main picture of the page. */
  picture?: { src: string; alt: string };
  /** Only the client's own words, with their permission. */
  clientQuote?: { text: string; name: string; role: string };
  logo?: string;
  /** YouTube uploads-playlist id ("UU…") — embeds the channel's latest videos. */
  youtubeUploadsId?: string;
  /** YouTube channel URL (human-facing link). */
  youtubeUrl?: string;
  /** Films we made. They are shown in place of the channel's own uploads. */
  films?: Film[];
  /** Real poster / creative artwork paths for the "Our Creative Work" gallery. */
  posters?: string[];
  category?: string; // shown on the poster card
  productLine?: string; // small tagline on the poster card
  accent?: string;
  gradient?: [string, string];
};

const picture = ({ image, alt }: ClientCard) => ({ src: image, alt });

const RECENT_WORK: RecentWork[] = [
  {
    slug: "himalayan-yogi",
    brand: "A Himalayan Yogi",
    handle: "@ahimalayanyogi",
    instagramUrl: "https://www.instagram.com/ahimalayanyogi",
    category: "WELLNESS",
    logo: "/work/himalayan-yogi.jpg",
    industry: "Yoga & Spirituality",
    platforms: ["Films", "Reels", "Posters"],
    intro:
      "Films, reels and posters for a spiritual teacher in Rishikesh, made around his talks, his walks and his retreats. One of the posters is for an event in London.",
    productLine: "Authentic Himalayan yoga & meditation.",
    accent: "#68D391",
    gradient: ["#173a2c", "#0b1a13"],
    clientQuote: {
      text: "Their creativity, strategy, and consistency helped me reach people across the world. My presence has never been stronger.",
      name: "A Himalayan Yogi",
      role: "Yoga Teacher",
    },
    youtubeUploadsId: "UUVItwzgfjYiKipWtTZWzIrA",
    youtubeUrl: "https://youtube.com/@advaityogbhushan",
    films: HIMALAYAN_YOGI_FILMS,
    posters: ["/poster/himalay-yogi.jpeg", "/poster/omkara.jpeg"],
  },
  {
    slug: "ag-fitness",
    brand: "AG Fitness",
    industry: "Gym",
    platforms: ["Website", "Social media"],
    intro: "A dark, strong website for a gym, with one clear thing to do on the first screen: book a free trial.",
    picture: picture(CLIENTS.agFitness),
    did: [
      { title: "Website", text: "Programs, facilities, a tour and competitions, each one tap from the first screen. A visitor can book a free trial or open a WhatsApp chat straight away." },
      { title: "Social media", text: "We look after the gym's pages." },
    ],
  },
  {
    slug: "rishikesh-pottery-studio",
    brand: "Rishikesh Pottery Studio",
    industry: "Pottery classes and workshops",
    platforms: ["Brand guidelines", "Instagram", "Studio launch"],
    handle: "@rishikesh_pottery_studio",
    instagramUrl: "https://www.instagram.com/rishikesh_pottery_studio",
    intro: "A place in Tapovan to slow down and make something by hand. We help the studio look the same wherever people find it.",
    picture: picture(CLIENTS.potteryStudio),
    did: [
      { title: "Brand guidelines", text: "The studio kept its own logo. We set the colours, letters and photo style that go with it." },
      { title: "Instagram", text: "Posts, highlight icons and the words on the profile." },
      { title: "Studio launch", text: "Posters, a brochure for partners and a reel for the new studio in Upper Tapovan." },
    ],
  },
  {
    slug: "panchbhoot-yatra",
    brand: "Panchbhoot Yatra",
    industry: "Pilgrimage and travel",
    platforms: ["Website", "Google search", "Brand guidelines"],
    websiteUrl: "https://panchbhootyatra.com",
    handle: "@panchbhootyatra",
    instagramUrl: "https://www.instagram.com/panchbhootyatra",
    intro: "A travel website for Char Dham, Kumbh 2027 and the hills of Uttarakhand, with every kind of trip in one search.",
    picture: picture(CLIENTS.panchbhootYatra),
    did: [
      { title: "Website", text: "Yatras, hotels, taxis, bikes and helicopter trips in one search. Visitors choose the month and the number of people, then ask for a price or write on WhatsApp." },
      { title: "Google search", text: "Pages for each dham, each town and the Kumbh Mela, written for the questions pilgrims ask." },
      { title: "Brand guidelines", text: "Colours, letters and layouts built around the logo the company already had." },
    ],
  },
  {
    slug: "trimurti-photography",
    brand: "Trimurti Photography",
    industry: "Wedding photography and films",
    platforms: ["Logo", "Website", "Social media"],
    websiteUrl: "https://trimurti-photography.vercel.app",
    handle: "@trimurti._photography",
    instagramUrl: "https://www.instagram.com/trimurti._photography",
    intro: "A Haridwar studio that has photographed weddings since 2004. We gave it a new logo and a website as quiet and warm as its pictures.",
    picture: picture(CLIENTS.trimurti),
    did: [
      { title: "Logo", text: "English letters that hang from a line, the way Devanagari does, with a camera aperture inside them." },
      { title: "Website", text: "Wedding films, portraits and family stories. Couples abroad can book a call in their own time zone." },
      { title: "Social media", text: "Instagram, YouTube and the Google listing." },
    ],
  },
  {
    slug: "panchbhoot-yog",
    brand: "Panchbhoot Yog",
    handle: "@panchbhootyog",
    instagramUrl: "https://www.instagram.com/panchbhootyog",
    category: "YOGA",
    logo: "/work/panchbhoot-yog.jpg",
    industry: "Yoga & Wellness",
    duration: "90 Days",
    platforms: ["Instagram", "Facebook", "YouTube"],
    intro:
      "A storytelling-first campaign for a traditional yoga brand — rooting content in the five elements while making it feel current, shareable, and discoverable.",
    productLine: "Yoga rooted in the five elements of nature.",
    accent: "#B794F6",
    gradient: ["#2a1f45", "#140f24"],
    clientQuote: {
      text: "Sidpin captured the spirit of our practice and brought it to a whole new audience — beautifully and authentically.",
      name: "Akshat Trivedi",
      role: "Panchbhoot Yog",
    },
    youtubeUploadsId: "UUzA0JQQ-r73A4sy8IAvD9xA",
    youtubeUrl: "https://youtube.com/@panchbhootyog",
  },
  {
    slug: "camera-market-dehradun",
    brand: "Camera Market Dehradun",
    handle: "@cameramarketdehradun",
    instagramUrl: "https://www.instagram.com/cameramarketdehradun",
    category: "RETAIL",
    logo: "/work/camera-market-dehradun.jpg",
    industry: "Electronics Retail",
    duration: "90 Days",
    platforms: ["Instagram", "Facebook"],
    intro:
      "A product-led social campaign for a camera & electronics retailer — deal-driven reels and local targeting for photographers and filmmakers in and around Dehradun.",
    productLine: "Cameras, lenses & gear for every creator.",
    accent: "#FFB020",
    gradient: ["#3a2a12", "#1a1206"],
    clientQuote: {
      text: "Our reels started pulling real buyers into the store. The team knew exactly how to turn attention into sales.",
      name: "Camera Market Dehradun",
      role: "Electronics Retailer",
    },
    youtubeUploadsId: "UUlnrjq5nKx2GERP-LiNhLGw",
    youtubeUrl: "https://youtube.com/@cmd_studios",
  },
  {
    slug: "hith-yoga",
    brand: "Hith Yoga",
    handle: "@hithyoga",
    instagramUrl: "https://www.instagram.com/hithyoga",
    category: "YOGA",
    logo: "/work/hith-yoga.jpg",
    industry: "Yoga & Lifestyle",
    duration: "90 Days",
    platforms: ["Instagram", "Facebook", "YouTube"],
    intro:
      "A content-led campaign for a modern yoga studio — reels, education, and consistency for people who want yoga to be part of every day.",
    productLine: "Yoga for a stronger, calmer everyday.",
    accent: "#8BE9FD",
    gradient: ["#12303a", "#0a1620"],
    clientQuote: {
      text: "They understood our vision instantly and turned it into a calm, beautiful digital experience. Our bookings keep growing.",
      name: "Rohan Rawat",
      role: "Hith Yoga",
    },
  },
  {
    slug: "raga-rishikesh",
    brand: "Raga Rishikesh",
    handle: "@ragarishikesh",
    instagramUrl: "https://www.instagram.com/ragarishikesh",
    category: "WELLNESS",
    logo: "/work/raga-rishikesh.jpg",
    industry: "Wellness & Retreats",
    duration: "90 Days",
    platforms: ["Instagram", "Facebook", "YouTube"],
    intro:
      "A 90-day social media campaign for a Rishikesh wellness retreat built around the river, the rooms and the calm of the place.",
    productLine: "Wellness experiences on the banks of the Ganga.",
    accent: "#C6F24E",
    gradient: ["#1f3d2b", "#0c1a12"],
    clientQuote: {
      text: "Sidpin captured the calm and energy of our retreats perfectly. Our bookings and reach grew faster than we imagined.",
      name: "Raga Rishikesh",
      role: "Wellness Retreat",
    },
    youtubeUploadsId: "UUfOvNAZqsw3vMDVVrARhD4Q",
    youtubeUrl: "https://youtube.com/@ragarishikesh",
    films: RAGA_FILMS,
    posters: ["/poster/raga-rishkes.jpeg"],
  },
];

export function getAllRecentWork(): RecentWork[] {
  return RECENT_WORK;
}

export function getRecentWorkBySlug(slug: string): RecentWork | undefined {
  return RECENT_WORK.find((w) => w.slug === slug);
}
