import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

/** /cafe-social-media-marketing-rishikesh — monthly reels and social media for cafes. */

const URL = "https://www.sidpin.digital/cafe-social-media-marketing-rishikesh";
const TITLE = "Cafe Social Media Marketing in Rishikesh | Sidpin Digital";
const DESCRIPTION =
  "Reels, posts and Google Maps updates for cafes in Rishikesh and Haridwar. ₹15,000 a month with the shoot included: 6 reels, 8 posts and 12 stories.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: ["https://www.sidpin.digital/cafe/advait-coffee-by-the-ganga.webp"],
  },
};

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const WHATSAPP_URL = `https://wa.me/917453869244?text=${encodeURIComponent(
  "Namaste, I want the cafe social media plan.\nCafe name:\nArea:\nInstagram:",
)}`;

const INCLUDED = [
  { n: "1", label: "shoot visit at your cafe", text: "Up to 4 hours. We film food, drinks, people and the place." },
  { n: "6", label: "reels", text: "Shot, edited and posted, with a caption and cover." },
  { n: "8", label: "posts", text: "Offers, new dishes, festivals and your story." },
  { n: "12", label: "stories", text: "Today's special, polls and guest moments." },
  { n: "4", label: "Google Maps updates", text: "Fresh photos and posts, because many guests decide there." },
  { n: "1", label: "monthly report", text: "What worked, what didn't and the plan for next month." },
];

/** Public view counts on @advait.cafe, checked on 16 December 2026. */
const REELS = [
  { views: 8990, label: "With local creators" },
  { views: 1963, label: "The truck at night" },
  { views: 1504, label: "Opening soon reel" },
  { views: 1231, label: "New coffee machine" },
];

const WORK = [
  { src: "/cafe/advait-winter-chai.webp", alt: "Advait Café post: a steaming kulhad of chai by the Ganga" },
  { src: "/cafe/advait-combo-offers.webp", alt: "Advait Café post: combo offers with burger, wraps and cold coffee" },
  { src: "/cafe/advait-chai-break.webp", alt: "Advait Café post: one solution for every problem, chai" },
  { src: "/cafe/advait-takeaway-coffee.webp", alt: "Advait Café post: two takeaway coffees by the Ganga" },
];

const MONTH = [
  { title: "Week 1", text: "We plan the month with you and shoot at your cafe in one visit." },
  { title: "Week 2", text: "The first reels and posts go out after you approve them." },
  { title: "Week 3", text: "Offers, stories and Google Maps photos keep the page busy." },
  { title: "Week 4", text: "You get the report, and we change what isn't working." },
];

const FAQ = [
  { q: "What is not included in ₹15,000?", a: "Paid ads and any fee charged by food bloggers or creators. If you want these, we tell you the cost first and you decide." },
  { q: "Is GST added?", a: "No. Sidpin Digital is not registered for GST at present, so the price you see is the price you pay." },
  { q: "Which areas do you cover?", a: "Rishikesh, Tapovan, Laxman Jhula, Haridwar and Dehradun. For places further away, travel is added to the quote." },
  { q: "Do you promise a number of followers or customers?", a: "No. Nobody honestly can. We show you real reach, profile visits, direction requests and messages every month." },
  { q: "Who owns the videos and the page?", a: "You do. The Instagram page, the Google listing and the finished videos are yours." },
  { q: "I need more reels or a launch campaign. Can you do it?", a: "Yes. Tell us what you need and we will give you a separate quote." },
];

