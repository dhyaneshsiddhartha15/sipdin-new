import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicyPage from "@/components/policy/PolicyPage";
import { DELIVERY_SECTIONS, DELIVERY_EFFECTIVE, DELIVERY_INTRO } from "@/lib/deliveryPolicy";

export const metadata: Metadata = {
  title: "Shipping and Delivery Policy | Sidpin Digital",
  description:
    "How Sidpin Digital delivers videos, designs, websites and other services, and when.",
  alternates: { canonical: "/shipping-delivery-policy" },
};

export default function DeliveryPolicyPage() {
  return (
    <>
      <Navbar />
      <PolicyPage
        eyebrow="Legal"
        title="Shipping and Delivery Policy"
        effective={DELIVERY_EFFECTIVE}
        intro={DELIVERY_INTRO}
        sections={DELIVERY_SECTIONS}
      />
      <Footer />
    </>
  );
}
