import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactSplit from "@/components/contact/ContactSplit";

export const metadata: Metadata = {
  title: "Contact Sidpin Digital | Haridwar, Rishikesh, Dehradun",
  description:
    "Tell us about your project — SEO, web and app development, UI/UX, social media, PPC, or AI automation. Sidpin Digital turns conversations into growth.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg">
        <ContactSplit />
      </main>
      <Footer />
    </>
  );
}
