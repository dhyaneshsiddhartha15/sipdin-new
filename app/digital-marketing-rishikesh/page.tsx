import type { Metadata } from "next";
import { Play } from "lucide-react";
import FilmPlayer from "@/components/home/FilmPlayer";
import PlacePage, { type Place } from "@/components/site/PlacePage";
import { H2, HEAD, TextLink, WRAP } from "@/components/site/Parts";

const PLACE: Place = {
  city: "Rishikesh",
  path: "/digital-marketing-rishikesh",
  description:
    "Websites, ads, reels and films for hotels, yoga schools, cafes and rafting companies in Rishikesh and Tapovan. Websites from ₹15,000, hotel films from ₹18,000.",
  title: "Digital marketing in Rishikesh for yoga, hotels and travel",
  text: "For hotels, yoga schools, cafes and adventure companies in Rishikesh, Tapovan and along the Ganga. We build your website, bring the right travellers to it, and film your place so they want to come.",
  services: {
    title: "What Rishikesh businesses ask us for",
    text: "Travellers choose Rishikesh with their eyes, then look for a way to reach you. So the website and the film work together.",
    rows: [
      { name: "Business website", what: "Rooms, courses or trips, with WhatsApp and Google Maps.", price: "From ₹15,000", href: "/services/web-development" },
      { name: "Hotel and retreat films", what: "One main film, reels and photos, shot around your guests.", price: "From ₹18,000", href: "/hotel-video-production-rishikesh" },
      { name: "Cafe Reel Pack", what: "One visit of up to 2 hours, 3 reels with captions.", price: "₹6,999", href: "/cafe-reels-rishikesh" },
      { name: "Social media for yoga schools", what: "Teachers, classes and daily life, planned and posted for the whole month.", price: "Quote after a call", href: "/services/social-media-management" },
      { name: "Instagram and Facebook ads", what: "Shown in the cities and countries your guests come from.", price: "₹18,000 a month, plus ad budget", href: "/services/social-media-marketing" },
    ],
  },
  advice: {
    title: "What we would film first",
    text: "These four clips answer the questions travellers send you every day. You can shoot them on a phone.",
    items: [
      { title: "The walk to the Ganga", text: "Start at your gate and walk to the river without cutting. The time on the video answers the question better than \"5 minutes away\"." },
      { title: "The room, door to window", text: "One slow shot with the bathroom. People forgive a small room. They do not forgive a surprise." },
      { title: "A real class or a real table", text: "Yoga schools: ten seconds of a teacher correcting a student. Cafes: the dish leaving the kitchen and reaching the table." },
      { title: "The person who will meet them", text: "The host saying hello in one line, with English captions. A guest from another country often watches without sound." },
    ],
  },
  questions: [
    { q: "How do I choose a digital marketing agency in Rishikesh?", a: "Ask for three things: work for a business like yours, results you can see inside the client's own account, and a written promise that the website and the ad account will be yours. Ask us the same questions." },
    { q: "Do you shoot in Tapovan and on the Ganga side roads?", a: "Yes. Rishikesh, Tapovan, Laxman Jhula and nearby places are all part of our normal area, with no travel charge." },
    { q: "Can you fly a drone in Rishikesh?", a: "Only where it is allowed and safe. Some places near the river need permission, so we check first and do not promise it before that." },
    { q: "Most of our guests come from other countries. Does that change the work?", a: "Yes. We add English captions, show prices and distances clearly, and run ads in the countries your guests come from." },
    { q: "Do you also post the videos?", a: "Yes, as a separate monthly service. If you have someone who can post, we give you the files and a simple plan instead." },
  ],
};

export const metadata: Metadata = {
  title: "Digital Marketing Company in Rishikesh for Yoga, Hotels and Travel",
  description: PLACE.description,
  alternates: { canonical: PLACE.path },
};

function Work() {
  return (
    <section className="bg-surface-2">
      <div className={`${WRAP} py-16 md:py-24`}>
        <h2 className={H2} style={HEAD}>Filmed beside the Ganga</h2>
        <FilmPlayer id="5jEn7CBPMf0" title="Raga on the Ganges, resort film" className="group mt-10 block w-full text-start">
          <span className="relative block overflow-hidden rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/film/raga-valley.webp" alt="The Ganga running through a valley near Rishikesh, from our film for Raga on the Ganges" width={1280} height={720} loading="lazy" className="aspect-[4/3] w-full object-cover md:aspect-[21/9]" />
            <span className="absolute bottom-5 start-5 grid h-14 w-14 place-items-center rounded-full bg-white text-[#0b1226] transition-colors duration-200 group-hover:bg-[#eef2ff] md:bottom-8 md:start-8">
              <Play size={20} fill="currentColor" aria-hidden />
            </span>
          </span>
          <span className="mt-4 block text-[20px] font-semibold" style={HEAD}>Raga on the Ganges</span>
          <span className="mt-0.5 block text-[16px] text-fg-2">Resort film, 1 minute 9 seconds</span>
        </FilmPlayer>
        <div className="mt-6"><TextLink href="/case-studies">See all our work</TextLink></div>
      </div>
    </section>
  );
}

export default function RishikeshPage() {
  return <PlacePage place={PLACE} work={<Work />} />;
}
