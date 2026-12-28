import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BODY, HEAD, MainButton, MsmeNote, PageHead, Points, Questions, Split, TextLink, WRAP } from "@/components/site/Parts";
import { EMAIL, PHONE_INTERNATIONAL, PHONE_URL, whatsappUrl } from "@/lib/site";

/**
 * /pay: clients pay a Sidpin Digital invoice online, on Razorpay's own page.
 *
 * India: the Razorpay Payment Page below. NEXT_PUBLIC_RAZORPAY_PAYMENT_PAGE_URL can replace it.
 * Dubai, Qatar and other countries: set NEXT_PUBLIC_RAZORPAY_INTERNATIONAL_PAGE_URL to a Razorpay
 * Payment Page made in a foreign currency, after international payments are active on the Razorpay
 * account. Until then clients are asked to message us, and no button is shown.
 */

export const metadata: Metadata = {
  title: "Pay an Invoice | Sidpin Digital",
  description:
    "Pay your Sidpin Digital invoice online through Razorpay by UPI, card or net banking. Clients in Dubai and Qatar get a payment link for their invoice.",
  alternates: { canonical: "/pay" },
};

const isRazorpay = (url?: string): url is string => !!url && /^https:\/\/(pages\.razorpay\.com|rzp\.io)\//.test(url);

const INDIA_URL = process.env.NEXT_PUBLIC_RAZORPAY_PAYMENT_PAGE_URL || "https://rzp.io/rzp/kx5rrgkD";
const INTERNATIONAL_URL = process.env.NEXT_PUBLIC_RAZORPAY_INTERNATIONAL_PAGE_URL;

const ASK_FOR_LINK = whatsappUrl("Hello Sidpin Digital, please send me a payment link.\nInvoice number:\nAmount and currency:\nCountry:");

const STEPS = [
  { title: "Keep your invoice open", text: "You need the invoice number, for example INV/26-27/012, and the amount." },
  { title: "Pay on Razorpay's page", text: "Enter your details, the invoice number and the amount. Your card and bank details go to Razorpay, not to this website." },
  { title: "Get your receipt", text: "Razorpay emails you a receipt. We match the payment to your invoice and confirm it." },
];

const FAQ = [
  { q: "You sent me a payment link. Which one do I use?", a: "Use the link we sent you. It already has the right amount for your invoice." },
  { q: "How do I know the page is real?", a: "The address starts with rzp.io or razorpay.com and the page shows the name Sidpin Digital. We never ask for your card number, PIN or OTP on a call or on WhatsApp." },
  { q: "The money left my account but I got no receipt", a: "Send us the invoice number and the time of payment on WhatsApp. We will check it in Razorpay and tell you what happened." },
  { q: "Can I get a refund?", a: "It depends on how much of the work is done. The rules are in our Refund Policy, and approved refunds go back to the card or account you paid from." },
];

export default function PayPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <PageHead title="Pay an invoice" text="Pay your Sidpin Digital invoice online. Choose where you are paying from." />

        <section className={`${WRAP} grid gap-5 pb-16 md:grid-cols-2 md:pb-24`} aria-label="Ways to pay">
          <div className="flex flex-col items-start rounded-[28px] border border-line bg-surface p-7 md:p-10">
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] md:text-[34px]" style={HEAD}>In India</h2>
            <p className="mb-8 mt-3 max-w-[40ch] text-[17px] leading-relaxed text-fg-2">UPI, debit or credit card, net banking or wallet, in rupees.</p>
            <div className="mt-auto">
              {isRazorpay(INDIA_URL) ? (
                <MainButton href={INDIA_URL}>Pay in rupees</MainButton>
              ) : (
                <MainButton href={ASK_FOR_LINK}>Ask for a payment link</MainButton>
              )}
              <p className="mt-4 text-[16px] text-fg-2">Opens Razorpay&apos;s secure page.</p>
            </div>
          </div>
          <div className="flex flex-col items-start rounded-[28px] border border-line bg-surface p-7 md:p-10">
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] md:text-[34px]" style={HEAD}>In Dubai, Qatar or another country</h2>
            {isRazorpay(INTERNATIONAL_URL) ? (
              <>
                <p className="mb-8 mt-3 max-w-[42ch] text-[17px] leading-relaxed text-fg-2">Pay with a card from your own bank, in the currency on your invoice.</p>
                <div className="mt-auto">
                  <MainButton href={INTERNATIONAL_URL}>Pay by card</MainButton>
                  <p className="mt-4 text-[16px] text-fg-2">Opens Razorpay&apos;s secure page.</p>
                </div>
              </>
            ) : (
              <>
                <p className="mb-8 mt-3 max-w-[42ch] text-[17px] leading-relaxed text-fg-2">
                  Send us your invoice number and country. We reply with the way to pay that works with your bank.
                </p>
                <div className="mt-auto">
                  <MainButton href={ASK_FOR_LINK}>Ask how to pay</MainButton>
                  <p className="mt-4 text-[16px] text-fg-2">Opens WhatsApp with the message ready.</p>
                </div>
              </>
            )}
          </div>
        </section>

        <Split tint title="How it works">
          <Points items={STEPS} numbered />
        </Split>

        <Split title="Questions about a payment" text="Send us the invoice number and we will check it.">
          <Questions items={FAQ} />
          <div className="mt-8 text-[17px] leading-relaxed">
            <a href={PHONE_URL} className="inline-flex min-h-[44px] items-center font-semibold text-brand underline-offset-4 hover:underline">{PHONE_INTERNATIONAL}</a>
            <br />
            <a href={`mailto:${EMAIL}`} className="inline-flex min-h-[44px] items-center font-semibold text-brand underline-offset-4 hover:underline">{EMAIL}</a>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-8">
            <TextLink href="/refund-policy">Refund Policy</TextLink>
            <TextLink href="/terms">Terms of Service</TextLink>
          </div>
          <MsmeNote className="mt-6 max-w-[62ch]" />
        </Split>
      </main>
      <Footer />
    </>
  );
}
