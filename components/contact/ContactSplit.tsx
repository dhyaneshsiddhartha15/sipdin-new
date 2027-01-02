"use client";

import { t } from "#i18n";
import { useState } from "react";
import { MapPin } from "lucide-react";
import FluidCanvas from "./FluidCanvas";
import EnquiryReady from "./EnquiryReady";
import { OPEN_HOURS } from "@/lib/office";
import { buildEnquiry, CALL_LABEL, CALL_URL, openChat, type Enquiry } from "@/lib/enquiry";

const interests = [
  "Website",
  "Online store",
  "Mobile app",
  "CRM",
  "Google or Meta ads",
  "SEO",
  "Social media",
  "Video",
  "Design",
  "AI automation",
  "Not sure yet",
];

const FIELD =
  "mt-1 w-full border-0 border-b border-line bg-transparent py-3 font-['Inter'] text-[17px] text-fg outline-none transition-colors hover:border-fg/50 focus:border-fg";
const LABEL = "block font-['Inter'] text-[16px] font-medium text-fg";

export default function ContactSplit() {
  const [selected, setSelected] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [message, setMessage] = useState("");
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);

  const toggle = (item: string) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ready = buildEnquiry(t("Hello Sidpin Digital, I have a project to discuss."), {
      Name: name,
      "Business and city": business,
      "I need": selected.join(", "),
      "About the project": message,
    });
    openChat(ready);
    setEnquiry(ready);
  };

  return (
    <>
    <section className="relative flex flex-col lg:flex-row min-h-screen">
      <style>{`
        @keyframes sidpin-blob-a {
          0%, 100% { transform: translate(-15%, -10%) rotate(0deg) scale(1); }
          50% { transform: translate(10%, 15%) rotate(40deg) scale(1.25); }
        }
        @keyframes sidpin-blob-b {
          0%, 100% { transform: translate(20%, 25%) rotate(0deg) scale(1.1); }
          50% { transform: translate(-10%, -15%) rotate(-35deg) scale(0.9); }
        }
        @keyframes sidpin-blob-c {
          0%, 100% { transform: translate(-25%, 30%) rotate(0deg) scale(1.2); }
          50% { transform: translate(15%, -20%) rotate(30deg) scale(1); }
        }
      `}</style>

      {/* Left — fluid gradient panel */}
      <div className="relative min-h-[400px] md:min-h-[460px] lg:min-h-screen lg:w-[55%] overflow-hidden bg-[#e9edfb] dark:bg-[#05060f] flex">
        {/* Animated iridescent blobs */}
        <div
          aria-hidden="true"
          className="absolute -inset-[20%] opacity-80 dark:opacity-95"
          style={{
            background:
              "radial-gradient(closest-side, #4169E1 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "sidpin-blob-a 18s ease-in-out infinite",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -inset-[20%] opacity-65 dark:opacity-80"
          style={{
            background:
              "radial-gradient(closest-side at 70% 30%, #9b5cff 0%, transparent 65%)",
            filter: "blur(70px)",
            animation: "sidpin-blob-b 22s ease-in-out infinite",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -inset-[20%] opacity-55 dark:opacity-70"
          style={{
            background:
              "radial-gradient(closest-side at 30% 70%, #35d6c2 0%, transparent 60%)",
            filter: "blur(80px)",
            animation: "sidpin-blob-c 26s ease-in-out infinite",
          }}
        />
        {/* Liquid-chrome shader (covers the blob fallback when WebGL is available) */}
        <FluidCanvas />

        {/* Veil so text stays readable in both themes */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/40 dark:from-[#05060f]/10 dark:to-[#05060f]/45"
        />

        {/* Copy */}
        <div className="relative z-10 flex flex-col justify-between w-full px-[24px] pb-10 pt-32 md:px-[64px] lg:pb-14 lg:pt-40">
          <div>
            <h1 className="max-w-xl text-balance font-['Hanken_Grotesk'] text-[40px] font-semibold leading-[1.06] tracking-tight text-[#101528] md:text-[64px] dark:text-white">
              {t("Tell us what you need")}
            </h1>
            <p className="mt-4 max-w-[420px] font-['Inter'] text-[18px] leading-relaxed text-[#101528] md:text-[20px] dark:text-white">
              {t("The first talk is free. You get an honest answer, a price in writing and no pressure.")}
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 font-['Hanken_Grotesk'] text-[17px] font-semibold">
            <a href={buildEnquiry(t("Hello Sidpin Digital, I would like to talk about my business."), {}).chat} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center rounded-full bg-[#101528] px-6 text-white transition-opacity duration-200 hover:opacity-90 dark:bg-white dark:text-[#101528]">
              {t("WhatsApp")}
            </a>
            <a href={CALL_URL} className="inline-flex min-h-[52px] items-center rounded-full bg-white/85 px-6 text-[#101528] transition-colors duration-200 hover:bg-white">
              {t("Call")}
            </a>
            <a href="mailto:sidpindigital@gmail.com" className="inline-flex min-h-[52px] items-center rounded-full bg-white/85 px-6 text-[#101528] transition-colors duration-200 hover:bg-white">
              {t("Email")}
            </a>
          </div>
        </div>
      </div>

      {/* Right — form panel */}
      <div className="lg:w-[45%] bg-surface dark:bg-[#0a0a0f] flex items-center">
        <div className="mx-auto w-full max-w-[560px] px-[24px] pb-16 pt-12 md:px-[56px] lg:pt-44">
          {enquiry ? (
            <EnquiryReady enquiry={enquiry} onEdit={() => setEnquiry(null)} />
          ) : (
            <form onSubmit={handleSubmit}>
              <fieldset>
                <legend className={LABEL}>{t("What do you need?")}</legend>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {t(interests).map((item) => {
                    const active = selected.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        suppressHydrationWarning
                        onClick={() => toggle(item)}
                        className={`min-h-[44px] cursor-pointer rounded-sm border px-4 font-['Inter'] text-[15px] transition-colors duration-200 ${
                          active
                            ? "border-fg bg-fg font-semibold text-surface dark:text-black"
                            : "border-line text-fg-2 hover:border-fg/60 hover:text-fg"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-9 space-y-7">
                <label className={LABEL}>
                  {t("Your name")}
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    suppressHydrationWarning
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={FIELD}
                  />
                </label>
                <label className={LABEL}>
                  {t("Your business and city")}{" "}<span className="font-normal text-fg-2">{t("(optional)")}</span>
                  <input
                    type="text"
                    autoComplete="organization"
                    suppressHydrationWarning
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    className={FIELD}
                  />
                </label>
                <label className={LABEL}>
                  {t("About your project")}{" "}<span className="font-normal text-fg-2">{t("(optional)")}</span>
                  <textarea
                    rows={3}
                    suppressHydrationWarning
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`${FIELD} resize-none`}
                  />
                </label>
              </div>

              <button
                type="submit"
                suppressHydrationWarning
                className="mt-9 min-h-[54px] w-full cursor-pointer rounded-sm bg-fg px-10 font-['Inter'] text-[17px] font-semibold text-surface transition-opacity duration-200 hover:opacity-90 sm:w-auto dark:text-black"
              >
                {t("Send on WhatsApp")}
              </button>
              <p className="mt-4 font-['Inter'] text-[15px] leading-relaxed text-fg-2">
                {t("WhatsApp opens with your message already written. You can read it before you send it, and add photos or files there.")}
              </p>
              <p className="mt-2 font-['Inter'] text-[15px] text-fg-2">
                {t("Prefer to talk?")}{" "}
                <a href={CALL_URL} className="inline-flex min-h-[44px] items-center font-semibold text-fg underline underline-offset-4">
                  {t("Call {call_label}", { call_label: CALL_LABEL })}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>

    {/* Map band */}
    <section className="bg-surface dark:bg-[#0a0a0f]">
      <div className="mx-auto max-w-[1400px] px-[24px] md:px-[56px] pb-24 pt-14 md:pt-20">
        <div className="flex flex-col gap-3 mb-8">
          <div className="flex items-center gap-3 text-fg">
            <MapPin size={20} strokeWidth={2.2} className="text-[#4169E1]" />
            <h2 className="font-['Hanken_Grotesk'] text-[26px] md:text-[32px] font-bold">
              {t("Visit our office")}
            </h2>
          </div>
          <p className="font-['Inter'] text-[17px] leading-relaxed text-fg-2 max-w-xl">
            {t("1st Floor, Birla Farm, Miyawalai Dharamshala, Haripur Kalan, Uttarakhand 249205, India")}
          </p>
          <p className="font-['Inter'] text-[17px] leading-relaxed text-fg-2 max-w-xl">
            {t("{open_hours} Please message us before you come, because we are often out on a shoot.", { open_hours: t(OPEN_HOURS) })}
          </p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_20px_60px_-24px_rgba(65,105,225,0.35)]">
          <p className="absolute inset-0 grid place-items-center text-[17px] text-fg-2">{t("Loading the map…")}</p>
          <iframe
            title={t("Sidpin Digital office location")}
            src="https://maps.google.com/maps?q=First%20Floor%2C%20Birla%20Farm%2C%20Haripur%20Kalan%2C%20Haridwar%2C%20Motichur%20Range%2C%20Uttarakhand%20249205&z=15&output=embed"
            className="relative block w-full h-[380px] md:h-[460px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <a
          href="https://www.google.com/maps?daddr=First+Floor,+Birla+Farm,+Haripur+Kalan,+Haridwar,+Motichur+Range,+Uttarakhand+249205"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[48px] items-center gap-2 font-['Inter'] text-[17px] font-semibold text-[#4169E1] hover:underline"
        >
          {t("Get directions")}
          <span aria-hidden="true" className="rtl:inline-block rtl:-scale-x-100">→</span>
        </a>
      </div>
    </section>
    </>
  );
}
