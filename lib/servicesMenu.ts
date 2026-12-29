import type { LucideIcon } from "lucide-react";
import { AppWindow, BadgeIndianRupee, Bell, Clapperboard, Coffee, Globe, Hotel, LayoutGrid, Megaphone, MessageSquare, PanelsTopLeft, Palette, Scissors, Search, Share2, ShoppingBag, Smartphone, Sparkles, Target } from "lucide-react";

export type MegaMenuItem = { name: string; description: string; href: string; icon: LucideIcon };
export type MegaMenuColumn = { name: string; items: MegaMenuItem[] };
export type MegaMenuPromo = { title: string; audience: string; description: string; href: string; icon: LucideIcon };

/** The Services menu. Names match lib/services.ts. The full list, with prices, is on /services. */
export const servicesMenuColumns: MegaMenuColumn[] = [
  {
    name: "Be seen",
    items: [
      { name: "Films and reels", description: "For hotels, cafes, yoga schools and brands", href: "/services/video-production", icon: Clapperboard },
      { name: "Video editing", description: "Send footage, get a finished video", href: "/services/video-editing", icon: Scissors },
      { name: "Social media", description: "Planned, shot and posted every month", href: "/services/social-media-management", icon: Share2 },
      { name: "Design and branding", description: "Logo, posts, menus and posters", href: "/services/graphic-designing", icon: Palette },
    ],
  },
  {
    name: "Be found and sell",
    items: [
      { name: "Google search (SEO)", description: "Come up when people search", href: "/services/seo", icon: Search },
      { name: "Google Ads", description: "For people already looking", href: "/services/ppc", icon: Target },
      { name: "Facebook and Instagram ads", description: "Enquiries on your WhatsApp", href: "/services/social-media-marketing", icon: Megaphone },
      { name: "Websites", description: "Made for phones and for Google", href: "/services/web-development", icon: Globe },
      { name: "Online stores", description: "UPI, cards, stock and shipping", href: "/services/ecommerce-development", icon: ShoppingBag },
    ],
  },
  {
    name: "Stay organised",
    items: [
      { name: "CRM for your business", description: "Enquiries, bookings and bills in one place", href: "/services/crm-solutions", icon: LayoutGrid },
      { name: "Automatic follow-ups", description: "Replies and reminders that send themselves", href: "/services/marketing-automation", icon: Bell },
      { name: "Mobile apps", description: "Android and iPhone", href: "/services/app-development", icon: Smartphone },
      { name: "Custom software", description: "Built around how you work", href: "/services/software-development", icon: AppWindow },
      { name: "AI chatbot", description: "Answers customers day and night", href: "/services/ai-chatbot", icon: MessageSquare },
      { name: "More AI services", description: "See all of them", href: "/services#ai", icon: Sparkles },
    ],
  },
];

export const servicesMenuPromos: MegaMenuPromo[] = [
  { title: "Website builder", audience: "₹2,499 once", description: "Make your own website and take it with you", href: "/website-builder", icon: PanelsTopLeft },
  { title: "Hotel videos", audience: "From ₹18,000", description: "A film, reels and photos of your property", href: "/hotel-video-production-rishikesh", icon: Hotel },
  { title: "Cafe Reel Pack", audience: "₹6,999", description: "One shoot at your cafe, 3 finished reels", href: "/cafe-reels-rishikesh", icon: Coffee },
  { title: "All prices", audience: "", description: "Compare every plan before you call", href: "/pricing", icon: BadgeIndianRupee },
];
