import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Sidpin CRM is the company's product, and it has its own website.
      { source: "/our-products", destination: "https://sidpin.com", permanent: false },
    ];
  },
};

export default nextConfig;
