import { t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WebsiteBuilder from "@/components/builder/WebsiteBuilder";
import Faq from "@/components/shared/Faq";
import FinalStep from "@/components/shared/FinalStep";
import Ways from "@/components/ready/Ways";
import { buildEnquiry } from "@/lib/enquiry";
import { BODY, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import { rupees } from "@/lib/money";
import { READY } from "@/lib/readySites";
import { planPrice } from "@/lib/servicePrices";
import { bothLanguages, sharing } from "@/lib/share";
import { SITE_URL } from "@/lib/site";

/** /website-builder — people make their own website, look at it for free, and take it with them. */

const TITLE = `Website Builder: Make Your Own Website, ${rupees(READY.own)} Once`;
const DESCRIPTION = `Pick a design for your hotel, yatra company, cafe, gym, shop, clinic or NGO. Change every text, photo and price yourself. Download it for WordPress or as code.`;

export const metadata: Metadata = { title: TITLE, description: DESCRIPTION, alternates: bothLanguages(`${SITE_URL}/website-builder`), openGraph: sharing({ title: TITLE, description: DESCRIPTION }, "/website-builder", "/share-card?design=travel") };

const STEPS = [
  { title: "Pick a design", text: "Eight full websites, each made for one kind of business. Your name is on it at once." },
  { title: "Change everything", text: "Tap a text and write. Tap a photo and choose yours. Add pages, prices, colours and sections." },
  { title: "Look at it as a customer", text: "On a phone, a tablet and a computer. Try the menu, the search and the booking form." },
  { title: "Take it with you", text: "Download the code or a WordPress theme, or let us put it online." },
];

const WORKS = ["Trips, rooms, dishes or products, each with its own page", "Search, filters and sorting by price", "A basket, with the order sent to your WhatsApp", "Booking and enquiry forms", "A price planner that adds up while people choose", "Timetables and fees by month", "UPI QR codes with the amount filled in", "Photo gallery, films, articles and questions", "Opening hours that say open or closed", "A phone bar with Call and WhatsApp", "Google Analytics and Meta Pixel", "Page titles, descriptions and details for Google"];

const FAQ = [
  { q: "What does it cost?", a: `Building and looking is free, for as long as you like. ${rupees(READY.own)} opens the downloads for one website, once. If we host it for you, the first year is inside that price, and then it is ${rupees(READY.ownYear)} a year.` },
  { q: "What do I get when I download?", a: "Two things. Clean HTML, CSS and JavaScript that runs on any hosting, and a WordPress theme. In WordPress you click a text to change it, and phone, address and prices have one page where you edit them." },
  { q: "Do I need to know coding?", a: "No. You tap and write, like in a message. To put it online yourself you need a hosting account, and a guide is in the download. If that is too much, we do it for you." },
  { q: "Can people pay me with a card on it?", a: "Not from the download alone. It has UPI QR codes and WhatsApp orders. Card payments, customer login and live room booking need a server, and we can add them." },
  { q: "Is my website safe if I close the page?", a: "It is saved in the browser on your device. Clearing the browser's data deletes it, so save it as a file when you are done. To go on with another device, open that file there." },
  { q: "Whose website is it?", a: "Yours. You can move it to any hosting and change the code. The small line \"Website by Sidpin Digital\" at the bottom may be removed by you in the code." },
  { q: "Why not Wix or GoDaddy?", a: "They are good, and they cost money every month. Here you pay once, own the files, and start from a design made for businesses in India, with WhatsApp and UPI already inside." },
];

export default function WebsiteBuilderPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bg pb-[56px] pt-[124px] md:pb-[96px] md:pt-[168px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[900px] text-fg`} style={HEAD}>{t("Make your own website. Change every part of it.")}</h1>
            <p className="mt-4 max-w-[700px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("Type your name and pick a design. Building is free. Pay {rupees} once when you want to take it with you, as code or for WordPress.", { rupees: rupees(READY.own) })}
            </p>
            <div id="designs" className="mt-9 scroll-mt-28 md:mt-12"><WebsiteBuilder /></div>
          </div>
        </section>

        <section className={`bg-[#0C1424] text-white ${PAD}`}>
          <div className={WRAP}>
            <h2 className={H2} style={HEAD}>{t("An hour of work, not a month")}</h2>
            <ol className="mt-7 grid md:mt-10 md:grid-cols-4 md:gap-8">
              {t(STEPS).map((s, i) => (
                <li key={s.title} className="border-t border-white/25 py-5">
                  <span aria-hidden className="text-[34px] font-semibold leading-none text-[#9DB2FF]" style={HEAD}>{i + 1}</span>
                  <h3 className="mt-3 text-[22px] font-semibold leading-tight" style={HEAD}>{s.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-white/85" style={BODY}>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <div>
              <h2 className={`${H2} text-fg`} style={HEAD}>{t("What already works")}</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>{t("You only fill in your own things.")}</p>
            </div>
            <ul className="mt-6 grid border-t border-line text-[18px] leading-snug text-fg sm:grid-cols-2 sm:gap-x-10 lg:mt-2" style={BODY}>
              {t(WORKS).map((w) => <li key={w} className="border-b border-line py-4">{w}</li>)}
            </ul>
          </div>
        </section>

        <section id="prices" className={`scroll-mt-16 bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>{t("Do it yourself, or let us do it")}</h2>
            <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>{t("If you move up within a year, we take what you paid off the bigger price.")}</p>
            <div className="mt-7 md:mt-10"><Ways builder="#designs" ask={buildEnquiry(t("Namaste Sidpin Digital, I want a website made only for me."), { "Name and city": " " }).chat} /></div>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
              <div>
                <h2 className={`${H2} text-fg`} style={HEAD}>{t("Fair questions")}</h2>
                <Link href="/services/web-development" className={`mt-3 inline-flex min-h-[48px] items-center text-[17px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>{t("Websites made only for you, from {planPrice}", { planPrice: planPrice("website", 0) })}</Link>
              </div>
              <div className="mt-6 lg:mt-0"><Faq items={t(FAQ)} /></div>
            </div>
            <div className="mt-12 md:mt-20"><FinalStep title={t("Stuck somewhere?")} text={t("Send us a message. We look at your website with you and help you finish it.")} message={t("Namaste Sidpin Digital, I am using the website builder.\nMy question: ")} /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
