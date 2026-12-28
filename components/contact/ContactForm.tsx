"use client";

import { useState } from "react";
import { sendForm } from "@/lib/sendForm";
import { EMAIL, whatsappUrl } from "@/lib/site";

const NEEDS = ["Website", "Online store", "Ads", "Google and Maps", "Social media", "Film or reels", "CRM", "Something else"];

const FIELD =
  "mt-2 min-h-[54px] w-full rounded-2xl border border-line bg-bg px-4 text-[17px] text-fg outline-none transition-colors duration-200 hover:border-fg/40 focus-visible:border-[#2a3ce8] focus-visible:ring-2 focus-visible:ring-[#2a3ce8]/30";
const MAIN =
  "inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-full bg-[#2a3ce8] px-8 text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-[#1f2db8] disabled:cursor-wait disabled:opacity-60 sm:w-auto";
const SECOND =
  "inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-full border border-line px-7 text-[17px] font-semibold text-fg transition-colors duration-200 hover:border-fg/40 sm:w-auto";

type Way = "whatsapp" | "email" | "site";

/**
 * Enquiry form. Name and phone are enough. The rest is optional.
 * WhatsApp always works, because it opens with the message already written.
 * `canSend` is true once the email settings are in place: then the website sends the message itself.
 */
export default function ContactForm({ canSend = false }: { canSend?: boolean }) {
  const [needs, setNeeds] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "opened" | "error">("idle");
  /** What the visitor typed, kept so the message can always be sent another way. */
  const [link, setLink] = useState("");

  const toggle = (n: string) => setNeeds((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const way = (button?.value || (canSend ? "site" : "whatsapp")) as Way;
    const data = new FormData(form);
    const value = (k: string) => String(data.get(k) ?? "").trim();
    const fields = {
      Name: value("name"),
      "Phone or WhatsApp": value("phone"),
      Email: value("email"),
      "Business and city": value("business"),
      Needs: needs.join(", "),
      Message: value("message"),
    };
    const words = Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
    const chat = whatsappUrl(`Namaste Sidpin Digital,\n${words}`);

    if (way === "site") {
      setLink(chat);
      setStatus("sending");
      const res = await sendForm("Website enquiry", fields);
      if (!res.ok) return setStatus("error");
      setStatus("sent");
      setNeeds([]);
      form.reset();
      return;
    }
    if (way === "email") {
      const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry from ${fields.Name}`)}&body=${encodeURIComponent(words)}`;
      setLink(mail);
      setStatus("opened");
      window.location.href = mail;
      return;
    }
    setLink(chat);
    setStatus("opened");
    window.open(chat, "_blank", "noopener,noreferrer");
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

      <div className="mt-8 flex flex-wrap gap-3">
        {canSend && <button type="submit" value="site" disabled={status === "sending"} className={MAIN}>{status === "sending" ? "Sending" : "Send"}</button>}
        <button type="submit" value="whatsapp" className={canSend ? SECOND : MAIN}>Send on WhatsApp</button>
        {!canSend && <button type="submit" value="email" className={SECOND}>Send by email</button>}
      </div>
      <p role="status" className="mt-4 text-[16px] leading-relaxed text-fg-2">
        {status === "idle" && !canSend && "Your message opens ready to send. You can read it before it goes."}
        {status === "sent" && "Thank you. Your message has reached us and we will call or write to you."}
        {status === "opened" && (
          <>
            Your message is ready. Press send there and it reaches us. If nothing opened,{" "}
            <a href={link} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline underline-offset-4">open it here</a>.
          </>
        )}
        {status === "error" && (
          <span className="text-[#b3261e] dark:text-[#ff9b94]">
            Sorry, the form could not be sent.{" "}
            <a href={link} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Send the same message on WhatsApp</a>
          </span>
        )}
      </p>
    </form>
  );
}
