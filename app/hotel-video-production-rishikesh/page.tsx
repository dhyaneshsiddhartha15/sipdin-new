import type { Metadata } from "next";
import { Play } from "lucide-react";
import FilmPlayer from "@/components/home/FilmPlayer";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import { RAGA_FILMS } from "@/lib/films";

/** /hotel-video-production-rishikesh — video shoots for hotels, homestays and retreats. */

const URL = "https://www.sidpin.digital/hotel-video-production-rishikesh";
const DESCRIPTION =
  "Hotel videography, reels and photos for hotels, homestays and retreats in Rishikesh, Haridwar and Dehradun. Shoots start at ₹18,000. See our work for Raga on the Ganges.";

export const metadata: Metadata = {
  title: "Hotel Videography in Rishikesh and Uttarakhand | Sidpin Digital",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: "Hotel Video Production in Rishikesh | Sidpin Digital",
    description: DESCRIPTION,
    url: URL,
    images: ["https://i.ytimg.com/vi/5jEn7CBPMf0/hqdefault.jpg"],
  },
};

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const WHATSAPP_URL = `https://wa.me/917453869244?text=${encodeURIComponent(
  "Namaste, I want a video shoot for my property.\nProperty name:\nCity:\nNumber of rooms:",
)}`;

/** Starting prices. Anand confirms the final quote after seeing the property. */
const PRICES = [
  {
    name: "Homestay",
    time: "Half day, up to 5 rooms",
    price: "₹18,000",
    items: ["One film, 45 to 60 seconds", "3 vertical reels", "1 round of changes"],
  },
  {
    name: "Hotel",
    time: "One full day",
    price: "₹35,000",
    items: ["One film, 60 to 90 seconds", "6 vertical reels", "20 edited photos", "2 rounds of changes"],
  },
  {
    name: "Resort or retreat",
    time: "Two days",
    price: "₹65,000",
    items: ["One film, up to 2 minutes", "10 vertical reels", "40 edited photos", "Drone shots where permission allows", "2 rounds of changes"],
  },
];

const SHOTS = [
  { title: "The arrival", text: "From the road to your door, so guests know what to expect and where to park." },
  { title: "The real room", text: "Door to window in one take, with the bathroom." },
  { title: "The actual view", text: "Filmed from the room they will get." },
  { title: "The food", text: "Breakfast being made and served." },
  { title: "The host", text: "A hello from the person who will welcome them." },
];

const STEPS = [
  { title: "Send us your property name", text: "We look at your website, Instagram and booking pages, then tell you which videos are missing." },
  { title: "Agree the plan and price", text: "You get the shot list, the date and a fixed quote in writing." },
  { title: "We shoot around your guests", text: "Rooms first, food at meal times and the outside in the best light." },
  { title: "You approve the edit", text: "Files come ready for your website, Instagram and booking pages." },
];

const FAQ = [
  { q: "What changes the price?", a: "The number of rooms and locations, shoot days, models, travel and how many finished videos you need. For anything bigger than the three options, we visit or talk first and then quote." },
  { q: "Is GST added?", a: "No. Sidpin Digital is not registered for GST at present, so no tax is added. Travel and stay outside Haridwar, Rishikesh and Dehradun are added to the quote." },
  { q: "Can you shoot while guests are staying?", a: "Yes. We plan around check-in and check-out, and we do not film guests without their permission." },
  { q: "Do you fly a drone?", a: "Where it is allowed and the weather is safe. Some places near the river and the hills need permission, so we check before promising it." },
  { q: "Can you post the videos for us too?", a: "Yes. Monthly social media and ads are separate services. Ask us and we will quote them separately." },
];

/** Shows the picture first. YouTube loads only when somebody presses play, so the page opens fast. */
function Film({ film }: { film: (typeof RAGA_FILMS)[number] }) {
  return (
    <FilmPlayer id={film.id} title={film.title} className="group block w-full text-start">
      <span className="relative block overflow-hidden rounded-[24px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={film.image} alt={film.alt} width={1280} height={720} className="aspect-video w-full object-cover" />
        <span className="absolute bottom-5 start-5 grid h-16 w-16 place-items-center rounded-full bg-white text-[#0d1738] transition-colors duration-200 group-hover:bg-[#eef2ff]">
          <Play size={22} fill="currentColor" aria-hidden />
        </span>
      </span>
    </FilmPlayer>
  );
}

