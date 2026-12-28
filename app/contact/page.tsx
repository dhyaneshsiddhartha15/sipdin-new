import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/contact/ContactForm";
import { BODY, H2, HEAD, MsmeNote, TextLink, WRAP } from "@/components/site/Parts";
import { EMAIL, GOOGLE_REVIEWS_URL, PHONE_INTERNATIONAL, PHONE_URL, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Sidpin Digital, Haripur Kalan near Haridwar",
  description:
    "Message Sidpin Digital on WhatsApp, call +91 74538 69244 or visit our office in Haripur Kalan, between Haridwar and Rishikesh, Uttarakhand 249205.",
  alternates: { canonical: "/contact" },
};

const DIRECTIONS =
  "https://www.google.com/maps?daddr=First+Floor,+Birla+Farm,+Haripur+Kalan,+Haridwar,+Motichur+Range,+Uttarakhand+249205";

const LINK = "inline-flex min-h-[44px] items-center text-[20px] font-semibold underline-offset-4 hover:underline";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg text-fg" style={BODY}>
        <section className={`${WRAP} grid gap-12 pb-16 pt-36 md:pb-24 md:pt-48 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
          <div>
            <h1 className="max-w-[12ch] text-balance font-semibold leading-[1.03] tracking-[-0.03em]" style={{ ...HEAD, fontSize: "clamp(40px, 5.2vw, 72px)" }}>
              Tell us about your business
            </h1>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed text-fg-2">
              WhatsApp is the quickest way to reach us. Fill in what you like here, and it opens as a message ready to send.
            </p>
            <dl className="mt-10 border-b border-line">
              <div className="border-t border-line py-5">
                <dt className="text-[16px] text-fg-2">WhatsApp</dt>
                <dd>
                  <a href={whatsappUrl("Namaste Sidpin Digital,")} target="_blank" rel="noopener noreferrer" className={LINK} style={HEAD}>{PHONE_INTERNATIONAL}</a>
                </dd>
              </div>
              <div className="border-t border-line py-5">
                <dt className="text-[16px] text-fg-2">Call</dt>
                <dd><a href={PHONE_URL} className={LINK} style={HEAD}>{PHONE_INTERNATIONAL}</a></dd>
              </div>
              <div className="border-t border-line py-5">
                <dt className="text-[16px] text-fg-2">Email</dt>
                <dd><a href={`mailto:${EMAIL}`} className={`${LINK} break-all`} style={HEAD}>{EMAIL}</a></dd>
              </div>
            </dl>
          </div>
          <ContactForm canSend={Boolean(process.env.SMTP_USER && process.env.SMTP_PASS)} />
        </section>

        <section className="bg-surface-2">
          <div className={`${WRAP} grid gap-10 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
            <div>
              <h2 className={H2} style={HEAD}>Visit us</h2>
              <address className="mt-5 max-w-[34ch] text-[18px] not-italic leading-relaxed text-fg-2">
                1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Uttarakhand 249205, India
              </address>
              <p className="mt-4 max-w-[40ch] text-[16px] leading-relaxed text-fg-2">Between Haridwar and Rishikesh. Please call before you come, because we are often out on a shoot.</p>
              <div className="mt-4 flex flex-col">
                <TextLink href={DIRECTIONS}>Get directions</TextLink>
                <TextLink href={GOOGLE_REVIEWS_URL}>See us on Google Maps</TextLink>
              </div>
              <MsmeNote className="mt-8 max-w-[44ch]" />
            </div>
            <iframe
              title="Map to the Sidpin Digital office in Haripur Kalan"
              src="https://maps.google.com/maps?q=First%20Floor%2C%20Birla%20Farm%2C%20Haripur%20Kalan%2C%20Haridwar%2C%20Motichur%20Range%2C%20Uttarakhand%20249205&z=14&output=embed"
              className="block h-[380px] w-full rounded-[24px] border border-line bg-surface md:h-[520px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
