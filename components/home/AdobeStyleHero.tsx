"use client";

/**
 * AdobeStyleHero — a full-bleed rotating hero modeled on the Adobe.com homepage:
 * cinematic background media per slide, a large left-aligned headline with an
 * eyebrow label + subtitle + pill CTA, and a bottom row of category tabs that
 * auto-advance (progress underline + play/pause), cross-fading the background.
 *
 * Content is Sidpin's (placeholder — easy to edit in SLIDES) and backgrounds use
 * existing /public assets. The original IntegrationHero is left intact.
 */

import { t } from "#i18n";
import { useEffect, useState } from "react";
import {
  Boxes,
  Search,
  Palette,
  Bot,
  Database,
  Clapperboard,
  Play,
  Pause,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import IntegrationGrid from "./IntegrationGrid";
import Link from "@/i18n/Link";

type Slide = {
  key: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  tab: string;
  Icon: LucideIcon;
  image: string;
  video?: string;
};

const SLIDES: Slide[] = [
  {
    key: "web",
    eyebrow: "Digital Delivery",
    title: "We build digital products that actually get delivered.",
    subtitle: "End-to-end websites, apps and platforms — designed, built and shipped by one trusted digital partner.",
    cta: "See our work",
    href: "/case-studies",
    tab: "Web & Product",
    Icon: Boxes,
    image: "/expertise/web-development.jpg",
  },
  {
    key: "seo",
    eyebrow: "Growth Marketing",
    title: "Get found on Google and turn clicks into customers.",
    subtitle: "SEO, Google & Meta Ads engineered around revenue — more visibility, more qualified traffic, more conversions.",
    cta: "Explore SEO & Ads",
    href: "/services",
    tab: "SEO & Ads",
    Icon: Search,
    image: "/expertise/seo.jpg",
  },
  {
    key: "design",
    eyebrow: "Creative Studio",
    title: "Design that doesn't just look good. It works.",
    subtitle: "Brand identity, UI/UX and graphics designed to make your brand unforgettable and impossible to ignore.",
    cta: "Explore Design",
    href: "/case-studies",
    tab: "Design & Brand",
    Icon: Palette,
    image: "/expertise/graphic-design.jpg",
  },
  {
    key: "ai",
    eyebrow: "AI & Automation",
    title: "AI agents that do the busywork for you.",
    subtitle: "Automate follow-ups, qualify leads, and sync data — while you focus on closing deals and growing your business.",
    cta: "Explore Automation",
    href: "/services",
    tab: "AI & Automation",
    Icon: Bot,
    image: "/expertise/automation.jpg",
  },
  {
    key: "crm",
    eyebrow: "CRM & Sales",
    title: "Turn every lead into a lasting customer.",
    subtitle: "Track leads, manage pipelines and nurture relationships in one CRM that keeps your sales team organized.",
    cta: "Explore CRM",
    href: "/contact",
    tab: "CRM",
    Icon: Database,
    // Still image instead of /crm.mp4 — analytics dashboard, which reads as a
    // sales pipeline under the hero's dark gradient.
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=2000&q=80",
  },
  {
    key: "video",
    eyebrow: "Video Production",
    title: "Scroll-stopping video for every channel.",
    subtitle: "Cinematic ads, product demos, and brand stories that capture attention and drive action across all platforms.",
    cta: "Explore Video",
    href: "/services",
    tab: "Video & Motion",
    Icon: Clapperboard,
    image: "/expertise/video-production.jpg",
  },
];

const SLIDE_MS = 6000;

export default function AdobeStyleHero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  const next = () => setActive((i) => (i + 1) % SLIDES.length);
  const slide = SLIDES[active];

  // Load a background only when its slide is on screen or comes next.
  const [loaded, setLoaded] = useState<number[]>([0]);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const upcoming = (active + 1) % SLIDES.length;
      setLoaded((l) => [...new Set([...l, active, upcoming])]);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [active]);

  // Visitors who asked their device for less motion get still slides.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setPlaying(false), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const pauseButton = (show: string) => (
    <button
      type="button"
      onClick={() => setPlaying((p) => !p)}
      aria-label={playing ? t("Stop changing services") : t("Show services one by one")}
      className={`h-12 w-12 shrink-0 cursor-pointer place-items-center self-center rounded-full border border-white/25 bg-[#1b202c]/90 text-white transition-colors duration-200 hover:bg-[#2a3040] ${show}`}
    >
      {playing ? <Pause size={16} fill="currentColor" aria-hidden /> : <Play size={16} fill="currentColor" aria-hidden />}
    </button>
  );

  return (
    <section
      className="relative w-full overflow-hidden bg-black text-white"
      style={{ minHeight: "100svh", fontFamily: "Hanken Grotesk, -apple-system, sans-serif" }}
    >
      <style jsx>{`
        @keyframes heroProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes heroContentIn {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-content {
          animation: heroContentIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-content { animation: none; }
        }
      `}</style>

      {/* Background layers — cross-fade between slides */}
      {SLIDES.map((s, i) => (
        <div
          key={s.key}
          className="absolute inset-0 transition-opacity duration-[900ms] ease-out"
          style={{ opacity: i === active ? 1 : 0 }}
          aria-hidden={i !== active}
        >
          {!loaded.includes(i) && i !== active ? null : s.video && i === active ? (
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster={s.image}
            >
              <source src={s.video} type="video/mp4" />
            </video>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={s.image} alt="" className="h-full w-full object-cover" />
          )}
        </div>
      ))}

      {/* Legibility overlays. A phone has no empty side for the words, so the picture is darker there. */}
      <div className="absolute inset-0 bg-[#05070d]/60 lg:hidden" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/10 rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

      {/* Content */}
      <div
        className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col px-6 pb-8 pt-[108px] md:px-20 md:pt-[clamp(120px,16vh,200px)]"
      >
        {/* Headline (left) + integration grid (right) */}
        <div className="flex flex-1 items-start gap-10 lg:items-center">
          <div key={slide.key} className="hero-content max-w-[720px] flex-1">
            <span
              className="mb-3 block text-[14px] font-semibold uppercase tracking-[0.14em] text-white/85"
              style={{ fontFamily: "Geist, sans-serif" }}
            >
              {t(slide.eyebrow)}
            </span>
            {/* On phones the text keeps the same height on every slide, so the buttons below never jump. */}
            <h1 className="min-h-[3.3em] text-[clamp(28px,8.9vw,44px)] font-semibold leading-[1.1] tracking-tight text-white md:min-h-0 md:text-[clamp(44px,5.2vw,68px)] md:leading-[1.08]">
              {t(slide.title)}
            </h1>
            <p
              className="mt-3 min-h-[4.5em] max-w-[560px] text-[clamp(16px,1.3vw,19px)] leading-[1.5] text-white/90 max-[359px]:min-h-[6em] md:mt-6 md:min-h-0 md:leading-[1.7]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {t(slide.subtitle)}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 md:mt-9">
              <Link
                href={slide.href}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 text-[16px] font-semibold text-black transition-transform duration-300 hover:scale-[1.04] hover:bg-white/90"
              >
                {t(slide.cta)}
                <ArrowRight size={18} strokeWidth={2.5} aria-hidden />
              </Link>
              {/* Below wide screens the pause button sits here, so it never stands alone in its own row. */}
              {pauseButton("grid xl:hidden")}
            </div>
          </div>

          {/* Integration grid — right side, only on the first (Digital Delivery) slide */}
          {slide.key === "web" && (
            <div className="hidden shrink-0 xl:flex xl:items-center xl:justify-center">
              <IntegrationGrid />
            </div>
          )}
        </div>

        {/* Service picker: a grid on phones and tablets so nothing is cut off, one row on wide screens */}
        <div className="relative pb-4 pt-6 md:pt-8 lg:pb-[72px] lg:pt-12">
          <div
            className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-2.5 xl:flex xl:items-stretch"
          >
            {SLIDES.map((s, i) => {
              const isActive = i === active;
              const TabIcon = s.Icon;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => { setActive(i); setPlaying(false); }}
                  aria-current={isActive ? "true" : undefined}
                  className={[
                    "relative flex min-h-[48px] cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl border px-3.5 py-1.5 text-start rtl:gap-2 rtl:px-3 md:rtl:px-4 transition-colors duration-200 md:min-h-[56px] md:px-4 xl:min-h-[64px] xl:flex-1",
                    isActive
                      ? "border-white bg-white text-black"
                      : "border-white/20 bg-[#1b202c]/90 text-white/90 hover:bg-[#2a3040]",
                  ].join(" ")}
                >
                  <TabIcon size={18} strokeWidth={2} className={`shrink-0 ${isActive ? "text-[#4169e1]" : "text-white/75"}`} aria-hidden />
                  <span className="text-[14px] font-semibold leading-tight rtl:text-[13px] md:text-[15px] md:rtl:text-[15px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                    {t(s.tab)}
                  </span>

                  {/* Progress line: moves to the next service when it is full. A tap stops it. */}
                  {isActive && (
                    <span
                      key={active}
                      onAnimationEnd={next}
                      className="absolute bottom-0 start-0 h-[3px] bg-[#4169e1]"
                      style={playing ? { width: 0, animation: `heroProgress ${SLIDE_MS}ms linear forwards` } : { width: "100%" }}
                      aria-hidden
                    />
                  )}
                </button>
              );
            })}

            {pauseButton("hidden xl:grid xl:ms-1")}
          </div>
        </div>
      </div>
    </section>
  );
}
