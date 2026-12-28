import Link from "next/link";
import type { Service } from "@/lib/services";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import { SERVICE_EXTRAS } from "@/lib/serviceExtras";
import { BODY, CallToAction, HEAD, MainButton, MsmeNote, PageHead, Points, Questions, Split, TextLink, WRAP } from "@/components/site/Parts";
import { whatsappUrl } from "@/lib/site";

const STEPS = [
  { title: "We look first", text: "Send us your website, Instagram or idea. We tell you what we would do and what we would leave out. It is free." },
  { title: "You get one price in writing", text: "What you will receive, the dates and the price. Work starts after you agree and pay the advance." },
  { title: "You approve the work", text: "You see everything before it goes live, and the proposal says how many rounds of changes are included." },
  { title: "It belongs to you", text: "Files, accounts and logins are yours after the final payment." },
];

/** One layout for every /services/[slug] page. Words come from lib/services.ts and lib/serviceExtras.ts. */
export default function ServiceDetail({ service }: { service: Service }) {
  const extra = SERVICE_EXTRAS[service.slug] ?? {};
  const chat = whatsappUrl(`Namaste Sidpin Digital, I would like to know more about ${service.name}.\nBusiness name:\nCity:`);

  return (
    <main className="bg-bg text-fg" style={BODY}>
      <BreadcrumbJsonLd trail={[["Services", "/services"], [service.name, `/services/${service.slug}`]]} />
      <ServiceJsonLd name={service.name} description={extra.text ?? service.description} path={`/services/${service.slug}`} areas={["Haridwar", "Rishikesh", "Dehradun", "India"]} />
      <PageHead title={extra.title ?? service.heroTitle} text={extra.text ?? service.description}>
        <MainButton href={chat}>Ask us on WhatsApp</MainButton>
        <p className="max-w-[34ch] text-[17px] font-semibold leading-snug">{extra.price ?? "Fixed quote after a short call"}</p>
      </PageHead>

      {extra.work && (
        <section className={`${WRAP} pb-16 md:pb-24`}>
          <Link href={extra.work.href} className="group block">
            <span className="block overflow-hidden rounded-[28px] border border-line bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={extra.work.image} alt={extra.work.name} width={1280} height={720} className="aspect-video w-full object-cover object-top md:aspect-[2/1]" />
            </span>
            <span className="mt-4 block text-[18px] font-semibold transition-colors duration-200 group-hover:text-brand" style={HEAD}>{extra.work.name}</span>
          </Link>
        </section>
      )}

      <Split tint title="What you can ask us for">
        <Points items={service.offerings.map((o) => ({ title: o.title, text: o.description }))} />
        <div className="mt-5 flex flex-wrap gap-x-8">
          {extra.more?.map((m) => <TextLink key={m.href} href={m.href}>{m.name}</TextLink>)}
          <TextLink href="/pricing">See our prices</TextLink>
        </div>
      </Split>

      <Split title="How it works">
        <Points items={STEPS} numbered />
      </Split>

      <Split tint title="Questions people ask">
        <Questions items={service.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        <MsmeNote className="mt-8 max-w-[62ch]" />
      </Split>

      <CallToAction
        title="Tell us where you are today"
        text="We will tell you what we would do first, what it costs, and whether we are the right team for it."
        href={chat}
        label="Message us on WhatsApp"
      />
    </main>
  );
}
