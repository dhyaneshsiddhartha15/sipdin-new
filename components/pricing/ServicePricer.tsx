"use client";

/**
 * ServicePricer — "what does it cost" in two taps.
 *
 * Built around how people decide:
 * - One easy first question (what do you need), as buttons, not a form.
 * - All three prices are visible together. On phones they are a short list with
 *   the suggested plan already open; from lg up they are three cards.
 * - The suggested plan says why it is suggested.
 * - The button opens WhatsApp with the plan already written in the message.
 * - What happens next and the refund rule sit beside the button. They repeat
 *   /terms and /refund-policy, so keep them in step with those pages.
 *
 * Never add fake urgency, "most chosen" labels or struck-out prices here.
 * Rendered on a dark parent, so it ships no background of its own.
 */

import { t } from "#i18n";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "@/i18n/Link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check, ChevronDown, Gift, Star } from "lucide-react";
import { REVIEW_COUNT, REVIEWS_URL } from "@/lib/reviews";
import { regionFromClock, SERVICE_PRICES, type PricedService, type PriceRegion } from "@/lib/servicePrices";
import WhyThisPrice from "@/components/pricing/WhyThisPrice";

/* ---------------------------------------------------------------- data ---- */

type RegionKey = PriceRegion;
type CategoryKey =
  | "business"
  | "clinic"
  | "restaurant"
  | "school"
  | "realestate"
  | "gym"
  | "hotel";

type Region = { label: string; menu: string; symbol: string; locale: string; step: number; note: string };

const REGIONS: Record<RegionKey, Region> = {
  india: { label: "India", menu: "India (₹)", symbol: "₹", locale: "en-IN", step: 500, note: "one-time payment" },
  gulf: { label: "UAE, Qatar and Saudi Arabia", menu: "Gulf (AED)", symbol: "AED ", locale: "en-US", step: 10, note: "one-time payment" },
  usa: { label: "USA and Canada", menu: "US, Canada ($)", symbol: "$", locale: "en-US", step: 10, note: "one-time payment" },
};

// Per-category price multiplier + the extra deliverable it unlocks, split into
// "site" services (websites, 3D, e-commerce) and "system" services (CRM, apps).
const CATEGORIES: {
  key: CategoryKey;
  label: string;
  site: number;
  system: number;
  siteFeature: string;
  systemFeature: string;
}[] = [
  { key: "business", label: "Business", site: 1.0, system: 1.0, siteFeature: "Enquiries come straight to your WhatsApp", systemFeature: "Deals and tasks for your team" },
  { key: "clinic", label: "Clinic / hospital", site: 1.45, system: 1.15, siteFeature: "Doctor profiles and slot booking", systemFeature: "Patient records and visit history" },
  { key: "restaurant", label: "Restaurant", site: 1.1, system: 1.1, siteFeature: "Live menu and table bookings", systemFeature: "Table use and order history" },
  { key: "school", label: "School / institute", site: 1.35, system: 1.2, siteFeature: "Admission forms and notice board", systemFeature: "Student and parent records" },
  { key: "realestate", label: "Real estate", site: 1.5, system: 1.25, siteFeature: "Property listings with map search", systemFeature: "Property and deal tracking" },
  { key: "gym", label: "Gym / fitness", site: 1.1, system: 1.1, siteFeature: "Class calendar and membership signup", systemFeature: "Membership renewals and attendance" },
  { key: "hotel", label: "Hotel", site: 1.6, system: 1.2, siteFeature: "Room availability and online booking", systemFeature: "Guest profiles and stay history" },
];

type Tier = {
  name: string;
  desc: string;
  includes: string[];
  bonus: string;
  delivery: string;
  featured?: boolean; // middle tier, the one we suggest
  why?: string; // the honest reason we suggest it, taken from its own features
  fromPrice?: boolean; // show "From " before the price
};

type ServiceDef = {
  key: PricedService;
  label: string;
  short: string; // on the button
  ask: string; // inside the WhatsApp message: "the Business plan for a website"
  kind: "site" | "system";
  base: Record<RegionKey, [number, number, number]>;
  tiers: [Tier, Tier, Tier];
};

