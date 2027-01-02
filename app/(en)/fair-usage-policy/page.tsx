import { t } from "#i18n";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicyPage from "@/components/policy/PolicyPage";
import { FAIR_USAGE_SECTIONS, FAIR_USAGE_EFFECTIVE, FAIR_USAGE_INTRO } from "@/lib/fairUsage";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Fair Usage Policy | Sidpin Digital",
  description:
    "How Sidpin governs the unlimited resources included in our plans so every customer enjoys fast, reliable service.",
  alternates: bothLanguages("/fair-usage-policy"),
};

export default function FairUsagePolicyPage() {
  return (
    <>
      <Navbar />
      <PolicyPage
        eyebrow={t("Legal")}
        title={t("Fair Usage Policy")}
        effective={t(FAIR_USAGE_EFFECTIVE)}
        intro={t(FAIR_USAGE_INTRO)}
        sections={t(FAIR_USAGE_SECTIONS)}
      />
      <Footer />
    </>
  );
}
