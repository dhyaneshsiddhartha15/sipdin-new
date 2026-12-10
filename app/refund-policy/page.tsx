import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicyPage from "@/components/policy/PolicyPage";
import { REFUND_SECTIONS, REFUND_EFFECTIVE, REFUND_INTRO } from "@/lib/refundPolicy";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy | SIDPIN Digital",
  description:
    "How cancellations and refunds work for SIDPIN Digital's services, and how to ask for a refund.",
};

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <PolicyPage
        eyebrow="Legal"
        title="Cancellation and Refund Policy"
        effective={REFUND_EFFECTIVE}
        intro={REFUND_INTRO}
        sections={REFUND_SECTIONS}
      />
      <Footer />
    </>
  );
}
