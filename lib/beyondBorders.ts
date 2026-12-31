/**
 * Clients outside India, shown in "Trusted beyond borders" on the home page.
 * Only finished work for a client whose country is confirmed and who agreed to be shown.
 * What we made comes from lib/caseStudies.ts. To add a client, add one entry here.
 */

import { getCaseStudy, workPath, type Shot } from "./caseStudies";

type Entry = {
  slug: string;
  name: string;
  place: string;
  services: string[];
  site: { label: string; href: string };
  /** `tile` is the background behind the logo. A logo that brings its own background fills the tile. */
  logo: Shot & { tile: string; fills?: boolean };
  /** Pictures of the live website, taken on 31 December 2026. */
  screen: Shot;
  phone: Shot;
  award?: { text: string; href: string };
};

const ENTRIES: Entry[] = [
  {
    slug: "dohabus-qatar-tourism-platform",
    name: "Dohabus",
    place: "Doha, Qatar",
    services: ["Web design", "Development", "Online booking"],
    site: { label: "Visit dohabus.com", href: "https://dohabus.com" },
    logo: { src: "/work/borders/dohabus-logo.webp", w: 200, h: 200, alt: "Dohabus logo", tile: "#FCDD0B", fills: true },
    screen: { src: "/work/borders/dohabus.webp", w: 1440, h: 720, alt: "Dohabus home page with a yellow safari bus climbing a dune" },
    phone: { src: "/work/borders/dohabus-phone.webp", w: 480, h: 1039, alt: "Dohabus home page on a phone" },
  },
  {
    slug: "wafeeq-inclusive-digital-learning",
    name: "Wafeeq",
    place: "Doha, Qatar",
    services: ["Website", "Mobile app", "Dashboards", "Payments"],
    site: { label: "Visit wafeeq.com", href: "https://wafeeq.com" },
    logo: { src: "/work/borders/wafeeq-logo.webp", w: 179, h: 60, alt: "Wafeeq logo", tile: "#FFFFFF" },
    screen: { src: "/work/borders/wafeeq.webp", w: 1440, h: 720, alt: "Wafeeq home page with the words Inclusive learning, accessible opportunities" },
    phone: { src: "/work/cs/wafeeq-m3.webp", w: 560, h: 1213, alt: "The A to Z of signs in the Wafeeq app" },
    award: {
      text: "Winner, Best Digital Experience, Qatar Digital Business Award 2025",
      href: "https://qna.org.qa/en/News-Area/News/2025-10/22/mcit-announces-winners-of-9th-edition-of-qatar-digital-business-award-2025",
    },
  },
  {
    slug: "solbit-crm-ai-business-os",
    name: "SOLBiT",
    place: "Qatar",
    services: ["Design", "Development", "CRM", "Automation"],
    site: { label: "Visit solbitcrm.com", href: "https://solbitcrm.com" },
    logo: { src: "/work/borders/solbit-logo.webp", w: 200, h: 200, alt: "SOLBiT logo", tile: "#FDFDFD", fills: true },
    screen: { src: "/work/borders/solbit.webp", w: 1440, h: 720, alt: "SOLBiT home page with the words Your business runs on six disconnected apps, SOLBiT runs it on one" },
    phone: { src: "/work/borders/solbit-phone.webp", w: 480, h: 1039, alt: "SOLBiT home page on a phone" },
  },
];

export type BorderClient = Omit<Entry, "slug"> & { what: string; colour: string; story: string };

export const BORDER_CLIENTS: BorderClient[] = ENTRIES.map(({ slug, ...entry }) => {
  const study = getCaseStudy("case-studies", slug);
  if (!study) throw new Error(`No case study called ${slug}`);
  return { ...entry, what: study.what, colour: study.colour, story: workPath(study) };
});
