"use client";

import { useState } from "react";
import { sendForm } from "@/lib/sendForm";
import { whatsappUrl } from "@/lib/site";

const NEEDS = ["Website", "Online store", "Ads", "Google and Maps", "Social media", "Film or reels", "CRM", "Something else"];

const FIELD =
  "mt-2 min-h-[54px] w-full rounded-2xl border border-line bg-bg px-4 text-[17px] text-fg outline-none transition-colors duration-200 hover:border-fg/40 focus-visible:border-[#2a3ce8] focus-visible:ring-2 focus-visible:ring-[#2a3ce8]/30";

/** Enquiry form. Name and phone are enough. The rest is optional. */
export default function ContactForm() {
  const [needs, setNeeds] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  /** What the visitor typed, kept so a failed message can still reach us on WhatsApp. */
  const [backup, setBackup] = useState("");

  const toggle = (n: string) => setNeeds((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (k: string) => String(data.get(k) ?? "").trim();
    setStatus("sending");
    const fields = {
      Name: value("name"),
      "Phone or WhatsApp": value("phone"),
      Email: value("email"),
      "Business and city": value("business"),
      Needs: needs.join(", "),
      Message: value("message"),
    };
    setBackup(Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n"));
    const res = await sendForm("Website enquiry", fields);
    if (res.ok) {
      setStatus("sent");
      setNeeds([]);
      form.reset();
    } else {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit} className="rounded-[28px] border border-line bg-surface p-6 md:p-10">
      <fieldset>
        <legend className="text-[16px] font-semibold">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {NEEDS.map((n) => {
            const on = needs.includes(n);
            return (
              <button
                key={n}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(n)}
                className={`min-h-[44px] cursor-pointer rounded-full border px-4 text-[16px] font-medium transition-colors duration-200 ${
                  on ? "border-[#2a3ce8] bg-[#2a3ce8] text-white" : "border-line text-fg-2 hover:border-fg/40 hover:text-fg"
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <label className="block text-[16px] font-semibold">
          Your name
          <input name="name" required autoComplete="name" className={`${FIELD} font-normal`} />
        </label>
        <label className="block text-[16px] font-semibold">
          Phone or WhatsApp
          <input name="phone" type="tel" required autoComplete="tel" className={`${FIELD} font-normal`} />
        </label>
        <label className="block text-[16px] font-semibold">
          Business and city
          <input name="business" autoComplete="organization" className={`${FIELD} font-normal`} />
        </label>
        <label className="block text-[16px] font-semibold">
          Email <span className="font-normal text-fg-2">(optional)</span>
          <input name="email" type="email" autoComplete="email" className={`${FIELD} font-normal`} />
        </label>
        <label className="block text-[16px] font-semibold sm:col-span-2">
          Anything we should know? <span className="font-normal text-fg-2">(optional)</span>
          <textarea name="message" rows={4} className={`${FIELD} py-3.5 font-normal`} />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-full bg-[#2a3ce8] px-8 text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-[#1f2db8] disabled:cursor-wait disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending" : "Send"}
      </button>
      <p role="status" className="mt-4 text-[16px] leading-relaxed">
        {status === "sent" && "Thank you. Your message has reached us and we will call or write to you."}
        {status === "error" && (
          <span className="text-[#b3261e] dark:text-[#ff9b94]">
            Sorry, the form could not be sent.{" "}
            <a href={whatsappUrl(backup)} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
              Send the same message on WhatsApp
            </a>
          </span>
        )}
      </p>
    </form>
  );
}
