import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BODY, H2, HEAD, MsmeNote, TextLink, WRAP } from "@/components/site/Parts";
import OfferBand from "@/components/site/OfferBand";
import { START_PROJECT_URL } from "@/lib/offer";
import { CRM_URL, GOOGLE_REVIEWS_URL, PHONE_INTERNATIONAL, PHONE_URL } from "@/lib/site";
import { FOUNDERS, TEAM, TEAM_SIZE, TEAM_WORK } from "@/lib/team";
import Journey from "./Journey";
import s from "./journey.module.css";

/**
 * Homepage of Sidpin Digital: the company for wellness and travel brands.
 * The quick "type your name" sample lives at /sample-website for local sales.
 */

const TITLE = `${H2} md:!text-[72px] md:!leading-[1]`;

/** Logos already shown on the website, wellness and travel only. */
const CLIENTS = [
  { file: "10", name: "Panchbhoot Yatra" },
  { file: "9", name: "Panchbhoot Yog" },
  { file: "20", name: "A Himalayan Yogi" },
  { file: "3", name: "Yes Retreat" },
  { file: "vacation", name: "Yog Adhyayan Yoga School" },
  { file: "25", name: "Mazri Grant Resort" },
  { file: "15", name: "Rudradharma" },
  { file: "17", name: "JD Tours and Travels" },
  { file: "27", name: "Swaminarayan Travels" },
  { file: "14", name: "Arhat Yoga Nyas" },
  { file: "4", name: "Sutra, The Spiritual Clinic" },
  { file: "19", name: "Chetan Jyoti Ashram" },
];

const WORK = [
  { href: "/recent-work/himalayan-yogi", image: "/film/neelkanth.webp", alt: "A Himalayan Yogi speaking to a group of hikers in a forest", name: "A Himalayan Yogi", what: "Films, reels and posters for a spiritual teacher in Rishikesh" },
  { href: "/case-studies/rudradharma-spiritual-ecommerce", image: "/work/sites/rudradharma.webp", alt: "Home page of the Rudradharma website", name: "Rudradharma", what: "Online store and Meta ads for a rudraksha house from 1953" },
  { href: "/case-studies/ritm-hospitality-institute-website", image: "/work/sites/ritm.webp", alt: "Home page of the Raboche Institute of Technology & Management website", name: "Raboche Institute of Technology & Management", what: "Website for a hospitality institute" },
  { href: "/case-studies/akhil-bhartiya-shri-shyam-akhada-parishad", image: "/work/sites/shri-shyam.webp", alt: "Home page of the Akhil Bhartiya Shri Shyam Akhada Parishad website", name: "Akhil Bhartiya Shri Shyam Akhada Parishad", what: "Website for a spiritual organisation in Haridwar" },
];

const PLACES = [
  { name: "Rishikesh", href: "/digital-marketing-rishikesh" },
  { name: "Haridwar", href: "/digital-marketing-haridwar" },
  { name: "Dehradun", href: "/digital-marketing-dehradun" },
  { name: "Dubai and Qatar", href: "/dubai-qatar-website-development" },
];

function Card({ n, color, title, text, href, link, children }: { n: number; color: string; title: string; text: string; href: string; link: string; children: ReactNode }) {
  const out = href.startsWith("http");
  const inside = <>{link}<ArrowRight size={18} aria-hidden /></>;
  const look = "mt-5 inline-flex min-h-[44px] w-fit items-center gap-2 text-[17px] font-semibold underline-offset-4 hover:underline";
  return (
    <li className={`${s.card} mt-6 first:mt-0`} style={{ "--n": n } as CSSProperties}>
      <article className="grid overflow-hidden rounded-[28px] text-white shadow-[0_-18px_50px_-30px_rgba(6,10,30,0.7)] md:rounded-[40px] lg:h-[min(640px,calc(100svh-190px))] lg:grid-cols-[0.8fr_1.2fr]" style={{ background: color }}>
        <div className="flex flex-col justify-end p-7 pt-10 md:p-12 lg:p-14">
          <h3 className="text-[40px] font-semibold leading-[1] tracking-[-0.03em] md:text-[64px]" style={HEAD}>{title}</h3>
          <p className="mt-5 max-w-[36ch] text-[17px] leading-relaxed text-white/90 md:text-[19px]">{text}</p>
          {out ? <a href={href} className={look}>{inside}</a> : <Link href={href} className={look}>{inside}</Link>}
        </div>
        <div className="relative min-h-[260px] md:min-h-[420px] lg:min-h-0">{children}</div>
      </article>
    </li>
  );
}

