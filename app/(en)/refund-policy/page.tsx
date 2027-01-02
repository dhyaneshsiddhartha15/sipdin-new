import { t } from "#i18n";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicyPage from "@/components/policy/PolicyPage";
import { REFUND_SECTIONS, REFUND_EFFECTIVE, REFUND_INTRO } from "@/lib/refundPolicy";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy | Sidpin Digital",
  description:
    "How cancellations and refunds work for Sidpin Digital's services, and how to ask for a refund.",
  alternates: bothLanguages("/refund-policy"),
};

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <PolicyPage
        eyebrow={t("Legal")}
        title={t("Cancellation and Refund Policy")}
        effective={t(REFUND_EFFECTIVE)}
        intro={t(REFUND_INTRO)}
        sections={t(REFUND_SECTIONS)}
      />
      <Footer />
    </>
  );
}
