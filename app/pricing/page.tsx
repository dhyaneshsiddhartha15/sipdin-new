import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OfferBand from "@/components/site/OfferBand";
import { BODY, CallToAction, H2, HEAD, MainButton, MsmeNote, PageHead, Points, Questions, Rows, Split, TextLink, WRAP, type Row } from "@/components/site/Parts";
import WebsitePrices from "@/components/pricing/WebsitePrices";
import WebsiteCompare from "@/components/pricing/WebsiteCompare";
import { CRM_URL, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Website, Ads and Film Prices | Sidpin Digital",
  description:
    "What Sidpin Digital charges: websites from ₹15,000 in India and AED 2,499 in Dubai and Qatar, online stores from ₹35,000, ads managed for ₹18,000 a month, films from ₹18,000.",
  alternates: { canonical: "/pricing" },
};

const FILMS: Row[] = [
  { name: "Cafe Reel Pack", what: "One visit of up to 2 hours, 3 reels with captions", price: "₹6,999", href: "/cafe-reels-rishikesh" },
  { name: "Homestay film", what: "Half a day, one film and 3 reels", price: "From ₹18,000", href: "/hotel-video-production-rishikesh#prices" },
  { name: "Hotel film", what: "One day, one film, 6 reels and 20 photos", price: "From ₹35,000", href: "/hotel-video-production-rishikesh#prices" },
  { name: "Resort or retreat film", what: "Two days, one film, 10 reels and 40 photos", price: "From ₹65,000", href: "/hotel-video-production-rishikesh#prices" },
];

const MONTHLY: Row[] = [
  { name: "Ads on Meta or Google", what: "We make the ads, run them and report every week. You pay the ad budget straight to Meta or Google.", price: "₹18,000 a month", href: "/services/social-media-marketing" },
  { name: "Social media management", what: "Depends on how many reels and posts you need, and whether we shoot them.", price: "Quote after a call", href: "/services/social-media-management" },
  { name: "Sidpin CRM", what: "Enquiries, bookings, bills and follow-ups in one app.", price: "Free plan, then from ₹999 a month", href: CRM_URL },
];

const PAYING = [
  { title: "You get a quote", text: "One fixed price in writing, with the dates and what is not included." },
  { title: "You pay an advance", text: "By UPI, card or net banking through Razorpay, or by bank transfer. Then we start." },
  { title: "You pay the balance at the end", text: "Before we hand over the final files or put the website live." },
];

const FAQ = [
  { q: "Why do some prices say \"From\"?", a: "Because a homestay with 4 rooms and a resort with 40 rooms are not the same work. After a call or a visit you get one fixed price, and it does not change unless you ask for more." },
  { q: "Are there costs I should know about?", a: "Ad budgets go straight to Meta or Google from your own account. Travel and stay outside Haridwar, Rishikesh and Dehradun are added to the quote. After the first year you pay for your own domain and hosting." },
  { q: "Can I stop a monthly service?", a: "Yes, with 30 days' written notice, unless your proposal says something different." },
  { q: "What if I cancel?", a: "Before work starts, we return the advance minus payment charges. After that, you pay for the work already done. The full rules are in our Refund Policy." },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead
          title="What it costs"
          text="Most brands start with a website and a film, then stay with us every month. You can also buy one thing at a time. Every quote is fixed and in writing before work begins."
        >
          <MainButton href="/website-development-cost-in-india">Work out my website price</MainButton>
          <TextLink href="#websites">See website plans</TextLink>
        </PageHead>

        <OfferBand title="For wellness and travel brands" />

        <section id="websites" className="scroll-mt-28 bg-surface-2">
          <div className={`${WRAP} py-16 md:py-24`}>
            <h2 className={H2} style={HEAD}>Websites</h2>
            <p className="mb-10 mt-5 max-w-[56ch] text-[17px] leading-relaxed text-fg-2">
              We build for businesses in India, and for businesses in Dubai and Qatar.
            </p>
            <WebsitePrices />
            <WebsiteCompare />
            <p className="mt-6 max-w-[64ch] text-[16px] leading-relaxed text-fg-2">
              &ldquo;Unlimited&rdquo; is subject to our{" "}
              <Link href="/fair-usage-policy" className="font-semibold text-brand underline-offset-4 hover:underline">Fair Usage Policy</Link>.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-8">
              <TextLink href="/website-development-cost-in-india">Work out your website price</TextLink>
              <TextLink href="/dubai-qatar-website-development">Websites for Dubai and Qatar</TextLink>
            </div>
          </div>
        </section>

        <Split title="Every month" text="Services that need steady work to be useful.">
          <Rows rows={MONTHLY} />
        </Split>

        <Split tint title="Films" text="One-time prices for shoots in Haridwar, Rishikesh and Dehradun.">
          <Rows rows={FILMS} />
        </Split>

        <Split title="How you pay" text="Clear steps, so there are no surprises on either side.">
          <Points items={PAYING} numbered />
          <div className="mt-5 flex flex-wrap gap-x-8">
            <TextLink href="/pay">Pay an invoice</TextLink>
            <TextLink href="/refund-policy">Refund Policy</TextLink>
          </div>
        </Split>

        <Split tint title="Questions about price">
          <Questions items={FAQ} />
          <MsmeNote className="mt-8 max-w-[62ch]" />
        </Split>

        <CallToAction
          title="Tell us what you need"
          text="Send your business name, your city and what you have in mind. You will get a fixed price in writing."
          href={whatsappUrl("Namaste Sidpin Digital, I would like a quote.\nBusiness name:\nCity:\nI need:")}
          label="Ask for a quote"
        />
      </main>
      <Footer />
    </>
  );
}
