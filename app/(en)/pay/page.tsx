import { rich, t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import { LockKeyhole } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BLUE, BODY, BUTTON, H1, HEAD, LINK, WRAP } from "@/components/shared/styles";
import { CALL_LABEL, CALL_URL } from "@/lib/enquiry";
import { bothLanguages } from "@/lib/share";

/**
 * /pay — clients pay a Sidpin Digital invoice online.
 * The button opens our Razorpay Payment Page, where the client enters the invoice number and amount.
 * NEXT_PUBLIC_RAZORPAY_PAYMENT_PAGE_URL on Vercel can replace the link. If it is not a Razorpay address, it is ignored.
 */

export const metadata: Metadata = {
  title: "Pay an Invoice | Sidpin Digital",
  description: "Pay your Sidpin Digital invoice online by UPI, card or net banking through Razorpay.",
  alternates: bothLanguages("/pay"),
};

const DEFAULT_URL = "https://rzp.io/rzp/kx5rrgkD";
const FROM_VERCEL = process.env.NEXT_PUBLIC_RAZORPAY_PAYMENT_PAGE_URL ?? "";
const PAY_URL = /^https:\/\/(pages\.razorpay\.com|rzp\.io)\//.test(FROM_VERCEL) ? FROM_VERCEL : DEFAULT_URL;

const STEPS = [
  { title: "Keep your invoice open", text: "You need the invoice number, such as INV/26-27/012, and the amount." },
  { title: "Pay on Razorpay's page", text: "Type the invoice number and the amount, then pay by UPI, card or net banking." },
  { title: "Get your receipt", text: "Razorpay emails it to you. We match the payment to your invoice and confirm it." },
];

const link = `font-semibold underline underline-offset-4 ${LINK}`;

export default function PayPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg">
        <section className="pb-[72px] pt-[124px] md:pb-[120px] md:pt-[176px]">
          <div className={`${WRAP} lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-16`}>
            <div>
              <h1 className={`${H1} text-fg`} style={HEAD}>
                {t("Pay an invoice")}
              </h1>
              <p className="mt-4 max-w-[560px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
                {t("If we sent you a payment link for this invoice, use that link. It already has the right amount.")}
              </p>
            </div>
            <aside className="mt-8 rounded-3xl bg-[#0C1424] p-6 text-white md:p-9 lg:row-span-2 lg:mt-0">
              <p className="text-[27px] font-semibold leading-tight tracking-tight" style={HEAD}>
                {t("Your invoice number and amount ready?")}
              </p>
              <a href={PAY_URL} target="_blank" rel="noopener noreferrer" className={`${BUTTON} ${BLUE} mt-6 w-full`} style={HEAD}>
                {t("Pay now")}
              </a>
              <p className="mt-3 flex items-start gap-2 text-[15px] leading-snug text-white/80" style={BODY}>
                <LockKeyhole size={17} aria-hidden className="mt-0.5 shrink-0" />
                {t("UPI, cards and net banking on Razorpay's secure page, in Indian rupees")}
              </p>
              <div className="mt-5 flex flex-col border-t border-white/20 pt-3 text-[17px] font-semibold" style={BODY}>
                <a href={CALL_URL} className="inline-flex min-h-[48px] w-fit items-center underline decoration-white/50 underline-offset-4 hover:decoration-white">
                  {t("Call {call_label}", { call_label: CALL_LABEL })}
                </a>
                <a href="mailto:sidpindigital@gmail.com" className="inline-flex min-h-[48px] w-fit items-center underline decoration-white/50 underline-offset-4 hover:decoration-white">
                  sidpindigital@gmail.com
                </a>
              </div>
            </aside>
            <div>
              <ol className="mt-10 border-t border-line lg:mt-12">
                {t(STEPS).map((step, index) => (
                  <li key={step.title} className="flex gap-5 border-b border-line py-5">
                    <span className={`w-7 shrink-0 text-[30px] font-semibold leading-none ${LINK}`} style={HEAD} aria-hidden>
                      {index + 1}
                    </span>
                    <span>
                      <span className="block text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
                        {step.title}
                      </span>
                      <span className="mt-1 block text-[17px] leading-relaxed text-fg-2" style={BODY}>
                        {step.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-[16px] leading-loose text-fg-2" style={BODY}>
                {rich("You enter your card and bank details on Razorpay's page, not here. Read our {0} and {1}. No invoice yet? {2}.", [<Link key="0" href="/refund-policy" className={link}>{t("refund policy")}</Link>, <Link key="1" href="/terms" className={link}>{t("terms")}</Link>, <Link key="2" href="/buy" className={link}>{t("See what you can buy online")}</Link>])}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
