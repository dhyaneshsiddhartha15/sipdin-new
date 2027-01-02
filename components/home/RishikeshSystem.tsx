"use client";

/**
 * RishikeshSystem — replaces the old list of industries.
 *
 * An owner picks their business and sees their own problem, then how one enquiry
 * travels through one system: found, trusted, messaged, and kept in one place.
 * The words live in lib/rishikeshSystem.ts. Every panel is in the page for search
 * engines; only the chosen one is shown.
 */

import { lang, t } from "#i18n";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "@/i18n/Link";
import { BedDouble, Coffee, Flower2, MessageCircle, Mountain, Play, Sparkles, Store, type LucideIcon } from "lucide-react";
import { RISHIKESH_BUSINESSES, type RishikeshBusiness } from "@/lib/rishikeshSystem";
import { buildEnquiry } from "@/lib/enquiry";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

const ICONS: Record<string, LucideIcon> = {
  yoga: Flower2,
  hotel: BedDouble,
  cafe: Coffee,
  tours: Mountain,
  teacher: Sparkles,
  shop: Store,
};

const PROMISES = [
  { title: "One team", text: "Filming, design, website and ads work together, because the same team does them." },
  { title: "One place", text: "Enquiries, bookings, bills and follow-ups stay in one app in your hand." },
  { title: "One monthly payment", text: "We look at your business first, then agree the amount with you in writing before we start." },
];

/** Hills, the Ganga and a hanging bridge, drawn for this section. */
function GangaScene() {
  return (
    <svg viewBox="0 0 320 118" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="320" height="118" fill="#FFE3C2" />
      <circle cx="232" cy="34" r="17" fill="#FFB765" />
      <path d="M0 62 L46 26 L88 56 L132 18 L182 58 L226 34 L274 60 L320 30 V118 H0 Z" fill="#9DB4E8" />
      <path d="M0 78 L38 50 L84 80 L128 58 L160 82 L206 56 L254 82 L320 52 V118 H0 Z" fill="#4E6FC4" />
      <path d="M0 86 H320 V118 H0 Z" fill="#59B7C6" />
      <path d="M20 94 H92 M150 91 H236 M252 97 H306" stroke="#BDE9EE" strokeWidth="1.6" strokeLinecap="round" />
      <g stroke="#22305E" fill="none">
        <path d="M52 44 V88 M268 44 V88" strokeWidth="4" />
        <path d="M0 62 L52 46 Q160 96 268 46 L320 62" strokeWidth="1.8" />
        <path d="M0 78 H320" strokeWidth="2.6" />
        <path d="M76 56 V78 M100 64 V78 M124 69 V78 M148 71 V78 M172 71 V78 M196 69 V78 M220 64 V78 M244 56 V78" strokeWidth="1" />
      </g>
    </svg>
  );
}

/** Small picture of one step. All four are examples, not real customers. */
function StepPicture({ step, business }: { step: number; business: RishikeshBusiness }) {
  const { example } = business;
  const box = "h-[118px] overflow-hidden rounded-2xl border border-line bg-bg";
  if (step === 0) {
    return (
      <div className={`${box} relative`}>
        <GangaScene />
        <span className="absolute left-1/2 top-[38%] grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#2A3CE8]">
          <Play size={20} fill="currentColor" className="ms-0.5" />
        </span>
        <span className="absolute inset-x-0 bottom-0 bg-[#0C1430]/85 px-4 py-1.5 text-[14px] font-medium text-white" style={BODY}>
          {example.reel}
        </span>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className={box}>
        <div className="flex gap-1.5 border-b border-line px-4 py-2.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-line" />
          ))}
        </div>
        <div className="px-4 py-3">
          <p className="text-[16px] font-semibold text-fg" style={HEAD}>
            {example.page}
          </p>
          <div className="mt-2.5 flex gap-2">
            {example.pageItems.map((item) => (
              <span key={item} className="rounded-lg bg-[#4169E1]/10 px-2.5 py-1.5 text-[13px] font-medium text-[#2A3CE8] dark:bg-[#6E8CFF]/15 dark:text-[#A9BCFF]" style={BODY}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className={`${box} flex flex-col justify-center gap-2 px-4 text-[14px] leading-snug`} style={BODY}>
        <p className="max-w-[94%] self-start rounded-2xl rounded-es-sm bg-surface px-3 py-2 text-fg ring-1 ring-line">{example.ask}</p>
        <p className="max-w-[94%] self-end rounded-2xl rounded-ee-sm bg-[#D9FDD3] px-3 py-2 text-[#10301A]">{example.reply}</p>
      </div>
    );
  }
  return (
    <ul className={`${box} flex flex-col justify-center divide-y divide-line px-4 text-[14px]`} style={BODY}>
      {example.list.map(([who, state]) => (
        <li key={who} className="flex items-center justify-between gap-3 py-2">
          <span className="truncate text-fg">{who}</span>
          <span className={`shrink-0 font-semibold ${state === t("Reply today") ? "text-[#B45309] dark:text-[#FBBF24]" : "text-[#15803D] dark:text-[#6EE7A0]"}`}>{state}</span>
        </li>
      ))}
    </ul>
  );
}

