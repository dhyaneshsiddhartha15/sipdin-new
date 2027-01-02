import { t } from "#i18n";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicyPage from "@/components/policy/PolicyPage";
import { PRIVACY_SECTIONS, PRIVACY_EFFECTIVE, PRIVACY_INTRO } from "@/lib/privacyPolicy";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Privacy Policy | Sidpin Digital",
  description:
    "How Sidpin Digital collects, uses, shares and protects your personal data, including WhatsApp communication and your rights under India's DPDP Act.",
  alternates: bothLanguages("/privacy-policy"),
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <PolicyPage
        eyebrow={t("Legal")}
        title={t("Privacy Policy")}
        effective={t(PRIVACY_EFFECTIVE)}
        intro={t(PRIVACY_INTRO)}
        sections={t(PRIVACY_SECTIONS)}
      />
      <Footer />
    </>
  );
}
