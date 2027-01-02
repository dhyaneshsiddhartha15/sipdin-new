"use client";

import { t } from "#i18n";
import { useState, type FormEvent } from "react";
import EnquiryReady from "@/components/contact/EnquiryReady";
import { buildEnquiry, openChat, type Enquiry } from "@/lib/enquiry";

export default function SolarEnquiryForm() {
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "");
    const ready = buildEnquiry(t("Namaste, I want a free page check for my solar business."), {
      Name: get("name"),
      Business: get("business"),
      Phone: get("phone"),
      City: get("city"),
      "Website or Instagram": get("link"),
    });
    openChat(ready);
    setEnquiry(ready);
  }

  const input = "mt-1.5 w-full rounded-xl border border-[#d6dae4] bg-white px-4 py-3 text-[16px] text-[#1a1a1a] outline-none focus-visible:ring-2 focus-visible:ring-[#4169e1]";
  const label = "block text-[14px] font-medium text-[#1a1a1a]";

  if (enquiry) {
    return (
      <div className="h-fit rounded-3xl bg-white p-7">
        <EnquiryReady enquiry={enquiry} light />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="h-fit rounded-3xl bg-white p-7">
      <h2 className="text-[24px] font-semibold text-[#1a1a1a]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>{t("Get a free page check")}</h2>
      <div className="mt-5 space-y-4">
        <label className={label}>{t("Your name")}<input className={input} name="name" required autoComplete="name" /></label>
        <label className={label}>{t("Business name")}<input className={input} name="business" required autoComplete="organization" /></label>
        <label className={label}>{t("Phone or WhatsApp")}<input className={input} name="phone" type="tel" required pattern="[0-9+ ()\-]{10,18}" title={t("Enter a 10-digit phone number")} autoComplete="tel" /></label>
        <label className={label}>{t("City")}<input className={input} name="city" required autoComplete="address-level2" /></label>
        <label className={label}>{t("Website or Instagram (optional)")}<input className={input} name="link" /></label>
      </div>
      <button type="submit" className="mt-6 min-h-[54px] w-full cursor-pointer rounded-full bg-[#4169e1] px-6 text-[16px] font-semibold text-white hover:bg-[#3557c4]">
        {t("Get my free check on WhatsApp")}
      </button>
      <p className="mt-3 text-center text-[14px] text-[#4a4a4a]">{t("We only use your details to contact you about this.")}</p>
    </form>
  );
}