function Panel({ business, active }: { business: RishikeshBusiness; active: boolean }) {
  const { proof, more } = business;
  const chat = buildEnquiry(t("Namaste Sidpin Digital. {run} in Rishikesh. Please show me how your system would work for us.\nOur Instagram or website: ", { run: business.run }), {}).chat;

  return (
    <div role="tabpanel" id={`rs-panel-${business.key}`} aria-labelledby={`rs-tab-${business.key}`} hidden={!active}>
      <div className="rounded-3xl border border-line bg-surface p-5 md:p-10">
        <div className="max-w-[760px]">
          <h3 className="text-balance text-[27px] font-semibold leading-[1.15] tracking-tight text-fg md:text-[38px]" style={HEAD}>
            <span className="block">{business.headline}</span>
            <span className="block text-[#2A3CE8] dark:text-[#8CA6FF]">{t("We look after the rest.")}</span>
          </h3>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-2 md:text-[18px]" style={BODY}>
            {business.problem}
          </p>
        </div>

        {/* One enquiry, four steps */}
        <ol className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {business.steps.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2A3CE8] text-[15px] font-semibold text-white" style={HEAD}>
                  {i + 1}
                </span>
                <h4 className="text-[19px] font-semibold text-fg" style={HEAD}>
                  {step.title}
                </h4>
                {i < 3 && <span aria-hidden className="hidden h-px flex-1 bg-[#4169E1]/35 lg:block" />}
              </div>
              <p className="mt-2 text-[16px] leading-relaxed text-fg-2 lg:min-h-[78px]" style={BODY}>
                {step.text}
              </p>
              <div className="mt-3" aria-hidden>
                <StepPicture step={i} business={business} />
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[14px] text-fg-2" style={BODY}>
          {t("These pictures are examples.")}
        </p>

        <div className={`mt-8 grid gap-7 border-t border-line pt-8 lg:items-center ${proof ? "lg:grid-cols-2 lg:gap-12" : ""}`}>
          {proof && (
            <figure className="flex flex-col gap-4 sm:flex-row sm:items-center">
              {proof.image && (
                <Image src={proof.image} alt={proof.alt ?? ""} width={960} height={540} sizes="(max-width: 640px) 100vw, 240px" className="aspect-video w-full rounded-2xl object-cover sm:w-[240px]" />
              )}
              {proof.logos && (
                <span className="flex gap-3">
                  {proof.logos.map((logo) => (
                    <span key={logo.src} className="relative block h-[80px] w-[80px] shrink-0 overflow-hidden rounded-2xl border border-line bg-white">
                      <Image src={logo.src} alt={logo.alt} fill sizes="80px" className="object-contain p-1.5" />
                    </span>
                  ))}
                </span>
              )}
              <figcaption>
                <span className="block text-[15px] text-fg-2" style={BODY}>
                  {t("Our work for")}
                </span>
                <span className="mt-0.5 block text-[19px] font-semibold text-fg" style={HEAD}>
                  {proof.name}
                </span>
                <span className="mt-1 block text-[16px] leading-snug text-fg-2" style={BODY}>
                  {proof.what}
                </span>
                {proof.href && (
                  <Link href={proof.href} className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-brand underline underline-offset-4" style={BODY}>
                    {t("See the work")}
                  </Link>
                )}
              </figcaption>
            </figure>
          )}
          <div>
            <a
              href={chat}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-full bg-[#2A3CE8] px-7 text-center text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-[#1F2DB8] sm:w-auto"
              style={HEAD}
            >
              <MessageCircle size={20} aria-hidden className="shrink-0" />
              {t("See it for my business")}
            </a>
            <p className="mt-3 max-w-[460px] text-[16px] leading-relaxed text-fg-2" style={BODY}>
              {t("Free, on WhatsApp. We look at your Instagram, Google listing and website, and tell you what is missing.")}
            </p>
            {more && (
              <Link href={more.href} className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-brand underline underline-offset-4" style={BODY}>
                {more.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RishikeshSystem() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    const [forward, back] = lang() === "ar" ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
    const step = e.key === forward || e.key === "ArrowDown" ? 1 : e.key === back || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + RISHIKESH_BUSINESSES.length) % RISHIKESH_BUSINESSES.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="rs-title" className="w-full bg-bg py-[56px] md:py-[104px]">
      <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
        <div className="max-w-[820px]">
          <h2 id="rs-title" className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight text-fg md:text-[50px]" style={HEAD}>
            {t("One system for your business in Rishikesh")}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-fg-2 md:text-[19px]" style={BODY}>
            {t("Reels from one person, the website from another, ads from a third, and you in the middle. We run all of it together, for one monthly payment.")}
          </p>
        </div>

        <p className="mt-8 text-[17px] font-semibold text-fg" id="rs-pick" style={HEAD}>
          {t("What do you run?")}
        </p>
        <div role="tablist" aria-labelledby="rs-pick" onKeyDown={onKey} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {t(RISHIKESH_BUSINESSES).map((b, i) => {
            const on = i === active;
            const Icon = ICONS[b.key];
            return (
              <button
                key={b.key}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`rs-tab-${b.key}`}
                aria-selected={on}
                aria-controls={`rs-panel-${b.key}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`flex min-h-[52px] cursor-pointer items-center gap-2.5 rounded-2xl border px-3.5 text-start text-[15px] font-semibold leading-tight transition-colors duration-200 ${
                  on ? "border-[#2A3CE8] bg-[#2A3CE8] text-white" : "border-line bg-surface text-fg hover:border-[#4169E1]"
                }`}
                style={HEAD}
              >
                <Icon size={20} strokeWidth={1.75} aria-hidden className={`shrink-0 ${on ? "text-white" : "text-[#4169E1] dark:text-[#8CA6FF]"}`} />
                {b.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          {t(RISHIKESH_BUSINESSES).map((b, i) => (
            <Panel key={b.key} business={b} active={i === active} />
          ))}
        </div>

        <dl className="mt-7 grid gap-5 md:mt-10 md:grid-cols-3 md:gap-10">
          {t(PROMISES).map((p) => (
            <div key={p.title} className="border-t border-line pt-4">
              <dt className="text-[20px] font-semibold text-fg" style={HEAD}>
                {p.title}
              </dt>
              <dd className="mt-1.5 text-[16px] leading-relaxed text-fg-2" style={BODY}>
                {p.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
