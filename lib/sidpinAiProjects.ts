/**
 * The four projects in the moving gallery on /sidpin-ai.
 * Every fact here must match lib/caseStudies.ts or the client's own website. Checked on 31 December 2026.
 * Rudradharma stays word for word as it was, at the owner's request (31 December 2026).
 */

export type SidpinAiProject = { slug: string; product: string; tag: string; accent: string; description: string; heroImage?: string; stats: { value: string; label: string }[] };

const PROJECTS: SidpinAiProject[] = [
  {
    slug: "rudradharma-spiritual-ecommerce",
    product: "Rudradharma",
    tag: "E-Commerce",
    accent: "#E08A34",
    description: "Taking a trusted 1953 Rudraksha store online — 500+ SKUs, macro product photography, and META campaigns hitting 10–12× ROAS.",
    stats: [ { value: "10–12×", label: "ROAS on META" }, { value: "500+", label: "Product SKUs" }, { value: "13K+", label: "Tracked Events" }, ],
  },
  {
    slug: "dohabus-qatar-tourism-platform",
    product: "Dohabus",
    tag: "Tourism & Transport",
    accent: "#0C8A99",
    description: "A conversion-focused digital platform for a sightseeing company in Qatar — Hop-On Hop-Off tours, desert safaris, and online booking for global travelers.",
    stats: [ { value: "9", label: "Audio Languages" }, { value: "7", label: "Tour Services" }, ],
  },
  {
    slug: "wafeeq-inclusive-digital-learning",
    product: "Wafeeq",
    tag: "EdTech · Accessibility · E-learning · Applied AI",
    accent: "#2C7DA0",
    description: "Wafeeq is an inclusive digital learning platform created to make education, professional training, and career development more accessible to Deaf and Hard-of-Hearing learners.",
    stats: [ { value: "227", label: "Screens Across Platform" }, { value: "3", label: "Role-Based AI Agents" }, { value: "Arabic + English", label: "Full Bilingual + RTL" }, { value: "Applied AI", label: "Sign Practice + Agents" }, ],
  },
  {
    slug: "solbit-crm-ai-business-os",
    product: "SOLBiT CRM",
    tag: "SaaS · CRM · Applied AI · Business Automation",
    accent: "#0D9488",
    description: "SOLBiT is a multi-industry AI business operating system — CRM, omnichannel messaging, automation and AI outreach in one adaptive workspace that reshapes itself to fit your industry.",
    heroImage: "/case-study/solbit/hero-0.png",
    stats: [ { value: "9", label: "Adaptive Industries" }, { value: "40+", label: "Pre-wired Connectors" }, { value: "0–100", label: "AI Lead Scoring" }, ],
  },
];

export const getAllCaseStudies = () => PROJECTS;