export default function CompanyHome() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <Journey />

        {/* Not translated yet, so it keeps its own direction when the visitor picks Arabic. */}
        <div dir="ltr" lang="en">
          {/* Who we serve */}
          <section className={`${WRAP} py-20 md:py-32`} aria-labelledby="serve">
            <h2 id="serve" className={`${TITLE} max-w-[17ch]`} style={HEAD}>Yoga schools, retreats, resorts, ashrams and tour companies</h2>
            <div className="mt-7 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
              <p className="max-w-[52ch] text-[18px] leading-relaxed text-fg-2 md:text-[20px]">
                People choose these places with their heart, often from another country. We live beside one of them, so we know how that choice is made.
              </p>
              <div className="flex flex-wrap gap-x-8">
                <TextLink href="/wellness-yoga-marketing-agency">Wellness and yoga</TextLink>
                <TextLink href="/hotel-travel-marketing-agency">Hotels and travel</TextLink>
              </div>
            </div>
            <ul className="mt-12 grid grid-cols-3 gap-3 sm:grid-cols-4 md:mt-16 md:gap-4 lg:grid-cols-6">
              {CLIENTS.map((c) => (
                <li key={c.file} className="aspect-square overflow-hidden rounded-[18px] border border-line bg-white md:rounded-[24px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/logos/wall/${c.file}.webp`} alt={c.name} width={320} height={320} loading="lazy" className="h-full w-full object-cover" />
                </li>
              ))}
            </ul>
          </section>

          {/* What we do */}
          <section className="mx-auto max-w-[1400px] px-4 pb-20 md:px-10 md:pb-32" aria-labelledby="do">
            <div className="px-2 md:px-0">
              <h2 id="do" className={`${TITLE} max-w-[15ch]`} style={HEAD}>One team for the whole journey</h2>
              <p className="mt-6 max-w-[52ch] text-[18px] leading-relaxed text-fg-2 md:text-[20px]">From the first picture someone sees to the day they arrive.</p>
            </div>
            <ol className="mt-12 md:mt-16">
              <Card n={0} color="#3b2a63" title="The website" text="Where people decide to trust you, then book or message. In English, Hindi or Arabic." href="/services/web-development" link="About our websites">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/website.webp" alt="Three phones showing the website of a hospitality institute" width={1400} height={933} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-4 lg:scale-110 lg:p-0" />
              </Card>
              <Card n={1} color="#0f4a52" title="The film" text="We bring the cameras and drones to you, and show the real place and the real people in it." href="/hotel-video-production-rishikesh" link="About our films">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/film/raga-valley.webp" alt="The Ganga running through a green valley, from our film for Raga on the Ganges" width={1280} height={720} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              </Card>
              <Card n={2} color="#9a4219" title="The campaign" text="Posters, reels and ads made for the people who would really travel to you, in the countries they live in." href="/services/social-media-marketing" link="About our ads">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/campaign.webp" alt="Poster we designed for A Himalayan Yogi" width={1280} height={795} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-right" />
              </Card>
              <Card n={3} color="#0d1738" title="The follow-up" text="Every enquiry goes into Sidpin CRM, our own app. Your team sees who to call back today and who arrives tomorrow." href={CRM_URL} link="Open Sidpin CRM">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/crm.webp" alt="Front desk screen of Sidpin CRM with rooms and arrivals" width={1600} height={1000} loading="lazy" className="absolute bottom-0 left-6 right-0 top-2 h-[calc(100%-8px)] w-[calc(100%-24px)] rounded-tl-[18px] object-cover object-left-top md:left-10 md:top-10 md:h-[calc(100%-40px)] md:w-[calc(100%-40px)] lg:top-14 lg:h-[calc(100%-56px)]" />
              </Card>
            </ol>
          </section>

          {/* Work */}
          <section id="work" className="scroll-mt-24 bg-surface-2 py-20 md:py-32" aria-labelledby="work-title">
            <div className={WRAP}>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <h2 id="work-title" className={TITLE} style={HEAD}>Selected work</h2>
                <TextLink href="/case-studies">See all our work</TextLink>
              </div>
              <ul className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2">
                {WORK.map((w, i) => (
                  <li key={w.href} className={i % 2 ? "md:mt-24" : ""}>
                    <Link href={w.href} className="group block">
                      <span className="block overflow-hidden rounded-[24px] border border-line bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={w.image} alt={w.alt} width={1120} height={630} loading="lazy" className="aspect-video w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                      </span>
                      <span className="mt-5 block text-[26px] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-200 group-hover:text-brand" style={HEAD}>{w.name}</span>
                      <span className="mt-1 block text-[17px] text-fg-2">{w.what}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <OfferBand>
            <Link href="/pricing" className="inline-flex min-h-[56px] items-center rounded-full bg-white px-8 text-[17px] font-semibold text-[#1f2db8] transition-colors duration-200 hover:bg-[#eef2ff]">See every price</Link>
          </OfferBand>

          {/* Team */}
          <section className={`${WRAP} py-20 md:py-32`} aria-labelledby="team">
            <h2 id="team" className={`${TITLE} max-w-[14ch]`} style={HEAD}>{TEAM_SIZE + FOUNDERS.length} people, close to the Ganga</h2>
            <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
              <div>
                <ul className="border-b border-line">
                  {FOUNDERS.map((f) => (
                    <li key={f.name} className="border-t border-line py-6">
                      <span className="block text-[30px] font-semibold leading-tight tracking-[-0.02em] md:text-[38px]" style={HEAD}>{f.name}</span>
                      <span className="mt-1 block text-[17px] text-fg-2">Founder. {f.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="max-w-[48ch] text-[18px] leading-relaxed text-fg-2 md:text-[20px]">
                  Three founders and a team of {TEAM_SIZE}. Our office is in Haripur Kalan, between Rishikesh and Haridwar, and our clients are as far away as Doha.
                </p>
                <dl className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                  {TEAM_WORK.map((g) => (
                    <div key={g.title}>
                      <dt className="text-[20px] font-semibold" style={HEAD}>{g.title}</dt>
                      <dd className="mt-1 text-[16px] leading-relaxed text-fg-2">{g.text}</dd>
                    </div>
                  ))}
                </dl>
                <nav aria-label="Where we work" className="mt-9 flex flex-wrap gap-x-7">
                  {PLACES.map((p) => <TextLink key={p.href} href={p.href}>{p.name}</TextLink>)}
                </nav>
              </div>
            </div>
            {TEAM.length > 0 && (
              <ul className="mt-16 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-6">
                {TEAM.map((p) => (
                  <li key={p.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {p.photo && <img src={p.photo} alt={p.name} loading="lazy" className="aspect-[4/5] w-full rounded-[18px] object-cover" />}
                    <span className="mt-3 block text-[18px] font-semibold" style={HEAD}>{p.name}</span>
                    <span className="block text-[15px] text-fg-2">{p.role}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-14 border-t border-line pt-7">
              <p className="text-[17px] leading-relaxed text-fg-2">
                Rated 5.0 on Google.{" "}
                <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline-offset-4 hover:underline">Read the reviews</a>
              </p>
              <MsmeNote className="mt-2 max-w-[70ch]" />
            </div>
          </section>

          {/* Close, back where the page began */}
          <section className="relative isolate overflow-hidden bg-[#0d1738] text-white">
            <picture>
              <source media="(max-aspect-ratio: 4/5)" srcSet="/journey/himalaya-tall.webp" />
              { }
              <img src="/journey/himalaya.webp" alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
            </picture>
            <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,14,38,0.55),rgba(8,14,38,0.1)_70%)]" />
            <div className="mx-auto flex min-h-[86svh] max-w-[1400px] flex-col justify-center px-6 py-24 md:px-10">
              <h2 className="max-w-[9ch] font-semibold leading-[0.98] tracking-[-0.035em]" style={{ ...HEAD, fontSize: "clamp(46px, 8vw, 124px)" }}>From Vision to Success.</h2>
              <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-4">
                <a href={START_PROJECT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[58px] items-center rounded-full bg-white px-9 text-[18px] font-semibold text-[#0d1738] transition-colors duration-200 hover:bg-[#eef2ff]">Start a project</a>
                <a href={PHONE_URL} className="inline-flex min-h-[44px] items-center text-[18px] font-semibold underline-offset-4 hover:underline">{PHONE_INTERNATIONAL}</a>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
