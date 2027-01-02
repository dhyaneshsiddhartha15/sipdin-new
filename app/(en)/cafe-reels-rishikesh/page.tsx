import { rich, t } from "#i18n";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { bothLanguages, sharing } from "@/lib/share";

/** /cafe-reels-rishikesh — one fixed-price reel shoot for cafes, paid on Razorpay. */

const URL = "https://www.sidpin.digital/cafe-reels-rishikesh";
const TITLE = "Cafe Reels in Rishikesh for ₹6,999 | Sidpin Digital";
const DESCRIPTION =
  "One shoot at your cafe in Rishikesh or Haridwar and 3 edited Instagram reels for ₹6,999. No monthly contract. Check dates on WhatsApp and pay online.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: bothLanguages(URL),
  openGraph: sharing({ title: TITLE, description: DESCRIPTION }, "/cafe-reels-rishikesh", "/share-card?design=cafe&for=reels"),
};

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

/** Sidpin Digital's Razorpay Payment Page "Cafe Reel Pack". The amount is fixed there: change both together. */
const PAY_URL = "https://rzp.io/rzp/kCFwscF";
const PRICE = "₹6,999";

const whatsappUrl = () => `https://wa.me/917453869244?text=${encodeURIComponent(
  t("Namaste, I want the Cafe Reel Pack.\nCafe name:\nArea:\nGood days for the shoot:"),
)}`;

const Cup = (
  <>
    <path d="M0 330h300v230H0z" fill="#8a4b2a" />
    <ellipse cx="150" cy="446" rx="104" ry="20" fill="#6d3820" />
    <ellipse cx="150" cy="438" rx="98" ry="18" fill="#fff3df" />
    <path d="M212 330h22a30 30 0 0 1 0 62h-30" fill="none" stroke="#fff3df" strokeWidth="14" />
    <path d="M82 300h136l-14 112a26 26 0 0 1-26 22h-56a26 26 0 0 1-26-22z" fill="#fff3df" />
    <path d="M176 300h42l-14 112a26 26 0 0 1-26 22h-18z" fill="#f0d9b5" />
    <ellipse cx="150" cy="300" rx="68" ry="15" fill="#fff9ee" />
    <ellipse cx="150" cy="301" rx="58" ry="11" fill="#6d3820" />
    <path d="M150 154c14 0 22 10 22 26 0 44-10 78-15 120h-14c-5-42-15-76-15-120 0-16 8-26 22-26z" fill="#fff9ee" opacity=".92" />
    <path d="M60 92h104l16 40a20 20 0 0 1-18 28H90a30 30 0 0 1-30-30z" fill="#d9dde6" />
    <path d="M60 92h34v68h-4a30 30 0 0 1-30-30z" fill="#b5bccb" />
  </>
);

const Seat = (
  <>
    <circle cx="214" cy="150" r="42" fill="#fff1c2" />
    <path d="M0 262c50-70 92-92 138-40 34-40 84-62 162-6v100H0z" fill="#2f6f73" />
    <path d="M0 290h300v120H0z" fill="#58b3b8" />
    <path d="M30 322h90M150 344h110M60 372h80" stroke="#c9eef0" strokeWidth="6" strokeLinecap="round" />
    <path d="M0 400h300v160H0z" fill="#e0a65a" />
    <path d="M0 400h300v14H0z" fill="#f3c27d" />
    <path d="M68 430h164v16H68z" fill="#5a3320" />
    <path d="M142 446h16v90h-16z" fill="#5a3320" />
    <path d="M104 396h34l-5 34h-24z" fill="#fff3df" />
    <path d="M168 396h34l-5 34h-24z" fill="#fff3df" />
    <path d="M24 440h14v96H24zM24 480h44v12H24zM58 492h10v44H58zM262 440h14v96h-14zM232 480h44v12h-44zM232 492h10v44h-10z" fill="#7a4428" />
  </>
);

const Plate = (
  <>
    <path d="M0 0h300v560H0z" fill="#b93d2f" />
    <path d="M0 0h60v560H0zM120 0h60v560h-60zM240 0h60v560h-60z" fill="#c94b3b" />
    <circle cx="154" cy="300" r="118" fill="#8c2b21" />
    <circle cx="150" cy="290" r="118" fill="#fff9ee" />
    <circle cx="150" cy="290" r="88" fill="#f2e6cf" />
    <path d="M88 286a62 62 0 0 1 124 0z" fill="#d98a35" />
    <path d="M104 268a48 48 0 0 1 60-34" fill="none" stroke="#f0b566" strokeWidth="8" strokeLinecap="round" />
    <path d="M84 286h132l-12 14-14-6-16 8-16-8-18 8-16-8-18 8z" fill="#6aa84f" />
    <path d="M90 302h120v12H90z" fill="#5a2c18" />
    <path d="M88 314h124v6a22 22 0 0 1-22 22h-80a22 22 0 0 1-22-22z" fill="#c67828" />
    <path d="M24 190v60a12 12 0 0 0 8 11v140h10V261a12 12 0 0 0 8-11v-60h-6v52h-4v-52h-6v52h-4v-52z" fill="#e6e9ef" />
  </>
);

const REELS: { title: string; text: string; bg: string; art: ReactNode }[] = [
  { title: "The making", text: "Your best drink or dish, from first pour to first sip.", bg: "#f5b642", art: Cup },
  { title: "The seat", text: "The table and the view people will travel for.", bg: "#ffd98a", art: Seat },
  { title: "The order", text: "What to eat, what it costs and how to find you.", bg: "#b93d2f", art: Plate },
];

