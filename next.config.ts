import type { NextConfig } from "next";

/** Old addresses that moved. They work in Arabic too, under /ar. */
const MOVED = [
  // The social media page for this client is now part of its case study.
  ["/recent-work/camera-market-dehradun", "/case-studies/camera-market-dehradun-photography-e-commerce"],
  ["/dubai-qatar-website-development", "/qatar/tourism-website-development"],
  // The one-page offer became the website people make themselves.
  ["/ready-websites", "/website-builder"],
  ["/buy/ready-one-page", "/buy/your-own-website"],
  ["/recent-work", "/case-studies"],
];

const nextConfig: NextConfig = {
  // With two languages there are two root layouts, and no single one for an unknown address. See app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  async headers() {
    return [
      // The files never change. A new version gets a new name.
      { source: "/fonts/:file*.woff2", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // The samples and the builder show a website in a closed window that counts as another website.
      { source: "/fonts/sites/:file*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] },
    ];
  },
  async redirects() {
    return [
      ...MOVED.flatMap(([source, destination]) => ["", "/ar"].map((lang) => ({ source: lang + source, destination: lang + destination, permanent: true }))),
      // A link made for one organisation we write to, such as /for/new-vision. It opens the Wafeeq story and
      // shows in Google Analytics and Clarity which organisation opened it. Use small letters, numbers and dashes.
      {
        source: "/for/:org([a-z0-9-]{2,40})",
        destination: "/case-studies/wafeeq-inclusive-digital-learning?utm_source=pitch&utm_medium=email&utm_campaign=academy&utm_content=:org",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
