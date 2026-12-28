import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PriceFinder from "@/components/pricing/PriceFinder";
import WebsiteCompare from "@/components/pricing/WebsiteCompare";
import WebsitePrices from "@/components/pricing/WebsitePrices";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import { BODY, CallToAction, H2, HEAD, PageHead, Points, Questions, Split, TextLink, WRAP } from "@/components/site/Parts";
import { whatsappUrl } from "@/lib/site";

const PATH = "/website-development-cost-in-india";
const DESCRIPTION =
  "What a website costs in India with Sidpin Digital: ₹15,000 for 6 pages, ₹25,000 for 15 and from ₹40,000 with booking or payment. Answer three questions for your price.";

export const metadata: Metadata = {
  title: "Website Development Cost in India: Real Prices | Sidpin Digital",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: "What a website costs in India", description: DESCRIPTION, url: PATH, images: ["/share-home.jpg"] },
};

const CHANGES = [
  { title: "How many pages", text: "Each page needs words, pictures, design and testing. Six good pages do more for you than twenty thin ones." },
  { title: "What people can do on it", text: "Reading and messaging you is simple. Booking, paying and buying need more building, more testing and more care." },
  { title: "Who writes the words and takes the photos", text: "If you have them ready, you save money and weeks. If not, we can write them and shoot them." },
  { title: "Languages and branches", text: "Every language is a second set of pages, and somebody has to check each one." },
  { title: "Whether you can edit it yourself", text: "A website you can change on your own costs a little more now and less every month after." },
];

const CHECK = [
  { title: "Whose name is the domain in?", text: "It should be yours. If a company keeps it, you cannot leave them." },
  { title: "What do I pay in the second year?", text: "Ask for the yearly price of the domain and the hosting in writing before you say yes to the first year." },
  { title: "Do I get the code and the logins?", text: "After the final payment, everything should be handed to you." },
  { title: "How many changes are included?", text: "\"Unlimited\" often has a small rule behind it. Ask to read the rule." },
  { title: "Can I open three websites you built?", text: "Open them on your own phone, on mobile data. You will know in ten seconds." },
];

const FAQ = [
  { q: "How much does a 20 page website cost in India?", a: "With us, from ₹40,000. Our ₹25,000 plan covers up to 15 pages, so 20 pages go into the next plan. If some of your 20 pages say almost the same thing, we will suggest fewer pages and a lower price." },
  { q: "What does a simple 5 or 6 page website cost?", a: "₹15,000, paid once. It includes a contact form, WhatsApp, Google Maps, and the domain and hosting for the first year." },
  { q: "Why are some quotes ₹5,000 and others in lakhs?", a: "At the low end you usually get a ready design with your name on it. At the high end you pay for software, a bigger team and many meetings. Most small businesses need something in between: designed for them, fast on a phone and easy to update." },
  { q: "Is GST added to these prices?", a: "No. Sidpin Digital is not registered for GST at present, so no tax is added." },
  { q: "How long does a website take?", a: "2 to 4 weeks for most business websites, once we have your words, photos and logo. Stores and custom work take longer, and your quote has the date on it." },
  { q: "Do I pay everything at the start?", a: "No. You pay an advance to begin and the balance before the website goes live." },
];

const CHAT = whatsappUrl("Namaste Sidpin Digital, I want a price for a website.\nBusiness name:\nCity:\nWebsite now, if any:\nWhat it should do:");

export default function WebsiteCostPage() {
  return (
    <>
      <Navbar />
      <ServiceJsonLd name="Website development" description={DESCRIPTION} path={PATH} areas={["India"]} />
      <BreadcrumbJsonLd trail={[["Pricing", "/pricing"], ["Website development cost in India", PATH]]} />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead
          title="What a website costs in India"
          text="We charge ₹15,000 for up to 6 pages, ₹25,000 for up to 15, and from ₹40,000 when people book or pay on it. Online stores start at ₹35,000. Answer three questions to see yours."
        />
        <section className={`${WRAP} pb-16 md:pb-24`} aria-label="Work out your website price"><PriceFinder /></section>

        <Split tint title="What changes the price" text="This is true for any company you ask, not only us.">
          <Points items={CHANGES} />
        </Split>

        <section className={`${WRAP} py-16 md:py-24`} aria-labelledby="plans">
          <h2 id="plans" className={`${H2} mb-10`} style={HEAD}>Our three website plans</h2>
          <WebsitePrices only="india" />
          <WebsiteCompare />
          <div className="mt-5 flex flex-wrap gap-x-8">
            <TextLink href="/hotel-website-design">Websites for hotels</TextLink>
            <TextLink href="/dubai-qatar-website-development">Prices for Dubai and Qatar</TextLink>
          </div>
        </section>

        <Split tint title="Five questions to ask before you pay anyone" text="Send these to every company you are comparing. The answers tell you more than the price.">
          <Points items={CHECK} numbered />
        </Split>

        <Split title="Questions about website cost">
          <Questions items={FAQ} />
        </Split>

        <CallToAction
          title="Already have a quote?"
          text="Send it to us. We will tell you what is missing from it, even if you go with the other company."
          href={CHAT}
          label="Send it on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
