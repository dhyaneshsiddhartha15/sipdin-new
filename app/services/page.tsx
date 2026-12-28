import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BODY, CallToAction, MainButton, PageHead, Points, Rows, Split, TextLink, type Row } from "@/components/site/Parts";
import { START_PROJECT_URL } from "@/lib/offer";
import { CRM_URL, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Websites, Ads, CRM and Films | Services | Sidpin Digital",
  description:
    "Websites and online stores, Meta and Google ads, SEO, Sidpin CRM and films for businesses in Haridwar, Rishikesh, Dehradun, Dubai and Qatar, with prices.",
  alternates: { canonical: "/services" },
};

const FILMS: Row[] = [
  { name: "Hotel films", what: "For hotels, homestays and retreats: one main film, reels and photos.", price: "From ₹18,000", href: "/hotel-video-production-rishikesh" },
  { name: "Cafe Reel Pack", what: "One visit, 3 reels with captions.", price: "₹6,999", href: "/cafe-reels-rishikesh" },
  { name: "Brand and product films", what: "For shops, schools, factories and new products.", price: "Quote after a call", href: "/services/video-production" },
  { name: "Video editing", what: "You have the footage. We cut it, colour it and add captions.", price: "Quote after a call", href: "/services/video-editing" },
  { name: "Graphic design", what: "Logos, posts, menus, posters and packaging.", price: "Quote after a call", href: "/services/graphic-designing" },
];

const MARKETING: Row[] = [
  { name: "Meta ads", what: "Facebook and Instagram ads that bring messages and calls.", price: "₹18,000 a month, plus ad budget", href: "/services/social-media-marketing" },
  { name: "Google ads", what: "Seen by people who are searching for what you sell right now.", price: "₹18,000 a month, plus ad budget", href: "/services/ppc" },
  { name: "Social media management", what: "We plan, make and post your month, and you approve it first.", price: "Quote after a call", href: "/services/social-media-management" },
  { name: "SEO and Google Maps", what: "A better place in Google Search and on the map, over months.", price: "Quote after a free check", href: "/services/seo" },
];

const WEBSITES: Row[] = [
  { name: "Business website", what: "Up to 6 pages, with WhatsApp and Google Maps.", price: "From ₹15,000", href: "/services/web-development" },
  { name: "Hotel website", what: "Rooms, prices and one clear way to book with you. See a sample with your hotel's name.", price: "From ₹15,000", href: "/hotel-website-design" },
  { name: "Online store", what: "Your products, online payment and delivery set up.", price: "From ₹35,000", href: "/services/ecommerce-development" },
  { name: "Websites for Dubai and Qatar", what: "In English, or in English and Arabic, priced in dirhams.", price: "From AED 2,499", href: "/dubai-qatar-website-development" },
  { name: "Sidpin CRM", what: "Our own app for enquiries, bookings, bills and follow-ups.", price: "Free plan, then from ₹999 a month", href: CRM_URL },
];

/** Work we take on when a client needs it. Each page is still live. */
const ALSO = [
  { name: "Mobile apps", href: "/services/app-development" },
  { name: "App and website design", href: "/services/ui-ux-design" },
  { name: "Custom software", href: "/services/software-development" },
  { name: "Custom CRM", href: "/services/crm-solutions" },
  { name: "Marketing automation", href: "/services/marketing-automation" },
  { name: "Chat assistants", href: "/services/ai-chatbot" },
  { name: "AI tools for your business", href: "/sidpin-ai" },
];

const STEPS = [
  { title: "We look first", text: "We open your Instagram, website and Google listing the way a customer would, and tell you what is missing. It is free." },
  { title: "You get a price in writing", text: "What you will receive, the date and one fixed price. Work starts after you say yes and pay the advance." },
  { title: "You see it before anyone else", text: "Films, posts, ads and pages all come to you for approval first." },
  { title: "You keep everything", text: "The final files, the website, the ad account and the logins are yours." },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead
          title="Websites, films, ads and follow-up"
          text="A film makes people want to come. A website gives them a place to trust you, ads bring the right people to it, and Sidpin CRM makes sure nobody is forgotten. Choose one thing or all of it."
        >
          <MainButton href={START_PROJECT_URL}>Start a project</MainButton>
          <TextLink href="/pricing">See all prices</TextLink>
        </PageHead>

        <Split tint title="Websites and CRM" text="So people can book, buy or message you, and nobody is forgotten.">
          <Rows rows={WEBSITES} />
          <p className="mt-8 text-[16px] leading-relaxed text-fg-2">
            We also take on:{" "}
            {ALSO.map((a, i) => (
              <span key={a.href}>
                <Link href={a.href} className="font-semibold text-brand underline-offset-4 hover:underline">{a.name}</Link>
                {i < ALSO.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </Split>
        <Split title="Marketing" text="So the right people see it, and you know what each enquiry cost you.">
          <Rows rows={MARKETING} />
        </Split>
        <Split tint title="Films" text="Films, reels and photos that show your place or product as it really is, on a good day.">
          <Rows rows={FILMS} />
        </Split>
        <Split title="How it works">
          <Points items={STEPS} numbered />
        </Split>

        <CallToAction
          title="Not sure what you need?"
          text="Send us your business name and what you want more of. We will tell you the one thing to fix first, even if it is something you can do yourself."
          href={whatsappUrl("Namaste Sidpin Digital, please tell me what to fix first.\nBusiness name:\nCity:\nI want more:")}
          label="Ask us on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
