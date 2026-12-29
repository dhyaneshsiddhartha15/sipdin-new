import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
      // The social media page for this client is now part of its case study.
      { source: "/recent-work/camera-market-dehradun", destination: "/case-studies/camera-market-dehradun-photography-e-commerce", permanent: true },
      { source: "/dubai-qatar-website-development", destination: "/qatar/tourism-website-development", permanent: true },
      // The one-page offer became the website people make themselves.
      { source: "/ready-websites", destination: "/website-builder", permanent: true },
      { source: "/buy/ready-one-page", destination: "/buy/your-own-website", permanent: true },
      { source: "/recent-work", destination: "/case-studies", permanent: true },
    ];
  },
};

export default nextConfig;
