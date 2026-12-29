/**
 * ServiceDetail — the template for every /services/[slug] page. All words come from lib/services.ts.
 *
 * The order follows the questions a visitor has: what is it and what does it cost, what do I get,
 * have you done this before, how much exactly, what happens next, what do others say, what am I
 * still worried about, what do I do now.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plus, Star } from "lucide-react";
import Films from "@/components/work/Films";
import WorkCard from "@/components/work/WorkCard";
import ServicePricer from "@/components/pricing/ServicePricer";
import { WORK } from "@/lib/clientWork";
import { buildEnquiry, CALL_LABEL, CALL_URL } from "@/lib/enquiry";
import { GOOGLE_REVIEWS, REVIEW_COUNT, REVIEW_RATING, REVIEWS_URL } from "@/lib/reviews";
import type { Service, ServiceCategory } from "@/lib/services";
import StartPrice from "./StartPrice";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };
const H2 = "text-balance text-[33px] font-semibold leading-[1.1] tracking-tight md:text-[48px]";
const WRAP = "mx-auto max-w-[1200px] px-[20px] md:px-[40px]";
const PAD = "py-[56px] md:py-[96px]";
const MAIN_BUTTON = "inline-flex min-h-[56px] items-center justify-center rounded-full px-8 text-center text-[17px] font-semibold transition-colors duration-200";

const STEPS = [
  { title: "Tell us what you need", text: "On WhatsApp or on a call. It's free." },
  { title: "Get the price in writing", text: "The work, the price and the dates. Then you decide." },
  { title: "We make it, you check it", text: "You see it and ask for changes before it goes out." },
];

function Steps() {
  return (
    <ol className="space-y-5">
      {STEPS.map((step, i) => (
        <li key={step.title} className="flex gap-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2A3CE8] text-[16px] font-semibold text-white" style={HEAD}>
            {i + 1}
          </span>
          <span>
            <span className="block text-[19px] font-semibold leading-tight text-fg" style={HEAD}>
              {step.title}
            </span>
            <span className="mt-1 block text-[16px] leading-relaxed text-fg-2" style={BODY}>
              {step.text}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function PriceLine({ service }: { service: Service }) {
  if (service.price.kind === "plans" && service.price.start) return <>{service.price.start}</>;
  if (service.price.kind === "plans") return <StartPrice service={service.price.service} />;
  if (service.price.kind === "list") return <>{service.price.start ?? service.price.rows[0].price}</>;
  return null;
}

function Prices({ service, chat }: { service: Service; chat: string }) {
  const { price } = service;
  if (price.kind === "plans") {
    return (
      <section className={`bg-[#0a0618] text-white ${PAD}`} id="price">
        <div className={WRAP}>
          <h2 className={H2} style={HEAD}>
            What it costs
          </h2>
          <p className="mb-7 mt-3 max-w-[640px] text-[17px] leading-relaxed text-white/85 md:text-[19px]" style={BODY}>
            Choose your business to see your price. You get the exact amount in writing before any work starts.
          </p>
          <ServicePricer only={price.service} />
        </div>
      </section>
    );
  }
  return (
    <section className={`bg-surface-2/50 ${PAD}`} id="price">
      <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
        <div>
          <h2 className={`${H2} text-fg`} style={HEAD}>
            What it costs
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-2" style={BODY}>
            {price.kind === "list" ? price.note : price.text}
          </p>
          <div className="mt-6 hidden lg:block">
            <a href={chat} target="_blank" rel="noopener noreferrer" className={`${MAIN_BUTTON} bg-[#2A3CE8] text-white hover:bg-[#1F2DB8]`} style={HEAD}>
              Ask for a price
            </a>
          </div>
        </div>
        {price.kind === "list" ? (
          <ul className="mt-7 border-t border-line lg:mt-0">
            {price.rows.map((row) => (
              <li key={row.name} className="border-b border-line py-5 md:grid md:grid-cols-[1fr_auto] md:gap-8">
                <div>
                  <h3 className="text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
                    {row.name}
                  </h3>
                  <p className="mt-1 text-[16px] leading-relaxed text-fg-2" style={BODY}>
                    {row.text}
                  </p>
                  {row.href && (
                    <Link href={row.href} className="inline-flex min-h-[44px] items-center gap-1 text-[16px] font-semibold text-[#2A3CE8] dark:text-[#8CA6FF]" style={BODY}>
                      See what you get <ArrowRight size={16} aria-hidden />
                    </Link>
                  )}
                </div>
                <p className="mt-2 whitespace-nowrap text-[22px] font-semibold text-fg md:mt-0 md:text-right" style={HEAD}>
                  {row.price}
                </p>
              </li>
            ))}
          </ul>
        ) : service.image ? (
          <div className="mt-8 lg:mt-0">
            <Steps />
          </div>
        ) : null}
        <div className="mt-7 lg:hidden">
          <a href={chat} target="_blank" rel="noopener noreferrer" className={`${MAIN_BUTTON} w-full bg-[#2A3CE8] text-white hover:bg-[#1F2DB8] sm:w-auto`} style={HEAD}>
            Ask for a price
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetail({ service, category }: { service: Service; category: ServiceCategory }) {
  const chat = buildEnquiry(`Hello Sidpin Digital, I would like to know more about ${service.ask}.\nWhat I run: `, {}).chat;
  const others = category.services.filter((other) => other.slug !== service.slug);
  const hasPrice = service.price.kind !== "ask";

  return (
    <main dir="ltr" lang="en">
      {/* What it is, what it costs, one clear button */}
      <section className="bg-bg pb-[56px] pt-[112px] md:pb-[88px] md:pt-[168px]">
        <div className={`${WRAP} grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16`}>
          <div>
            <nav aria-label="Breadcrumb" className="text-[15px] text-fg-2" style={BODY}>
              <Link href="/services" className="-my-3 inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-fg">
                Services
              </Link>
              <span aria-hidden> / </span>
              <span aria-current="page">{service.name}</span>
            </nav>
            <h1 className="mt-4 text-balance text-[38px] font-semibold leading-[1.06] tracking-tight text-fg md:text-[58px]" style={HEAD}>
              {service.title}
            </h1>
            <p className="mt-4 max-w-[560px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {service.line}
            </p>
            {hasPrice && (
              <p className="mt-5 text-[22px] font-semibold text-fg md:text-[24px]" style={HEAD}>
                <PriceLine service={service} />
              </p>
            )}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={chat} target="_blank" rel="noopener noreferrer" className={`${MAIN_BUTTON} bg-[#2A3CE8] text-white hover:bg-[#1F2DB8]`} style={HEAD}>
                Message us on WhatsApp
              </a>
              {hasPrice && (
                <a href="#price" className={`${MAIN_BUTTON} border border-fg/30 text-fg hover:border-fg`} style={HEAD}>
                  See prices
                </a>
              )}
            </div>
            <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[16px] text-fg" style={BODY}>
              <Star size={19} aria-hidden className="fill-[#F5A800] text-[#F5A800]" />
              <span className="underline decoration-fg/40 underline-offset-4">
                {REVIEW_RATING} from {REVIEW_COUNT} Google reviews
              </span>
            </a>
          </div>
          {service.image ? (
            <div className="relative aspect-video overflow-hidden rounded-3xl bg-surface-2 ring-1 ring-fg/10">
              <Image src={service.image.src} alt={service.image.alt} fill priority sizes="(max-width: 1024px) 100vw, 560px" className="object-cover object-top" />
            </div>
          ) : (
            <div className="rounded-3xl bg-[#EEF1FF] p-6 md:p-10 dark:bg-[#121A38]">
              <h2 className="mb-6 text-[25px] font-semibold tracking-tight text-fg md:text-[30px]" style={HEAD}>
                How it starts
              </h2>
              <Steps />
            </div>
          )}
        </div>
      </section>

      {/* What you get */}
      <section className={`border-t border-line bg-surface ${PAD}`}>
        <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
          <h2 className={`${H2} text-fg`} style={HEAD}>
            What you get
          </h2>
          <ul className="mt-6 border-t border-line lg:mt-0">
            {service.gets.map((item) => (
              <li key={item.title} className="flex gap-4 border-b border-line py-5">
                <Check size={24} aria-hidden className="mt-0.5 shrink-0 text-[#2A3CE8] dark:text-[#8CA6FF]" />
                <div>
                  <h3 className="text-[20px] font-semibold leading-tight text-fg md:text-[22px]" style={HEAD}>
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[16px] leading-relaxed text-fg-2 md:text-[17px]" style={BODY}>
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work we really did */}
      {(service.films || service.work) && (
        <section className={`bg-[#0A0F24] text-white ${PAD}`}>
          <div className={WRAP}>
            <h2 className={H2} style={HEAD}>
              Work we have done
            </h2>
            {service.films && (
              <div className="mt-8">
                <Films dark />
              </div>
            )}
            {service.work && (
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4">
                {service.work.map((key) => (
                  <WorkCard key={key} item={WORK[key]} dark />
                ))}
              </div>
            )}
            <Link href="/case-studies" className="mt-7 inline-flex min-h-[48px] items-center text-[17px] font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white" style={BODY}>
              See all our work
            </Link>
          </div>
        </section>
      )}

      <Prices service={service} chat={chat} />

      {/* Real reviews */}
      <section className={`bg-[#F6F1EA] text-[#17130C] dark:bg-[#14110B] dark:text-[#F6F1EA] ${PAD}`}>
        <div className={WRAP}>
          <h2 className={H2} style={HEAD}>
            What people say on Google
          </h2>
          <ul className="mt-6 grid md:mt-8 md:grid-cols-3 md:gap-x-10">
            {GOOGLE_REVIEWS.slice(0, 3).map((review) => (
              <li key={review.name} className="border-t border-current/20 py-5">
                <figure>
                  <blockquote className="text-[20px] font-medium leading-snug" style={HEAD}>
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-2 text-[16px]" style={BODY}>
                    <span className="font-semibold">{review.name}</span>
                    <span className="block opacity-80">{review.about}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center text-[17px] font-semibold underline underline-offset-4" style={BODY}>
            Read all {REVIEW_COUNT} reviews
          </a>
        </div>
      </section>

      {/* Questions, then one last clear step */}
      <section className={`bg-bg ${PAD}`}>
        <div className={WRAP}>
          <div className="lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <h2 className={`${H2} text-fg`} style={HEAD}>
              Questions people ask
            </h2>
            <div className="mt-6 border-t border-line lg:mt-0">
              {service.faqs.map((faq) => (
                <details key={faq.q} className="group border-b border-line">
                  <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[19px] font-semibold leading-snug text-fg [&::-webkit-details-marker]:hidden" style={HEAD}>
                    {faq.q}
                    <Plus size={22} aria-hidden className="shrink-0 text-[#2A3CE8] transition-transform duration-200 group-open:rotate-45 dark:text-[#8CA6FF]" />
                  </summary>
                  <p className="max-w-[640px] pb-5 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-3xl bg-[#2A3CE8] px-6 py-10 text-white md:mt-20 md:px-14 md:py-14">
            <h2 className="max-w-[720px] text-balance text-[31px] font-semibold leading-[1.12] tracking-tight md:text-[44px]" style={HEAD}>
              Tell us what you run. We&apos;ll tell you where to start.
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed" style={BODY}>
              The first talk is free, even if you only have a question.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={chat} target="_blank" rel="noopener noreferrer" className={`${MAIN_BUTTON} bg-white text-[#14183A] hover:bg-white/90`} style={HEAD}>
                Message us on WhatsApp
              </a>
              <a href={CALL_URL} className={`${MAIN_BUTTON} border border-white/70 hover:border-white`} style={HEAD}>
                Call {CALL_LABEL}
              </a>
            </div>
          </div>

          <div className="mt-12 md:mt-16">
            <h2 className="text-[22px] font-semibold text-fg md:text-[26px]" style={HEAD}>
              People also ask us for
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link href={`/services/${other.slug}`} className="inline-flex min-h-[46px] items-center rounded-full border border-fg/25 px-5 text-[16px] font-medium text-fg transition-colors duration-200 hover:border-fg" style={HEAD}>
                    {other.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="inline-flex min-h-[46px] items-center rounded-full bg-fg px-5 text-[16px] font-medium text-surface dark:text-black" style={HEAD}>
                  All services
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
