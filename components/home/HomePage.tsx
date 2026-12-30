import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AdobeStyleHero from "@/components/home/AdobeStyleHero";
import ClientLogos from "@/components/home/ClientLogos";
import OurWork from "@/components/home/OurWork";
import BeyondBorders from "@/components/home/BeyondBorders";
import RishikeshSystem from "@/components/home/RishikeshSystem";
import PricingSection from "@/components/home/PricingSection";
import CrmProduct from "@/components/home/CrmProduct";
import ServicesList from "@/components/home/ServicesList";
import GoogleCheck from "@/components/home/GoogleCheck";
import HowWeWork from "@/components/home/HowWeWork";
import GoogleReviews from "@/components/home/GoogleReviews";
import Questions from "@/components/home/Questions";
import { NearYou } from "@/components/shared/CityLinks";

/**
 * The home page follows the questions a new visitor has, in this order:
 * what is this, who trusts them, is the work good, do they work with people far away, is it for me, what does it cost,
 * can I try something, what else, can they get me found, how does it work,
 * what do others say, are they near me, what am I still worried about, what do I do now.
 */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <AdobeStyleHero />
        <ClientLogos />
        <OurWork />
        <BeyondBorders />
        <RishikeshSystem />
        <PricingSection />
        <CrmProduct />
        <ServicesList />
        <GoogleCheck />
        <HowWeWork />
        <GoogleReviews />
        <NearYou />
        <Questions />
      </main>
      <Footer />
    </>
  );
}