const INCLUDED = [
  "One shoot visit, up to 2 hours",
  "3 vertical reels, edited with text and covers",
  "A caption for each reel",
  "One round of changes",
  "Final files are yours to post and use in ads",
];

const FAQ = [
  { q: "Do I have to sign up for every month?", a: "No. You pay once and get 3 reels. If they work for you, book another shoot when you want." },
  { q: "When do I pay?", a: "First message us on WhatsApp and agree a shoot date. Then pay online by UPI, card or net banking on Razorpay. No GST is added." },
  { q: "Who posts the reels?", a: "You do, on your own page. If you want us to post and manage your page, ask for a separate quote." },
  { q: "Will these reels bring customers?", a: "Nobody can promise that. We make clear reels that show your food, your place and how to reach you." },
  { q: "Can you come outside Rishikesh and Haridwar?", a: "Yes. Tell us where you are and we will add the travel cost to a separate quote." },
];

export default function CafeReelsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <section className="bg-[#12245c] text-white">
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-6 pb-16 pt-32 md:px-10 md:pb-20 md:pt-40 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <h1 className="text-[40px] font-semibold leading-[1.05] tracking-tight md:text-[60px]" style={HEAD}>
                {t("3 reels for your cafe. One price.")}
              </h1>
              <p className="mt-6 max-w-lg text-[18px] leading-relaxed text-white/80">
                {t("We come to your cafe in Rishikesh or Haridwar, shoot for up to 2 hours and give you 3 reels ready for Instagram.")}
              </p>
              <p className="mt-8 text-[52px] font-semibold leading-none tracking-tight" style={HEAD}>{PRICE}</p>
              <p className="mt-3 text-[16px] text-white/80">{t("Pay once. No monthly contract.")}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#ffd84a] px-7 py-4 text-[16px] font-semibold text-[#12245c]">{t("Check shoot dates")}</a>
                <a href="#book" className="inline-flex min-h-[48px] items-center text-[17px] font-semibold underline underline-offset-4">{t("Pay online")}</a>
              </div>
            </div>
            <ol className="grid grid-cols-3 gap-3 md:gap-5">
              {t(REELS).map((r) => (
                <li key={r.title}>
                  <svg viewBox="0 0 300 560" role="img" aria-label={t("Drawing for the reel: {title}", { title: r.title })} className="w-full rounded-2xl md:rounded-3xl" style={{ background: r.bg }}>
                    {r.art}
                  </svg>
                  <h2 className="mt-4 text-[17px] font-semibold md:text-[20px]" style={HEAD}>{r.title}</h2>
                  <p className="mt-1 text-[14px] leading-snug text-white/75 md:text-[15px]">{r.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="book" className="mx-auto grid max-w-[1180px] scroll-mt-28 gap-12 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-[32px] font-semibold tracking-tight md:text-[48px]" style={HEAD}>{t("What you get")}</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {t(INCLUDED).map((i) => (
                <li key={i} className="py-4 text-[18px]">{i}</li>
              ))}
            </ul>
            <p className="mt-6 text-[16px] leading-relaxed text-fg-2">
              {t("Sidpin Digital is a video and marketing company at Haripur Kalan, between Haridwar and Rishikesh. We are rated 5.0 from 39 Google reviews (December 2026).")}
            </p>
          </div>
          <div className="h-fit rounded-[32px] bg-[#4169e1] p-8 text-white md:p-10">
            <h2 className="text-[26px] font-semibold" style={HEAD}>{t("Cafe Reel Pack")}</h2>
            <p className="mt-3 text-[52px] font-semibold leading-none tracking-tight" style={HEAD}>{PRICE}</p>
            <p className="mt-5 text-[16px] leading-relaxed">{t("Agree a shoot date with us first, then pay here.")}</p>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-7 flex w-full justify-center rounded-full bg-white px-6 py-4 text-[16px] font-semibold text-[#12245c]">{t("Check dates on WhatsApp")}</a>
            <a href={PAY_URL} target="_blank" rel="noopener noreferrer" className="mt-3 flex w-full justify-center rounded-full border-2 border-white px-6 py-4 text-[16px] font-semibold">{t("Pay {price}", { price: PRICE })}</a>
            <p className="mt-5 text-[14px] leading-relaxed">
              {rich("Opens Razorpay's secure page: UPI, cards and net banking. See the {0}.", [<Link key="0" href="/refund-policy" className="font-semibold underline underline-offset-2">{t("Cancellation and Refund Policy")}</Link>])}
            </p>
          </div>
        </section>

        <section className="bg-surface-2">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <h2 className="text-[32px] font-semibold leading-[1.1] tracking-tight md:text-[48px]" style={HEAD}>{t("Before you book")}</h2>
              <a href="tel:+917453869244" className="mt-3 inline-flex min-h-[48px] items-center text-[17px] font-semibold text-brand">{t("Call 74538 69244")}</a>
            </div>
            <dl className="divide-y divide-line border-y border-line">
              {t(FAQ).map((f) => (
                <div key={f.q} className="py-6">
                  <dt className="text-[19px] font-semibold" style={HEAD}>{f.q}</dt>
                  <dd className="mt-2 text-[16px] leading-relaxed text-fg-2">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
