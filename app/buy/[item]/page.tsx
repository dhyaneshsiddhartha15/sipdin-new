import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, LockKeyhole } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Faq, { type FaqItem } from "@/components/shared/Faq";
import { BLUE, BODY, BUTTON, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import { BUY_ITEMS, getBuyItem, payLink, rupees } from "@/lib/buy";
import { buildEnquiry, CALL_LABEL, CALL_URL } from "@/lib/enquiry";
import { REVIEW_COUNT, REVIEW_RATING, REVIEWS_URL } from "@/lib/reviews";

type Props = { params: Promise<{ item: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BUY_ITEMS.filter((item) => !item.page).map((item) => ({ item: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getBuyItem((await params).item);
  if (!item) return { title: "Buy online | Sidpin Digital" };
  return {
    title: `${item.name}: ${rupees(item.price)} | Sidpin Digital`,
    description: `${item.line} ${rupees(item.price)}${item.per ? ` ${item.per}` : ""}. Pay online by UPI, card or net banking.`,
    alternates: { canonical: `/buy/${item.slug}` },
  };
}

export default async function BuyPage({ params }: Props) {
  const item = getBuyItem((await params).item);
  if (!item) notFound();
  const price = rupees(item.price);
  const ask = buildEnquiry(item.dateFirst ? `Hello Sidpin Digital, I want the ${item.name} (${price}).\nMy property and city: \nGood dates for me: ` : `Hello Sidpin Digital, I have a question about the ${item.name} (${price}).\nMy business: \nMy question: `, {}).chat;
  const paid = buildEnquiry(`Hello Sidpin Digital, I have paid ${price} for the ${item.name}.\nName used for the payment: \nMy business and city: `, {}).chat;

  const steps = item.inside ? [
    { title: "Make it, free", text: "Pick a design, type your name and change what you like. You see the finished website before you pay." },
    { title: `Pay ${price} in the builder`, text: "Press Get it online. Razorpay's page opens with the amount filled in." },
    { title: "Take it", text: item.afterPayment },
  ] : [
    ...(item.dateFirst ? [{ title: "Agree a date", text: "Message us first, so we can keep the day for you." }] : []),
    { title: `Pay ${price}`, text: "Razorpay's page opens with the amount and the item filled in. Add your name, email and phone, then pay." },
    { title: "Tell us it's done", text: "Send us one message, so we know who you are. Razorpay emails your receipt." },
    { title: "We start", text: item.afterPayment },
  ];

  const questions: FaqItem[] = [
    { q: "What if I change my mind?", a: <>If you cancel before we start, we refund your money minus the payment charges. After that, you pay for the work already done. Read the <Link href="/refund-policy" className={`font-semibold underline underline-offset-4 ${LINK}`}>refund policy</Link>.</> },
    { q: "What if I need more than this?", a: "We tell you before we start, with the extra price in writing. You can say yes, stay with this one, or cancel." },
    { q: "Can I pay an advance instead?", a: "Yes. Message us, and we write a small proposal with an advance now and the balance before the final delivery." },
    { q: "Is GST added?", a: "No. Sidpin Digital is not registered for GST at present, so you pay exactly the price you see." },
    { q: "Is it safe to pay here?", a: "You enter your card or UPI details on Razorpay's page, not on this website. We never see them." },
  ];

  return (
    <>
      <Navbar />
      <main dir="ltr" lang="en">
        <section className="bg-bg pb-[56px] pt-[112px] md:pb-[88px] md:pt-[152px]">
          <div className={WRAP}>
            <Link href="/buy" className="inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium text-fg-2 hover:text-fg" style={BODY}>
              <ArrowLeft size={17} aria-hidden /> Everything you can buy online
            </Link>
            <div className="mt-3 lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-16">
              <div>
                <h1 className={`${H1} text-fg`} style={HEAD}>
                  {item.name}
                </h1>
                <p className="mt-4 max-w-[600px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
                  {item.line}
                </p>
                <p className="mt-4 text-[34px] font-semibold leading-none tracking-tight text-fg lg:hidden" style={HEAD}>
                  {price}
                </p>
                <h2 className="mt-8 text-[24px] font-semibold tracking-tight text-fg md:mt-12 md:text-[28px]" style={HEAD}>
                  What you get
                </h2>
                <ul className="mt-3 border-t border-line">
                  {item.gets.map((get) => (
                    <li key={get} className="flex gap-3 border-b border-line py-3.5 text-[17px] leading-snug text-fg" style={BODY}>
                      <Check size={20} aria-hidden className={`mt-0.5 shrink-0 ${LINK}`} />
                      {get}
                    </li>
                  ))}
                </ul>
                <h2 className="mt-8 text-[20px] font-semibold tracking-tight text-fg" style={HEAD}>
                  Not included
                </h2>
                <p className="mt-2 max-w-[600px] text-[17px] leading-relaxed text-fg-2" style={BODY}>
                  {item.notIncluded}
                </p>
              </div>

              <aside className="mt-10 rounded-3xl bg-[#0C1424] p-6 text-white md:p-9 lg:sticky lg:top-28 lg:mt-0">
                <p className="text-[52px] font-semibold leading-none tracking-tight md:text-[60px]" style={HEAD}>
                  {price}
                </p>
                <p className="mt-2 text-[17px] text-white/85" style={BODY}>
                  {item.per ?? "one payment"}, no GST added
                </p>
                {item.dateFirst && (
                  <a href={ask} target="_blank" rel="noopener noreferrer" className={`${BUTTON} mt-6 w-full bg-white text-[#14183A] hover:bg-white/90`} style={HEAD}>
                    1. Agree a date
                  </a>
                )}
                {item.inside ? (
                  <Link href={item.inside} className={`${BUTTON} ${BLUE} mt-6 w-full`} style={HEAD}>
                    Make it now, pay at the end
                  </Link>
                ) : (
                  <a href={payLink(item)} target="_blank" rel="noopener noreferrer" className={`${BUTTON} ${BLUE} ${item.dateFirst ? "mt-3" : "mt-6"} w-full`} style={HEAD}>
                    {item.dateFirst ? "2. " : ""}Pay {price}
                  </a>
                )}
                <p className="mt-3 flex items-start gap-2 text-[15px] leading-snug text-white/80" style={BODY}>
                  <LockKeyhole size={17} aria-hidden className="mt-0.5 shrink-0" />
                  UPI, cards and net banking on Razorpay&apos;s secure page
                </p>
                <div className="mt-5 flex flex-col border-t border-white/20 pt-3 text-[17px] font-semibold" style={BODY}>
                  {!item.dateFirst && (
                    <a href={ask} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] w-fit items-center underline decoration-white/50 underline-offset-4 hover:decoration-white">
                      Ask a question first
                    </a>
                  )}
                  <a href={CALL_URL} className="inline-flex min-h-[48px] w-fit items-center underline decoration-white/50 underline-offset-4 hover:decoration-white">
                    Call {CALL_LABEL}
                  </a>
                  <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] w-fit items-center underline decoration-white/50 underline-offset-4 hover:decoration-white">
                    Rated {REVIEW_RATING} in {REVIEW_COUNT} Google reviews
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className={`bg-surface ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              What happens next
            </h2>
            <ol className={`mt-6 grid md:mt-9 md:gap-8 ${steps.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 border-t border-line py-5 md:block">
                  <span className={`text-[34px] font-semibold leading-none md:text-[44px] ${LINK}`} style={HEAD} aria-hidden>
                    {index + 1}
                  </span>
                  <span className="block md:mt-4">
                    <span className="block text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
                      {step.title}
                    </span>
                    <span className="mt-1.5 block text-[17px] leading-relaxed text-fg-2" style={BODY}>
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            {!item.inside && (
              <a href={paid} target="_blank" rel="noopener noreferrer" className={`${BUTTON} mt-5 w-full border border-fg/40 text-fg hover:border-fg sm:w-auto`} style={HEAD}>
                I have paid. Tell Sidpin Digital
              </a>
            )}
          </div>
        </section>

        <section className={`bg-bg ${PAD}`}>
          <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
            <div>
              <h2 className={`${H2} text-fg`} style={HEAD}>
                Before you pay
              </h2>
              <Link href={item.more.href} className={`mt-3 inline-flex min-h-[48px] items-center text-[17px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                {item.more.label}
              </Link>
            </div>
            <div className="mt-5 lg:mt-0">
              <Faq items={questions} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
