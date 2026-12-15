/**
 * IndustriesShowcase — bordered card grid of the industries Sidpin works with.
 * Centered heading + intro, then a responsive 4-column grid of cards
 * (outline icon · accent title · short description).
 */

import type { LucideIcon } from "lucide-react";
import {
  BedDouble,
  Dumbbell,
  Flower2,
  GraduationCap,
  Plane,
  ShoppingCart,
  Store,
  Utensils,
} from "lucide-react";

type Industry = { name: string; description: string; icon: LucideIcon };

const INDUSTRIES: Industry[] = [
  { name: "Hotels & Homestays", description: "Room, food and property films, Instagram content, and websites that bring direct enquiries.", icon: BedDouble },
  { name: "Yoga & Wellness", description: "Course videos, social media and websites for yoga schools, retreats and wellness centres.", icon: Flower2 },
  { name: "Travel & Tourism", description: "Tour and booking websites, destination videos, and Google and Meta ads.", icon: Plane },
  { name: "Online Stores", description: "Product photography, Shopify and custom stores, and ads that bring buyers.", icon: ShoppingCart },
  { name: "Education", description: "Admission campaigns, campus films and websites for schools and institutes.", icon: GraduationCap },
  { name: "Restaurants & Cafes", description: "Food videos, menus, launch campaigns and local social media.", icon: Utensils },
  { name: "Gyms & Fitness", description: "Reels, offers and local ads that bring new members.", icon: Dumbbell },
  { name: "Retail & Local Services", description: "Google Business Profile, local ads and simple systems so no enquiry is missed.", icon: Store },
];

export default function IndustriesShowcase() {
  return (
    <section className="w-full bg-bg py-[72px] md:py-[100px]">
      <div className="mx-auto max-w-[1200px] px-[24px] md:px-[40px]">
        {/* Heading */}
        <div className="mx-auto max-w-[760px] text-center">
          <h2
            className="font-semibold leading-[1.1] tracking-tight text-fg"
            style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "clamp(30px, 4vw, 46px)" }}
          >
            Businesses We Help{" "}
            <span className="text-fg-2">Get Seen and Get Enquiries</span>
          </h2>
          <p
            className="mx-auto mt-5 max-w-[680px] text-[15px] leading-relaxed text-fg-2 md:text-[16px]"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Sidpin Digital is a creative and digital studio near Haridwar and Rishikesh.
            We make brand films and reels, run Google and Meta ads, and build websites for
            businesses across Uttarakhand and beyond.
          </p>
        </div>

        {/* Bordered card grid */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-line sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.name}
                className="group -mb-px -mr-px border-b border-r border-line bg-surface p-6 transition-colors duration-300 hover:bg-[#4169E1]/[0.04] dark:hover:bg-[#6E8CFF]/[0.06]"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4169E1]/10 text-[#4169E1] transition-colors duration-300 group-hover:bg-[#4169E1] group-hover:text-white dark:bg-[#6E8CFF]/12 dark:text-[#6E8CFF] dark:group-hover:bg-[#6E8CFF] dark:group-hover:text-[#0a0f1c]">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.75} aria-hidden />
                </span>
                <h3
                  className="mb-2 text-[16px] font-semibold text-[#4169E1] dark:text-[#8CA6FF]"
                  style={{ fontFamily: "Hanken Grotesk, sans-serif" }}
                >
                  {industry.name}
                </h3>
                <p
                  className="text-[13.5px] leading-relaxed text-fg-2"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
