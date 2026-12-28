import type { LucideIcon } from "lucide-react";
import { BedDouble, Clapperboard, Coffee, Film, Globe, Languages, Megaphone, Search, Share2, ShoppingBag, TrendingUp, UsersRound } from "lucide-react";

export type MegaMenuItem = {
  name: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export type MegaMenuColumn = {
  name: string;
  items: MegaMenuItem[];
};

/**
 * Services shown in the menu: only what Sidpin Digital leads with.
 * Every other service page is still live and linked from /services.
 */
export const servicesMenuColumns: MegaMenuColumn[] = [
  {
    name: "Websites and CRM",
    items: [
      { name: "Business website", description: "Clear, fast and easy to find", href: "/services/web-development", icon: Globe },
      { name: "Online store", description: "Shopify and custom stores", href: "/services/ecommerce-development", icon: ShoppingBag },
      { name: "Dubai and Qatar", description: "English and Arabic websites", href: "/dubai-qatar-website-development", icon: Languages },
      { name: "Sidpin CRM", description: "Enquiries, bookings and bills", href: "https://sidpin.com", icon: UsersRound },
    ],
  },
  {
    name: "Marketing",
    items: [
      { name: "Social media management", description: "Planning, posting and replies", href: "/services/social-media-management", icon: Share2 },
      { name: "Meta ads", description: "Facebook and Instagram", href: "/services/social-media-marketing", icon: Megaphone },
      { name: "Google ads", description: "People searching for you now", href: "/services/ppc", icon: Search },
      { name: "SEO", description: "Google Search and Maps", href: "/services/seo", icon: TrendingUp },
    ],
  },
  {
    name: "Films",
    items: [
      { name: "Hotel films", description: "Hotels, homestays and retreats", href: "/hotel-video-production-rishikesh", icon: BedDouble },
      { name: "Cafe Reel Pack", description: "One visit, three reels", href: "/cafe-reels-rishikesh", icon: Coffee },
      { name: "Brand and product films", description: "Shoots for any business", href: "/services/video-production", icon: Clapperboard },
      { name: "Video editing", description: "Your footage, finished", href: "/services/video-editing", icon: Film },
    ],
  },
];