const SERVICES: ServiceDef[] = [
  {
    key: "website",
    label: "Website development",
    short: "Website",
    ask: "a website",
    kind: "site",
    base: SERVICE_PRICES["website"],
    tiers: [
      { name: "Starter", desc: "For a new business that needs a proper website.", includes: ["Up to 6 pages, for phones and computers", "Basic Google search setup (SEO)", "Contact form, WhatsApp and Google Maps"], bonus: "domain and hosting for 1 year", delivery: "15 days of support after launch" },
      { name: "Business", desc: "For a growing business that wants more enquiries.", includes: ["Up to 15 pages you can edit yourself", "Advanced Google search setup (SEO)", "Blog and business email (5 inboxes)"], bonus: "domain and premium hosting for 1 year", delivery: "30 days of priority support", featured: true, why: "you can update it yourself, and it has the stronger SEO setup." },
      { name: "Enterprise", desc: "For bookings, payments and custom features.", includes: ["Unlimited pages, designed only for you", "CRM, online payments and booking system", "AI chat, more languages and branches"], bonus: "domain and premium hosting for 1 year", delivery: "Your own project manager, priority support", fromPrice: true },
    ],
  },
  {
    key: "3d-website",
    label: "3D website development",
    short: "3D website",
    ask: "a 3D website",
    kind: "site",
    base: SERVICE_PRICES["3d-website"],
    tiers: [
      { name: "Launch", desc: "A normal website with one 3D section.", includes: ["One interactive 3D section", "A standard website around it", "3D made to load quickly"], bonus: "making your 3D files lighter", delivery: "Ready in 2–3 weeks, then 15 days of support" },
      { name: "Growth", desc: "Several 3D sections visitors can move through.", includes: ["Several interactive 3D sections", "Visitors can walk through the site", "Basic product builder"], bonus: "a loading screen in your brand", delivery: "Ready in 3–5 weeks, then 30 days of support", featured: true, why: "you get several 3D sections and a basic product builder." },
      { name: "Premium", desc: "A full 3D website with custom product builders.", includes: ["Full interactive 3D website", "Custom product builders", "Made for every device"], bonus: "an AI assistant that answers common questions", delivery: "Ready in 5–8 weeks, then 90 days of support" },
    ],
  },
  {
    key: "crm",
    label: "Custom CRM",
    short: "Custom CRM",
    ask: "a custom CRM",
    kind: "system",
    base: SERVICE_PRICES["crm"],
    tiers: [
      { name: "Launch", desc: "Move contacts and leads out of spreadsheets.", includes: ["All contacts in one place", "A board that shows every deal", "One type of user access"], bonus: "60 days of help to get started", delivery: "Ready in 6–8 weeks" },
      { name: "Growth", desc: "Stop doing the same sales work by hand.", includes: ["Follow-ups and tasks that run by themselves", "A dashboard for each team role", "Connects with 2–3 other tools"], bonus: "moving your data from your current tool", delivery: "Ready in 3–4 months", featured: true, why: "follow-ups run by themselves, and we move your old data for free." },
      { name: "Scale", desc: "For many branches or a lot of leads.", includes: ["AI shows which leads to call first", "Separate data for each branch", "Connects with 5+ other tools"], bonus: "a specialist who helps your team start", delivery: "Ready in 6–9 months", fromPrice: true },
    ],
  },
  {
    key: "app",
    label: "App development",
    short: "Mobile app",
    ask: "a mobile app",
    kind: "system",
    base: SERVICE_PRICES["app"],
    tiers: [
      { name: "Launch", desc: "Your first app, to test the idea with real customers.", includes: ["20+ custom screens", "Android or cross-platform app", "Login, admin dashboard and cloud database"], bonus: "help with putting it on the Play Store", delivery: "Ready in 6–8 weeks" },
      { name: "Growth", desc: "A full app with payments and chat, for a growing business.", includes: ["40+ custom screens", "Android and iPhone, payments and live chat", "Maps, notifications, reviews, full dashboard"], bonus: "putting it on the App Store and Play Store", delivery: "Ready in 3–4 months", featured: true, why: "it works on Android and iPhone and can take payments." },
      { name: "Enterprise", desc: "A large app with AI, live video and more.", includes: ["Unlimited custom screens", "AI assistant, live video and calls", "Marketplace, wallet, subscriptions, courses"], bonus: "a specialist who helps your team start", delivery: "Dates agreed with you", fromPrice: true },
    ],
  },
  {
    key: "ecommerce",
    label: "E-commerce (Shopify)",
    short: "Online store",
    ask: "an online store",
    kind: "site",
    base: SERVICE_PRICES["ecommerce"],
    tiers: [
      { name: "Starter Store", desc: "Everything you need to start selling online.", includes: ["Up to 8 pages and 50 products", "Shopify design with secure payments", "Stock, shipping, tax and product reviews"], bonus: "domain and hosting for 1 year", delivery: "Store launch support" },
      { name: "Growth Store", desc: "For a store that already sells and wants to grow.", includes: ["Up to 20 pages and 500 products", "Custom design with several payment options", "Wishlist, coupons, email marketing, reports"], bonus: "domain and hosting for 1 year", delivery: "30 days of support, several currencies", featured: true, why: "it has room for 500 products, with coupons and email marketing." },
      { name: "Enterprise Commerce", desc: "For a large store with its own systems.", includes: ["Unlimited pages and products", "AI suggestions, CRM and ERP connections", "Warehouse, subscriptions and business reports"], bonus: "domain and premium hosting for 1 year", delivery: "Your own launch manager, priority support", fromPrice: true },
    ],
  },
];

