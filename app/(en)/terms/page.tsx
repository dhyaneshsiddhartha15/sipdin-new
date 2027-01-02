import { t } from "#i18n";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicyPage from "@/components/policy/PolicyPage";
import { TERMS_SECTIONS, TERMS_EFFECTIVE, TERMS_INTRO } from "@/lib/terms";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Terms of Service | Sidpin Digital",
  description:
    "Terms for using sidpin.digital and buying Sidpin Digital's creative production, digital marketing, website and branding services.",
  alternates: bothLanguages("/terms"),
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <PolicyPage
        eyebrow={t("Legal")}
        title={t("Terms of Service")}
        effective={t(TERMS_EFFECTIVE)}
        intro={t(TERMS_INTRO)}
        sections={t(TERMS_SECTIONS)}
      />
      <Footer />
    </>
  );
}
