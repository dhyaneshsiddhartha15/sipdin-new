/**
 * "Our Recent Work" — social-media campaign case studies shown as a poster
 * gallery on the homepage, each linking to a detailed campaign page.
 * Content is based on real Sidpin client Instagram pages.
 */

import { HIMALAYAN_YOGI_FILMS, RAGA_FILMS, type Film } from "./films";

export type RecentWork = {
  slug: string;
  brand: string;
  handle: string; // @handle
  instagramUrl: string;
  category: string; // shown on the poster card
  industry: string;
  duration: string;
  platforms: string[];
  heroTitle: string;
  heroTitleAccent: string; // second line, coloured
  intro: string;
  productLine: string; // small tagline on the highlight card
  accent: string; // lime/brand accent for this campaign
  gradient: [string, string]; // poster + highlight gradient
  clientQuote: { text: string; name: string; role: string };
  logo?: string; // optional logo path
  /** YouTube uploads-playlist id ("UU…") — embeds the channel's latest videos. */
  youtubeUploadsId?: string;
  /** YouTube channel URL (human-facing link). */
  youtubeUrl?: string;
  /** Films that play on the page, in place of the channel's latest videos. */
  films?: Film[];
  /** Real poster / creative artwork paths for the "Our Creative Work" gallery. */
  posters?: string[];
};

const RECENT_WORK: RecentWork[] = [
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
    heroTitle: "Boosting Brand Presence.",
    heroTitleAccent: "Driving Real Results.",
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
    heroTitle: "Building a Practice.",
    heroTitleAccent: "Growing a Community.",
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
    slug: "camera-market-dehradun",
    brand: "Camera Market Dehradun",
    handle: "@cameramarketdehradun",
    instagramUrl: "https://www.instagram.com/cameramarketdehradun",
    category: "RETAIL",
    logo: "/work/camera-market-dehradun.jpg",
    industry: "Electronics Retail",
    duration: "90 Days",
    platforms: ["Instagram", "Facebook"],
    heroTitle: "Turning Gear Into",
    heroTitleAccent: "Footfall & Sales.",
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
    slug: "panchbhoot-yog",
    brand: "Panchbhoot Yog",
    handle: "@panchbhootyog",
    instagramUrl: "https://www.instagram.com/panchbhootyog",
    category: "YOGA",
    logo: "/work/panchbhoot-yog.jpg",
    industry: "Yoga & Wellness",
    duration: "90 Days",
    platforms: ["Instagram", "Facebook", "YouTube"],
    heroTitle: "Ancient Wisdom.",
    heroTitleAccent: "Modern Reach.",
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
    slug: "himalayan-yogi",
    brand: "A Himalayan Yogi",
    handle: "@ahimalayanyogi",
    instagramUrl: "https://www.instagram.com/ahimalayanyogi",
    category: "WELLNESS",
    logo: "/work/himalayan-yogi.jpg",
    industry: "Yoga & Spirituality",
    duration: "90 Days",
    platforms: ["Instagram", "YouTube"],
    heroTitle: "From the Himalayas.",
    heroTitleAccent: "To the World.",
    intro:
      "Films, reels and posters for a spiritual teacher in Rishikesh, made around his talks, his walks and his retreats.",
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
];

export function getAllRecentWork(): RecentWork[] {
  return RECENT_WORK;
}

export function getRecentWorkBySlug(slug: string): RecentWork | undefined {
  return RECENT_WORK.find((w) => w.slug === slug);
}
