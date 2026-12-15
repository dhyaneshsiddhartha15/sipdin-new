"use client";

import { useState, type FormEvent } from "react";
import { sendForm } from "@/lib/sendForm";

const PHONE = "917453869244";

export default function SolarEnquiryForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [waUrl, setWaUrl] = useState(`https://wa.me/${PHONE}`);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const fields = { Name: get("name"), "Business name": get("business"), Phone: get("phone"), City: get("city"), "Website or Instagram": get("link") };
    const text = `Namaste, I want a free page check for my solar business.\nName: ${fields.Name}\nBusiness: ${fields["Business name"]}\nCity: ${fields.City}\nLink: ${fields["Website or Instagram"] || "none"}`;
    setWaUrl(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`);
    setState("sending");
    const res = await sendForm("Solar enquiry page", fields);
    setState(res.ok ? "sent" : "error");
  }

  const input = "mt-1.5 w-full rounded-xl border border-[#d6dae4] bg-white px-4 py-3 text-[16px] text-[#1a1a1a] outline-none focus-visible:ring-2 focus-visible:ring-[#4169e1]";
  const label = "block text-[14px] font-medium text-[#1a1a1a]";

  if (state === "sent") {
    return (
      <div className="h-fit rounded-3xl bg-white p-7 text-[#1a1a1a]" role="status">
        <h2 className="text-[24px] font-semibold" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>We have your details</h2>
        <p className="mt-2 text-[16px] leading-relaxed text-[#4a4a4a]">We will check your page and call you. Want to talk sooner?</p>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="mt-5 flex justify-center rounded-full bg-[#4169e1] px-6 py-3.5 text-[16px] font-semibold text-white">Message us on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="h-fit rounded-3xl bg-white p-7">
      <h2 className="text-[24px] font-semibold text-[#1a1a1a]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>Get a free page check</h2>
      <div className="mt-5 space-y-4">
        <label className={label}>Your name<input className={input} name="name" required autoComplete="name" /></label>
        <label className={label}>Business name<input className={input} name="business" required autoComplete="organization" /></label>
        <label className={label}>Phone or WhatsApp<input className={input} name="phone" type="tel" required pattern="[0-9+ ()\-]{10,18}" title="Enter a 10-digit phone number" autoComplete="tel" /></label>
        <label className={label}>City<input className={input} name="city" required autoComplete="address-level2" /></label>
        <label className={label}>Website or Instagram (optional)<input className={input} name="link" /></label>
      </div>
      {state === "error" && (
        <p className="mt-4 text-[15px] leading-relaxed text-[#991b1b]" role="alert">
          The form could not be sent. <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Send the same details on WhatsApp</a>.
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="mt-6 w-full rounded-full bg-[#4169e1] px-6 py-4 text-[16px] font-semibold text-white disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Get my free check"}
      </button>
      <p className="mt-3 text-center text-[13px] text-[#4a4a4a]">We only use your details to contact you about this.</p>
    </form>
  );
}
