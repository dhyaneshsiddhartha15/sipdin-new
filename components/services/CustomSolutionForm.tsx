"use client";

import { lang, rich, t } from "#i18n";
import { useState } from "react";
import { Puzzle } from "lucide-react";
import EnquiryReady from "@/components/contact/EnquiryReady";
import { buildEnquiry, openChat, type Enquiry } from "@/lib/enquiry";

export default function CustomSolutionForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ready = buildEnquiry(t("Hello Sidpin Digital, I need help with a project."), {
      Name: name,
      Phone: phone,
      Email: email,
      "About the project": message,
    });
    openChat(ready);
    setEnquiry(ready);
  };

  const inputClass =
    "w-full bg-white border border-[#e5e2da] rounded-[4px] px-4 py-3 font-['Inter'] text-[16px] text-[#1A1A1A] placeholder:text-[#6b675e] outline-none focus:border-[#4169E1] transition-colors";

  return (
    <div className="relative">
      {/* Decorations */}
      <span
        aria-hidden="true"
        className="absolute -top-16 -start-10 w-4 h-4 rounded-full bg-[#1D6FF2]"
      />
      <Puzzle aria-hidden size={92} fill="currentColor" className="absolute -top-20 end-2 rotate-12 text-[#1D6FF2]" />
      <span
        aria-hidden="true"
        className="absolute top-1/2 -end-8 w-2 h-2 rounded-full bg-[#F0813C]"
      />

      {/* "Fill the form" handwritten label + arrow */}
      <div className="absolute -top-12 -start-2 flex items-start gap-1 select-none" aria-hidden="true">
        <span
          className="text-[15px] font-semibold text-[#1A1A1A] -rotate-12 leading-tight"
          style={{ fontFamily: lang() === "ar" ? "Inter, sans-serif" : "'Segoe Script', 'Comic Sans MS', cursive" }}
        >
          {rich("Fill the{0}form", [<br key="0" />])}
        </span>
        <svg width="52" height="46" viewBox="0 0 52 46" fill="none" className="mt-3">
          <path
            d="M4 4 C 18 10, 30 24, 44 38"
            stroke="#1A1A1A"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M44 38 l-10 -3 M44 38 l-2 -10"
            stroke="#1A1A1A"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Card */}
      {enquiry ? (
        <div className="relative rounded-lg bg-[#F6F6F4] p-8 shadow-[0_20px_60px_-30px_rgba(26,26,26,0.25)] md:p-10">
          <EnquiryReady enquiry={enquiry} onEdit={() => setEnquiry(null)} light />
        </div>
      ) : (
      <form
        onSubmit={handleSubmit}
        className="relative bg-[#F6F6F4] rounded-lg p-8 md:p-10 shadow-[0_20px_60px_-30px_rgba(26,26,26,0.25)]"
      >
        <div className="space-y-4 mb-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("Your name")}
            aria-label={t("Your name")}
            autoComplete="name"
            className={inputClass}
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("Your email (optional)")}
            aria-label={t("Your email (optional)")}
            autoComplete="email"
            className={inputClass}
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t("Your phone (optional)")}
            aria-label={t("Your phone (optional)")}
            autoComplete="tel"
            className={inputClass}
          />
          <textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t("Tell us about your project")}
            aria-label={t("Tell us about your project")}
            rows={4}
            className={`${inputClass} resize-y`}
          />
        </div>

        <button
          type="submit"
          className="min-h-[50px] w-full cursor-pointer rounded-[4px] bg-[#4169E1] px-6 font-['Inter'] text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-[#3557c4]"
        >
          {t("Send on WhatsApp")}
        </button>

        <p className="mt-4 font-['Inter'] text-[15px] leading-relaxed text-[#4a4a4a]">
          {t("WhatsApp opens with your message already written. You can read it before you send it.")}
        </p>
      </form>
      )}
    </div>
  );
}
