import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactSplit from "@/components/contact/ContactSplit";
import { NearYou } from "@/components/shared/CityLinks";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Contact Sidpin Digital | Haridwar, Rishikesh, Dehradun",
  description:
    "Message, call or visit Sidpin Digital at Haripur Kalan, between Haridwar and Rishikesh. Websites, films, social media, ads and CRM. The first talk is free.",
  alternates: bothLanguages("/contact"),
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="bg-bg">
        <ContactSplit />
        <NearYou className="bg-bg" />
      </main>
      <Footer />
    </>
  );
}
