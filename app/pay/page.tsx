import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

/**
 * /pay — clients pay a SIDPIN invoice online.
 * The button opens SIDPIN's Razorpay Payment Page, where the client enters the invoice number and amount.
 * The link defaults to SIDPIN's page below; NEXT_PUBLIC_RAZORPAY_PAYMENT_PAGE_URL on Vercel can replace it.
 * If the link is not a Razorpay address, the page asks clients to contact SIDPIN instead.
 */

export const metadata: Metadata = {
  title: "Pay an Invoice | Sidpin Digital",
  description: "Pay your Sidpin Digital invoice online by UPI, card or net banking through Razorpay.",
  alternates: { canonical: "/pay" },
};

// SIDPIN's Razorpay Payment Page ("Pay a Sidpin Digital invoice"). Override with NEXT_PUBLIC_RAZORPAY_PAYMENT_PAGE_URL if it changes.
const PAY_URL = process.env.NEXT_PUBLIC_RAZORPAY_PAYMENT_PAGE_URL || "https://rzp.io/rzp/kx5rrgkD";
const payUrlOk = /^https:\/\/(pages\.razorpay\.com|rzp\.io)\//.test(PAY_URL);

const STEPS = [
  { n: "01", title: "Keep your invoice ready", text: "You need the invoice number (for example INV/26-27/012) and the amount you are paying." },
  { n: "02", title: "Pay securely", text: "Click Pay now. On the Razorpay page, enter your details, the invoice number and the amount, then pay by UPI, card or net banking." },
  { n: "03", title: "Get your receipt", text: "Razorpay emails you a receipt. We match the payment to your invoice and confirm it." },
];

export default function PayPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <section className="relative overflow-hidden rounded-b-[40px] bg-[#12245c] pb-14 pt-32 md:rounded-b-[52px] md:pb-16 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(1100px 420px at 12% -30%, rgba(65,105,225,0.65), transparent), radial-gradient(800px 420px at 100% 130%, rgba(65,105,225,0.4), transparent)",
            }}
          />
          <div className="relative mx-auto max-w-[1120px] px-[24px] md:px-[40px]">
            <span className="text-[11px] font-semibold uppercase tracking-[0.4em] text-white/60" style={{ fontFamily: "Geist, sans-serif" }}>
              Payments
            </span>
            <h1 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-tight text-white md:text-[62px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
              Pay an invoice
            </h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/70" style={{ fontFamily: "Inter, sans-serif" }}>
              Pay your Sidpin Digital invoice online by UPI, debit or credit card, or net banking.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[1120px] px-[24px] py-16 md:px-[40px] md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
            <div>
              <ol className="space-y-8">
                {STEPS.map((s) => (
                  <li key={s.n} className="flex gap-5">
                    <span className="text-[13px] font-semibold tracking-[0.2em] text-brand" style={{ fontFamily: "Geist, sans-serif" }}>
                      {s.n}
                    </span>
                    <div>
                      <h2 className="text-[20px] font-bold text-[#1a1a1a]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                        {s.title}
                      </h2>
                      <p className="mt-1.5 text-[16px] leading-relaxed text-[#4a4a4a]" style={{ fontFamily: "Inter, sans-serif" }}>
                        {s.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-12 rounded-2xl bg-[#f3f5fb] p-6 text-[15px] leading-relaxed text-[#4a4a4a]" style={{ fontFamily: "Inter, sans-serif" }}>
                <p>
                  <b className="text-[#1a1a1a]">Got a payment link from us?</b> If we sent you a link on WhatsApp or email for a specific invoice, use that link. It already has the
                  right amount.
                </p>
                <p className="mt-3">
                  Payments are processed by Razorpay. Your card and bank details are entered on Razorpay&apos;s page, not on this website. See our{" "}
                  <Link href="/refund-policy" className="font-semibold text-brand hover:underline">
                    Cancellation and Refund Policy
                  </Link>{" "}
                  and{" "}
                  <Link href="/terms" className="font-semibold text-brand hover:underline">
                    Terms of Service
                  </Link>
                  .
                </p>
              </div>
            </div>

            <aside className="order-first h-fit rounded-3xl lg:order-none border border-[#d6dae4] p-8 shadow-[0_20px_60px_-30px_rgba(18,36,92,0.35)] lg:sticky lg:top-28">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9a9a9a]" style={{ fontFamily: "Geist, sans-serif" }}>
                Pay online
              </p>
              {payUrlOk ? (
                <>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#4a4a4a]" style={{ fontFamily: "Inter, sans-serif" }}>
                    UPI, cards, net banking and wallets. Amounts in Indian Rupees.
                  </p>
                  <a
                    href={PAY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex w-full items-center justify-center rounded-full bg-brand px-6 py-4 text-[16px] font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    Pay now
                  </a>
                  <p className="mt-3 text-center text-[13px] text-[#9a9a9a]" style={{ fontFamily: "Inter, sans-serif" }}>
                    Opens Razorpay&apos;s secure payment page
                  </p>
                </>
              ) : (
                <p className="mt-3 text-[16px] leading-relaxed text-[#4a4a4a]" style={{ fontFamily: "Inter, sans-serif" }}>
                  Online payment is being set up. To pay an invoice now, contact us and we will send you a payment link.
                </p>
              )}
              <div className="mt-8 border-t border-[#e5e7ee] pt-6 text-[14px] leading-relaxed text-[#4a4a4a]" style={{ fontFamily: "Inter, sans-serif" }}>
                <p className="font-semibold text-[#1a1a1a]">Questions about a payment?</p>
                <p className="mt-1">
                  <a href="mailto:sidpindigital@gmail.com" className="text-brand hover:underline">
                    sidpindigital@gmail.com
                  </a>
                  <br />
                  <a href="tel:+917453869244" className="text-brand hover:underline">
                    +91 74538 69244
                  </a>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
