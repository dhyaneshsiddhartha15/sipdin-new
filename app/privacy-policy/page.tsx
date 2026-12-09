import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PolicyPage from "@/components/policy/PolicyPage";
import { PRIVACY_SECTIONS, PRIVACY_EFFECTIVE, PRIVACY_INTRO } from "@/lib/privacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy | SIDPIN Digital",
  description:
    "How SIDPIN Digital collects, uses, shares and protects your personal data, including WhatsApp communication and your rights under India's DPDP Act.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <PolicyPage
        eyebrow="Legal"
        title="Privacy Policy"
        effective={PRIVACY_EFFECTIVE}
        intro={PRIVACY_INTRO}
        sections={PRIVACY_SECTIONS}
      />
      <Footer />
    </>
  );
}