function WhatsAppLink({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex w-fit rounded-full px-7 py-4 text-[16px] font-semibold ${light ? "bg-white text-[#12245c]" : "bg-[#4169e1] text-white"}`}
    >
      {children}
    </a>
  );
}

export default function CafeSocialMediaPage() {
  const top = REELS[0].views;
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <section className="mx-auto grid max-w-[1180px] items-center gap-12 px-6 pb-16 pt-32 md:px-10 md:pb-24 md:pt-40 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1 className="text-[40px] font-semibold leading-[1.05] tracking-tight md:text-[60px]" style={HEAD}>
              Reels that bring people to your cafe
            </h1>
            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-fg-2">
              We come to your cafe in Rishikesh or Haridwar, shoot the food and the place, and run your Instagram and Google Maps every month.
            </p>
            <p className="mt-8 text-[34px] font-semibold leading-none tracking-tight" style={HEAD}>₹15,000 a month</p>
            <p className="mt-2 text-[16px] text-fg-2">Shoot included. No GST added. Paid ads are separate.</p>
            <div className="mt-8"><WhatsAppLink>Get this for my cafe</WhatsAppLink></div>
          </div>
          <div className="grid grid-cols-[1.35fr_1fr] gap-4">
            <Image src="/cafe/advait-coffee-by-the-ganga.webp" alt="Advait Café post: coffees on a table by the Ganga in Haridwar" width={668} height={836} priority sizes="(min-width:1024px) 320px, 55vw" className="h-full w-full rounded-3xl object-cover" />
            <div className="grid gap-4">
              <Image src="/cafe/advait-winter-chai.webp" alt="Advait Café post: kulhad chai in winter" width={668} height={836} priority sizes="(min-width:1024px) 230px, 40vw" className="w-full rounded-3xl object-cover" />
              <Image src="/cafe/advait-combo-offers.webp" alt="Advait Café post: combo offers" width={668} height={836} priority sizes="(min-width:1024px) 230px, 40vw" className="w-full rounded-3xl object-cover" />
            </div>
          </div>
        </section>

        <section className="bg-[#12245c] text-white">
          <div className="mx-auto grid max-w-[1180px] gap-12 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-[32px] font-semibold leading-[1.1] tracking-tight md:text-[48px]" style={HEAD}>
                98 followers. 8,990 views on one reel.
              </h2>
              <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-white/80">
                Advait Café is a small food truck cafe by the Ganga in Haridwar, and a Sidpin client. Their top reel was made with two local creators, so it also reached the creators&apos; followers. We can plan that for your cafe too.
              </p>
              <a href="https://www.instagram.com/advait.cafe/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-[17px] font-semibold underline underline-offset-4">See Advait Café on Instagram</a>
            </div>
            <div>
              <ul className="space-y-6">
                {REELS.map((r) => (
                  <li key={r.views}>
                    <div className="flex items-baseline justify-between gap-4 text-[16px]">
                      <span className="text-white/80">{r.label}</span>
                      <span className="text-[22px] font-semibold" style={HEAD}>{r.views.toLocaleString("en-IN")} views</span>
                    </div>
                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/15">
                      <div className="h-full rounded-full bg-[#ffd84a]" style={{ width: `${(r.views / top) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[14px] leading-relaxed text-white/70">Their four most-viewed reels out of seven. Public Instagram numbers on 16 December 2026.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-6 py-16 md:px-10 md:py-24">
          <h2 className="text-[32px] font-semibold tracking-tight md:text-[48px]" style={HEAD}>What you get every month</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map((i) => (
              <div key={i.label} className="border-t border-line pt-5">
                <dt className="flex items-baseline gap-3" style={HEAD}>
                  <span className="text-[52px] font-semibold leading-none tracking-tight text-brand">{i.n}</span>
                  <span className="text-[19px] font-semibold">{i.label}</span>
                </dt>
                <dd className="mt-3 text-[16px] leading-relaxed text-fg-2">{i.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-surface-2">
          <div className="mx-auto max-w-[1180px] px-6 py-16 md:px-10 md:py-24">
            <h2 className="text-[32px] font-semibold tracking-tight md:text-[48px]" style={HEAD}>Posts we made for Advait Café</h2>
            <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {WORK.map((w) => (
                <li key={w.src}><Image src={w.src} alt={w.alt} width={668} height={836} sizes="(min-width:1024px) 270px, 45vw" className="w-full rounded-2xl" /></li>
              ))}
            </ul>
            <h2 className="mt-20 text-[32px] font-semibold tracking-tight md:text-[48px]" style={HEAD}>How one month works</h2>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {MONTH.map((m) => (
                <li key={m.title}>
                  <h3 className="text-[20px] font-semibold" style={HEAD}>{m.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-fg-2">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1180px] gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="text-[32px] font-semibold leading-[1.1] tracking-tight md:text-[48px]" style={HEAD}>Questions cafe owners ask</h2>
          <dl className="divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="text-[19px] font-semibold" style={HEAD}>{f.q}</dt>
                <dd className="mt-2 text-[16px] leading-relaxed text-fg-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mx-auto max-w-[1180px] px-6 pb-16 md:px-10 md:pb-24">
          <div className="rounded-[32px] bg-[#4169e1] p-8 text-white md:p-14">
            <h2 className="max-w-2xl text-[32px] font-semibold leading-tight tracking-tight md:text-[48px]" style={HEAD}>Send us your cafe&apos;s Instagram</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed">We will reply with three reel ideas made for your cafe. Free, whether you hire us or not.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <WhatsAppLink light>Send on WhatsApp</WhatsAppLink>
              <a href="tel:+917453869244" className="text-[17px] font-semibold underline-offset-4 hover:underline">Call 74538 69244</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
