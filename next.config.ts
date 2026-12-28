import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Sidpin CRM is the company's product, and it has its own website.
      { source: "/our-products", destination: "https://sidpin.com", permanent: false },
      // General pages with no work of ours on them, joined to the page that has it.
      { source: "/services/ai-development", destination: "/sidpin-ai", permanent: true },
      { source: "/services/generative-ai", destination: "/sidpin-ai", permanent: true },
      { source: "/services/machine-learning", destination: "/sidpin-ai", permanent: true },
      { source: "/services/ai-saas", destination: "/sidpin-ai", permanent: true },
      { source: "/services/ai-integration", destination: "/sidpin-ai", permanent: true },
      { source: "/services/ai-consulting", destination: "/sidpin-ai", permanent: true },
      { source: "/services/it-consulting", destination: "/services/software-development", permanent: true },
      { source: "/services/software-consulting", destination: "/services/software-development", permanent: true },
      { source: "/services/managed-cloud", destination: "/services/software-development", permanent: true },
      { source: "/services/mobile-consulting", destination: "/services/app-development", permanent: true },
    ];
  },
};

export default nextConfig;
