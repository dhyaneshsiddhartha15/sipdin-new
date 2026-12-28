"use client";

/**
 * PricingSection — dark, glowing "space" pricing block on the homepage. The
 * interactive pricer (what you need, your business and country, then three plans) lives in the shared <ServicePricer />; this component only supplies the
 * section chrome and heading.
 */

import { useLocale } from "@/contexts/LocaleContext";
import ServicePricer from "@/components/pricing/ServicePricer";

export default function PricingSection() {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden bg-[#0a0618] py-[64px] text-white md:py-[104px]">
      {/* Ambient purple space glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-0 h-[440px] w-[560px] rounded-full bg-[#7c3aed]/25 blur-[150px]" />
        <div className="absolute top-1/3 left-0 h-[380px] w-[520px] rounded-full bg-[#4f46e5]/20 blur-[150px]" />
      </div>

      {/* Glowing planet curve, low enough that no text or price sits on its edge */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[calc(100%-300px)] aspect-square w-[max(180vw,760px)] max-w-[2600px] -translate-x-1/2 rounded-full"
          style={{
            background: "radial-gradient(circle at 50% 0%, #3a1c7a 0%, #1a0d40 34%, #0a0618 62%)",
            boxShadow:
              "inset 0 70px 140px -40px rgba(167,110,255,0.9), 0 -20px 120px -10px rgba(139,92,246,0.55)",
            border: "1px solid rgba(167,110,255,0.45)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1200px] px-[24px] md:px-[40px]">
        {/* Header */}
        <div className="mb-8 max-w-2xl md:mb-10">
          <h2
            className="text-balance font-semibold leading-[1.08] tracking-tight"
            style={{ fontFamily: "Hanken Grotesk, sans-serif", fontSize: "clamp(32px, 4.6vw, 56px)" }}
          >
            {t("pricing.title")}
          </h2>
          <p
            className="mt-3 text-white/85"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "17px", lineHeight: 1.5 }}
          >
            {t("pricing.subtitle")}
          </p>
        </div>

        <ServicePricer defaultService="website" />
      </div>
    </section>
  );
}
