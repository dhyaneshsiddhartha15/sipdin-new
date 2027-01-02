import { t } from "#i18n";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicyPage from "@/components/policy/PolicyPage";
import { DELIVERY_SECTIONS, DELIVERY_EFFECTIVE, DELIVERY_INTRO } from "@/lib/deliveryPolicy";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Shipping and Delivery Policy | Sidpin Digital",
  description:
    "How Sidpin Digital delivers videos, designs, websites and other services, and when.",
  alternates: bothLanguages("/shipping-delivery-policy"),
};

export default function DeliveryPolicyPage() {
  return (
    <>
      <Navbar />
      <PolicyPage
        eyebrow={t("Legal")}
        title={t("Shipping and Delivery Policy")}
        effective={t(DELIVERY_EFFECTIVE)}
        intro={t(DELIVERY_INTRO)}
        sections={t(DELIVERY_SECTIONS)}
      />
      <Footer />
    </>
  );
}