function WhatsAppLink({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex w-fit rounded-full px-7 py-4 text-[16px] font-semibold ${light ? "bg-white text-[#0d1738]" : "bg-[#2a3ce8] text-white"}`}
    >
      {children}
    </a>
  );
}

export default function HotelVideoPage() {
  return (
    <>
      <Navbar />
      <ServiceJsonLd name="Hotel videography" description={DESCRIPTION} path="/hotel-video-production-rishikesh" areas={["Rishikesh", "Haridwar", "Dehradun", "Uttarakhand"]} />
      <BreadcrumbJsonLd trail={[["Hotels and travel", "/hotel-travel-marketing-agency"], ["Hotel films", "/hotel-video-production-rishikesh"]]} />
      <main className="bg-bg text-fg" style={BODY}>
        <section className="mx-auto max-w-[1120px] px-6 pb-16 pt-32 md:px-10 md:pb-24 md:pt-40">
          <h1 className="max-w-4xl text-[40px] font-semibold leading-[1.06] tracking-tight md:text-[64px]" style={HEAD}>
            Hotel videos that show guests what they are booking
          </h1>
          <div className="mt-6 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-2xl text-[18px] leading-relaxed text-fg-2">
              We film hotels, homestays and retreats in Rishikesh, Haridwar and Dehradun. You get one main film, reels for Instagram and clips for your booking pages. Shoots start at ₹18,000.
            </p>
            <WhatsAppLink>Ask for a date</WhatsAppLink>
          </div>
          <div className="mt-12">
            <Film film={RAGA_FILMS[0]} />
            <p className="mt-3 text-[15px] text-fg-2">Raga on the Ganges, a resort near Rishikesh. 1 minute 9 seconds.</p>
          </div>
        </section>

        <section className="bg-surface-2" id="prices">
          <div className="mx-auto max-w-[1120px] px-6 py-16 md:px-10 md:py-24">
            <h2 className="text-[30px] font-semibold tracking-tight md:text-[44px]" style={HEAD}>What a hotel video shoot costs</h2>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-fg-2">These are starting prices. If your property needs more, talk to us and we will quote for it.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {PRICES.map((p) => (
                <div key={p.name} className="rounded-3xl border border-line bg-surface p-7">
                  <h3 className="text-[20px] font-semibold" style={HEAD}>{p.name}</h3>
                  <p className="mt-1 text-[15px] text-fg-2">{p.time}</p>
                  <p className="mt-6 text-[15px] text-fg-2">From</p>
                  <p className="text-[42px] font-semibold leading-none tracking-tight" style={HEAD}>{p.price}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-[16px] leading-snug">
                    {p.items.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1120px] gap-12 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-[30px] font-semibold tracking-tight md:text-[44px]" style={HEAD}>The five things guests look for</h2>
            <dl className="mt-8 space-y-5">
              {SHOTS.map((s) => (
                <div key={s.title}>
                  <dt className="text-[19px] font-semibold" style={HEAD}>{s.title}</dt>
                  <dd className="mt-0.5 text-[16px] leading-relaxed text-fg-2">{s.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:pt-3">
            <Film film={RAGA_FILMS[1]} />
            <p className="mt-3 text-[15px] text-fg-2">A shorter film for the same resort. 45 seconds.</p>
          </div>
        </section>

        <section className="bg-surface-2">
          <div className="mx-auto grid max-w-[1120px] gap-14 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-2">
            <div>
              <h2 className="text-[30px] font-semibold tracking-tight md:text-[40px]" style={HEAD}>How it works</h2>
              <ol className="mt-8 space-y-6">
                {STEPS.map((s, n) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="w-6 shrink-0 text-[18px] font-semibold text-brand" style={HEAD}>{n + 1}</span>
                    <div>
                      <h3 className="text-[18px] font-semibold" style={HEAD}>{s.title}</h3>
                      <p className="mt-1 text-[16px] leading-relaxed text-fg-2">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-[30px] font-semibold tracking-tight md:text-[40px]" style={HEAD}>Questions owners ask</h2>
              <dl className="mt-8 space-y-6">
                {FAQ.map((f) => (
                  <div key={f.q}>
                    <dt className="text-[18px] font-semibold" style={HEAD}>{f.q}</dt>
                    <dd className="mt-1 text-[16px] leading-relaxed text-fg-2">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-6 py-16 md:px-10 md:py-24">
          <div className="rounded-[32px] bg-[#0d1738] p-8 text-white md:p-14">
            <h2 className="max-w-2xl text-[30px] font-semibold leading-tight tracking-tight md:text-[44px]" style={HEAD}>Send us your property name</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/80">We will tell you which videos are missing from your page. That check is free.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <WhatsAppLink light>Message us on WhatsApp</WhatsAppLink>
              <a href="tel:+917453869244" className="inline-flex min-h-[44px] items-center text-[17px] font-semibold text-white underline-offset-4 hover:underline">Call +91 74538 69244</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
