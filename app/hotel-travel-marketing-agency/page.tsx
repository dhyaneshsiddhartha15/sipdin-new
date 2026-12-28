import type { Metadata } from "next";
import IndustryPage, { type Industry } from "@/components/site/IndustryPage";

const PAGE: Industry = {
  path: "/hotel-travel-marketing-agency",
  description:
    "Websites, films, ads and booking follow-up for hotels, resorts, homestays and tour companies in India, Dubai and Qatar. Made by the team behind the Dohabus website in Doha.",
  scene: "desert",
  title: "Marketing for hotels and travel companies",
  text: "For hotels, resorts, homestays and tour companies. We make the website, the film and the ads, so more of your guests come to you directly.",
  work: [
    { href: "/case-studies/dohabus-qatar-tourism-platform", image: "/work/sites/dohabus.webp", alt: "Home page of the Dohabus website, with a yellow tour bus", name: "Dohabus", what: "Tour website for a sightseeing company in Doha, Qatar" },
    { href: "/recent-work/raga-rishikesh", image: "/film/raga-valley.webp", alt: "The Ganga running through a green valley near Rishikesh", name: "Raga on the Ganges", what: "Film and social media for a riverside resort in Rishikesh" },
  ],
  services: {
    title: "What we do for you",
    text: "Choose one part or the whole journey, from the first search to the day your guest arrives.",
    rows: [
      { name: "Website", what: "Rooms or tours, dates and prices, with enquiry or online booking.", href: "/services/web-development" },
      { name: "Films and photos", what: "The arrival, the room, the food and the view, shot by our own team.", href: "/hotel-video-production-rishikesh" },
      { name: "Google Maps and search", what: "Your listing, photos and reviews in order, so nearby travellers find you.", href: "/services/seo" },
      { name: "Meta and Google ads", what: "Shown in the cities and countries your guests travel from.", href: "/services/social-media-marketing" },
      { name: "Follow-up", what: "Enquiries, bookings, rooms and bills in one place in Sidpin CRM.", href: "https://sidpin.com" },
    ],
  },
  advice: {
    title: "What travellers check before they book",
    text: "You can put these four things right yourself, starting today.",
    items: [
      { title: "Do the photos match the place?", text: "Take new photos of the entrance, one real room, the bathroom and the food. When one photo is wrong, people stop believing the others." },
      { title: "How far is it, really?", text: "Film the walk from your gate to the river, the market or the pick-up point without cutting. It answers better than \"5 minutes away\"." },
      { title: "What is the full price?", text: "Say what is included and what is not. A surprise at the desk becomes a bad review." },
      { title: "What did the last guest say?", text: "Ask every happy guest for a Google review on the day they leave, and reply to each one." },
    ],
  },
  questions: [
    { q: "Will a website replace the booking sites?", a: "No, and you should keep them. A good website and a quick answer on WhatsApp let guests who already found you book with you directly, without a commission on that booking." },
    { q: "Do you work with companies in Dubai and Qatar?", a: "Yes. We built the Dohabus website for a sightseeing company in Doha. Calls and reviews happen online, and the website can be in English and Arabic." },
    { q: "When should we start?", a: "Two to three months before your busy season. The website and the film need to be ready before travellers begin to search." },
    { q: "Can you add online booking and payment?", a: "Yes. We choose a booking system with you after we understand your rooms or tours, and tell you its cost before you decide." },
    { q: "Who owns the website, films and ad account?", a: "You do, once the work is paid for. That includes the logins." },
  ],
};

export const metadata: Metadata = {
  title: "Hotel and Travel Marketing Agency in India | Sidpin Digital",
  description: PAGE.description,
  alternates: { canonical: PAGE.path },
  openGraph: { title: PAGE.title, description: PAGE.description, url: PAGE.path, images: ["/share.jpg"] },
};

export default function Page() {
  return <IndustryPage page={PAGE} />;
}