/* ------------------------------------------------------------ helpers ---- */

function fmt(n: number, region: Region) {
  return n.toLocaleString(region.locale, { maximumFractionDigits: 0 });
}

function priceFor(base: number, mult: number, region: Region) {
  if (mult === 1) return base; // the listed price, so it matches the plan tables exactly
  return Math.round((base * mult) / region.step) * region.step;
}

function priceText(tier: Tier, price: number, region: Region) {
  return t(`${tier.fromPrice ? "From " : ""}${region.symbol}${fmt(price, region)}`);
}

const PHONE = "+91 74538 69244";
const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

/* ----------------------------------------------------------- plan card ---- */

function PlanCard({
  tier,
  price,
  region,
  feature,
  index,
  open,
  href,
  buy,
}: {
  tier: Tier;
  price: number;
  region: Region;
  feature: string;
  index: number;
  open: boolean; // on phones only the chosen plan is shown
  href: string;
  buy?: string; // page where this plan can be bought online
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 160, damping: 16 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 160, damping: 16 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const hi = !!tier.featured;
  const includes = [...tier.includes, feature];

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={[
        "group relative flex-col overflow-hidden rounded-2xl border p-5 md:p-7",
        open ? "flex" : "hidden lg:flex",
        hi
          ? "border-white/25 bg-gradient-to-b from-[#1b1b27] to-[#0d0d15] shadow-[0_40px_90px_-30px_rgba(99,102,241,0.6)] "
          : "border-white/15 bg-[#0c0c14] shadow-[0_24px_70px_-40px_rgba(99,102,241,0.5)]",
      ].join(" ")}
    >
      {/* Top glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[140%] -translate-x-1/2 rounded-[50%] blur-3xl"
        style={{ background: `radial-gradient(closest-side, rgba(99,82,246,${hi ? 0.8 : 0.45}), rgba(124,58,237,0.2), transparent)` }}
      />

      <div className="relative z-10 flex flex-1 flex-col lg:[transform:translateZ(40px)]">
        {/* On phones the name and price are in the list above, so they are not repeated here */}
        <div className="hidden lg:block">
          <div className="flex min-h-[28px] items-center justify-between gap-3">
            <h3 className="text-[20px] font-semibold text-white" style={HEAD}>
              {tier.name}
            </h3>
            {hi && (
              <span className="rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-[#0b0a14]" style={HEAD}>
                {t("We suggest this")}
              </span>
            )}
          </div>
          <p className="mt-2 min-h-[44px] text-[15px] leading-snug text-white/80" style={BODY}>
            {tier.desc}
          </p>
          <p className="mt-4 text-[34px] font-semibold leading-none text-white xl:text-[38px]" style={HEAD}>
            {priceText(tier, price, region)}
          </p>
          <p className="mt-2 text-[14px] text-white/70" style={BODY}>
            {region.note}
          </p>
        </div>

        <p className="text-[17px] font-semibold text-white lg:mt-6 lg:border-t lg:border-white/15 lg:pt-5" style={HEAD}>
          {t("What you get")}<span className="lg:hidden">{" "}{t("with {name}", { name: tier.name })}</span>
        </p>
        {hi && tier.why && (
          <p className="mt-2 text-[15px] leading-snug text-[#cfc3ff]" style={BODY}>
            {t("Why we suggest it: {why}", { why: tier.why })}
          </p>
        )}

        <ul className="mt-4 space-y-3">
          {includes.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[15px] leading-snug text-white/90" style={BODY}>
              <Check size={18} className="mt-px shrink-0 text-emerald-400" aria-hidden />
              {f}
            </li>
          ))}
          <li className="flex items-start gap-3 text-[15px] leading-snug text-white/90" style={BODY}>
            <Check size={18} className="mt-px shrink-0 text-emerald-400" aria-hidden />
            {tier.delivery}
          </li>
        </ul>

        <p className="mt-5 flex items-start gap-3 rounded-xl bg-[#c4b5fd]/[0.12] px-4 py-3 text-[15px] leading-snug text-white" style={BODY}>
          <Gift size={18} className="mt-px shrink-0 text-[#c4b5fd]" aria-hidden />
          <span>
            <span className="font-semibold text-[#d9ceff]">{t("Included free:")}</span> {tier.bonus}
          </span>
        </p>

        <div className="mt-6 lg:mt-auto lg:pt-6">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              "flex min-h-[52px] w-full items-center justify-center rounded-full px-3 text-center text-[15px] font-semibold min-[360px]:text-[16px] lg:text-[15px] xl:text-[16px] transition-colors duration-200",
              hi
                ? "bg-white text-[#0b0a14] hover:bg-white/90"
                : "bg-white text-[#0b0a14] hover:bg-white/90 lg:border lg:border-white/40 lg:bg-transparent lg:text-white lg:hover:bg-white/10",
            ].join(" ")}
            style={HEAD}
          >
            {t("Ask for {name} on WhatsApp", { name: tier.name })}
          </a>
          <p className="mt-3 text-center text-[14px] text-white/75" style={BODY}>
            {t("Free to ask. Nothing to pay now.")}
          </p>
          {buy && (
            <Link href={buy} className="mt-1 flex min-h-[44px] items-center justify-center text-[16px] font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white" style={BODY}>
              {t("Or buy it online now")}
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* --------------------------------------------------------- dropdown ------ */

function Dropdown({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[15px] font-medium text-white/85" style={HEAD}>
        {label}
      </span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="min-h-[48px] w-full cursor-pointer appearance-none truncate rounded-xl border border-white/25 bg-[#151026] pe-8 ps-3.5 text-[16px] font-medium text-white outline-none transition-colors hover:border-white/50 focus-visible:border-[#a78bfa] focus-visible:ring-2 focus-visible:ring-[#a78bfa]/60"
          style={HEAD}
        >
          {children}
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-white/60" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- pricer ---- */

const neverChanges = () => () => {};

/** Plans with one clear price can be bought online, in India and for any normal business. See lib/buy.ts. */
const BUY_ONLINE: Partial<Record<PricedService, string[]>> = { website: ["/buy/website-starter", "/buy/website-business"], ecommerce: ["/buy/online-store-starter"] };

const ORDER = ["website", "ecommerce", "app", "crm", "3d-website"];

/** Give `only` on a service page, where the visitor has already chosen the service. */
export default function ServicePricer({ defaultService = "website", only }: { defaultService?: string; only?: PricedService }) {
  const [serviceKey, setServiceKey] = useState<string>(only ?? defaultService);
  const ownRegion = useSyncExternalStore(neverChanges, regionFromClock, () => "india" as RegionKey);
  const [chosenRegion, setChosenRegion] = useState<RegionKey | null>(null);
  const [categoryKey, setCategoryKey] = useState<CategoryKey>("business");
  const [plan, setPlan] = useState(1); // the suggested plan is open first

  // Start with the visitor's own currency; the menu can change it.
  const regionKey: RegionKey = chosenRegion ?? ownRegion;
  const service = t(SERVICES).find((s) => s.key === serviceKey) ?? t(SERVICES)[0];
  const region = t(REGIONS)[regionKey];
  const category = t(CATEGORIES).find((c) => c.key === categoryKey) ?? t(CATEGORIES)[0];

  const { mult, feature } = useMemo(() => {
    const isSite = service.kind === "site";
    return {
      mult: isSite ? category.site : category.system,
      feature: isSite ? category.siteFeature : category.systemFeature,
    };
  }, [service.kind, category]);

  const prices = service.base[regionKey].map((b) => priceFor(b, mult, region));

  const linkFor = (tier: Tier, price: number) =>
    `https://wa.me/917453869244?text=${encodeURIComponent(
      t("Hello Sidpin Digital, I would like to know more about the {name} plan for {ask} ({priceText}). {x}Country or region: {label}.", { name: tier.name, ask: service.ask, priceText: priceText(tier, price, region), x: category.key === "business" ? "" : t("My business: {label}. ", { label: category.label }), label: region.label }),
    )}`;

  return (
    <div className="relative">
      {/* 1. One easy question */}
      {!only && (
      <div role="group" aria-labelledby="pricer-need">
        <p id="pricer-need" className="text-[17px] font-semibold text-white" style={HEAD}>
          {t("What do you need?")}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {ORDER.map((k) => {
            const s = t(SERVICES).find((x) => x.key === k)!;
            const on = s.key === serviceKey;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setServiceKey(k);
                  setPlan(1);
                }}
                className={[
                  "min-h-[46px] cursor-pointer rounded-full border px-3 text-[15px] font-semibold min-[380px]:px-4 md:px-5 md:text-[16px] transition-colors duration-200",
                  on ? "border-white bg-white text-[#0b0a14]" : "border-white/25 bg-[#151026] text-white hover:border-white/50",
                ].join(" ")}
                style={HEAD}
              >
                {s.short}
              </button>
            );
          })}
        </div>
      </div>
      )}

      {/* 2. Two details that change the price */}
      <div className={`${only ? "" : "mt-5 "}grid grid-cols-2 gap-3 md:max-w-[560px]`}>
        <Dropdown label={t("Your business")} value={categoryKey} onChange={(v) => setCategoryKey(v as CategoryKey)}>
          {t(CATEGORIES).map((c) => (
            <option key={c.key} value={c.key} className="bg-[#0d0d15] text-white">
              {c.key === "business" ? t("Any business") : c.label}
            </option>
          ))}
        </Dropdown>
        <Dropdown label={t("Your country")} value={regionKey} onChange={(v) => setChosenRegion(v as RegionKey)}>
          {(Object.keys(t(REGIONS)) as RegionKey[]).map((k) => (
            <option key={k} value={k} className="bg-[#0d0d15] text-white">
              {t(REGIONS)[k].menu}
            </option>
          ))}
        </Dropdown>
      </div>

      {/* 3. Phones and tablets: all three prices at a glance, suggested plan already chosen */}
      <div className="md:grid md:grid-cols-2 md:items-start md:gap-5 lg:block">
      <div className="mt-6 space-y-2.5 lg:hidden" role="radiogroup" aria-label={t("Choose a plan")}>
        {service.tiers.map((tier, i) => {
          const on = i === plan;
          return (
            <label
              key={tier.name}
              className={[
                "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors duration-200 focus-within:ring-2 focus-within:ring-[#a78bfa]",
                on ? "border-white bg-[#251a4d]" : "border-white/20 bg-[#0f0b1d]",
              ].join(" ")}
            >
              <input
                type="radio"
                name="pricer-plan"
                className="mt-1 h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-white/60 bg-transparent outline-none checked:border-[6px] checked:border-white"
                checked={on}
                onChange={() => setPlan(i)}
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="text-[18px] font-semibold text-white" style={HEAD}>
                    {tier.name}
                  </span>
                  <span className="text-[20px] font-semibold text-white" style={HEAD}>
                    {priceText(tier, prices[i], region)}
                  </span>
                </span>
                <span className="mt-1 block text-[15px] leading-snug text-white/80" style={BODY}>
                  {tier.desc}
                </span>
                {tier.featured && (
                  <span className="mt-2.5 inline-block rounded-full bg-white px-3 py-1 text-[14px] font-semibold text-[#0b0a14]" style={HEAD}>
                    {t("We suggest this")}
                  </span>
                )}
              </span>
            </label>
          );
        })}
        <p className="pt-1 text-[14px] text-white/75" style={BODY}>
          {t("Each price is one payment for the whole project, not monthly.")}
        </p>
      </div>

      {/* 4. What the plan includes, with the button */}
      <div className="mt-4 md:mt-6 lg:mt-10" style={{ perspective: "1200px" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${serviceKey}-${regionKey}-${categoryKey}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="grid gap-6 lg:grid-cols-3 lg:items-stretch"
          >
            {service.tiers.map((tier, i) => (
              <PlanCard
                key={`${serviceKey}-${tier.name}`}
                tier={tier}
                price={prices[i]}
                region={region}
                feature={feature}
                index={i}
                open={i === plan}
                href={linkFor(tier, prices[i])}
                buy={regionKey === "india" && category.key === "business" ? BUY_ONLINE[service.key]?.[i] : undefined}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      </div>

      {/* 5. An app or a custom CRM is a big step, so say why it costs this much */}
      <div className="mt-8 empty:hidden md:mt-10">
        <WhyThisPrice service={service.key} dark />
      </div>

      {/* 6. The worries that stop people: who are you, what happens next, what if I change my mind */}
      <div className="mt-8 grid gap-6 rounded-2xl border border-white/20 bg-[#0c0918] p-5 md:mt-10 lg:grid-cols-[1fr_2fr] lg:gap-10 md:p-7">
        <div>
          <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="group inline-block min-h-[44px]">
            <span className="flex gap-1" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={20} className="fill-[#FBBC04] text-[#FBBC04]" />
              ))}
            </span>
            <span className="mt-2 block text-[17px] font-semibold text-white underline decoration-white/40 underline-offset-4 group-hover:decoration-white" style={HEAD}>
              {t("Rated 5.0 in {review_count} Google reviews", { review_count: REVIEW_COUNT })}
            </span>
          </a>
          <p className="mt-1 text-[15px] leading-snug text-white/80" style={BODY}>
            {t("Prefer to talk?")}{" "}
            <a href="tel:+917453869244" className="inline-block whitespace-nowrap py-3 font-semibold text-white underline underline-offset-4">
              {t("Call {phone}", { phone: PHONE })}
            </a>
          </p>
        </div>
        <div>
          <p className="text-[17px] font-semibold text-white" style={HEAD}>
            {t("What happens next")}
          </p>
          <ol className="mt-3 grid gap-3 text-[15px] leading-snug text-white/90 lg:grid-cols-3 lg:gap-6" style={BODY}>
            {[
              t("You message us and tell us what you need."),
              t("We send the exact price, work and dates in writing."),
              t("You approve it and pay an advance. Then we start."),
            ].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="font-semibold text-[#cfc3ff]">{i + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[15px] leading-snug text-white/80" style={BODY}>
            {t("Change your mind before we start? We refund the advance, minus payment charges.")}{" "}
            <Link href="/refund-policy" className="-my-3 inline-block whitespace-nowrap py-3 underline underline-offset-4 hover:text-white">
              {t("Refund policy")}
            </Link>
          </p>
        </div>
      </div>

      <p className="mt-6 text-[14px] leading-relaxed text-white/70 md:text-center" style={BODY}>
        {t("These prices are estimates. They change with your business type and country, and with extra work you ask for.")}
      </p>
    </div>
  );
}
