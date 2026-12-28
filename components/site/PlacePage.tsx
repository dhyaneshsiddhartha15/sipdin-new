import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import { BODY, CallToAction, MainButton, MsmeNote, PageHead, Points, Questions, Rows, Split, TextLink, type Point, type Question, type Row } from "@/components/site/Parts";
import { GOOGLE_REVIEWS_URL, whatsappUrl } from "@/lib/site";

/**
 * Layout for a page about one city. Each city has its own work, advice and questions.
 * Do not add a city unless there is real work or real local knowledge to put on it.
 */
export type Place = {
  city: string;
  path: string;
  description: string;
  title: string;
  text: string;
  services: { title: string; text: string; rows: Row[] };
  advice: { title: string; text: string; items: Point[] };
  questions: Question[];
};

export default function PlacePage({ place, work }: { place: Place; work: ReactNode }) {
  const chat = whatsappUrl(`Namaste Sidpin Digital, please do a free check for my business in ${place.city}.\nBusiness name:\nInstagram, website or Google listing:`);
  return (
    <>
      <Navbar />
      <ServiceJsonLd name={place.title} description={place.description} path={place.path} areas={[place.city, "Uttarakhand"]} />
      <BreadcrumbJsonLd trail={[[place.city, place.path]]} />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead title={place.title} text={place.text}>
          <MainButton href={chat}>Get a free check</MainButton>
          <TextLink href={GOOGLE_REVIEWS_URL}>Read our Google reviews</TextLink>
        </PageHead>
        {work}
        <Split title={place.services.title} text={place.services.text}>
          <Rows rows={place.services.rows} />
        </Split>
        <Split tint title={place.advice.title} text={place.advice.text}>
          <Points items={place.advice.items} numbered />
        </Split>
        <Split title={`Questions from ${place.city}`}>
          <Questions items={place.questions} />
          <MsmeNote className="mt-8 max-w-[62ch]" />
        </Split>
        <CallToAction
          title="Start with a free check"
          text="Send your business name on WhatsApp. We open your Google listing, Instagram and website the way a customer would, and tell you what to fix first."
          href={chat}
          label="Message us on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
