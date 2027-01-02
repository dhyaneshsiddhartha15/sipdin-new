import { t } from "#i18n";
import type { Metadata } from "next";
import Link from "@/i18n/Link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FinalStep from "@/components/shared/FinalStep";
import { BODY, H1, HEAD, WRAP } from "@/components/shared/styles";

export const metadata: Metadata = { title: "Page not found | Sidpin Digital", robots: { index: false } };

const PLACES = [
  { name: "All services and prices", href: "/services" },
  { name: "Our work", href: "/case-studies" },
  { name: "Buy online", href: "/buy" },
  { name: "Home page", href: "/" },
];

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-bg pb-[56px] pt-[132px] md:pb-[96px] md:pt-[176px]">
        <div className={WRAP}>
          <h1 className={`${H1} max-w-[760px] text-fg`} style={HEAD}>
            {t("This page has moved or never existed")}
          </h1>
          <p className="mt-4 text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
            {t("Try one of these, or ask us and we send you the right link.")}
          </p>
          <ul className="mb-12 mt-6 border-t border-line md:max-w-[560px]" style={BODY}>
            {t(PLACES).map((place) => (
              <li key={place.href} className="border-b border-line">
                <Link href={place.href} className="flex min-h-[60px] items-center text-[19px] font-semibold text-fg underline decoration-fg/30 underline-offset-4 hover:decoration-fg">
                  {place.name}
                </Link>
              </li>
            ))}
          </ul>
          <FinalStep title={t("What were you looking for?")} text={t("Write it in one line. We answer on WhatsApp.")} message={t("Hello Sidpin Digital, I could not find this on your website: ")} />
        </div>
      </main>
      <Footer />
    </>
  );
}
