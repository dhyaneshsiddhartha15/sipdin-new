import type { Metadata } from "next";
import { preload } from "react-dom";
import Script from "next/script";
import Tracking from "@/components/analytics/Tracking";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";
import CookieConsent from "@/components/ui/CookieConsent";
import LoadingSignals from "@/components/ui/LoadingSignals";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { SITE_URL } from "@/lib/site";
import "./fonts.css";
import "./globals.css";

/** Needed for the first words on every page. */
const FIRST_FONTS = ["/fonts/hanken-grotesk-latin.woff2", "/fonts/inter-latin.woff2"];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Digital Agency in Rishikesh & Haridwar | Sidpin Digital",
  description:
    "Digital marketing, website design and films for hotels, yoga schools, shops and brands in Rishikesh, Haridwar and Dehradun. 5.0 on Google.",
  openGraph: { siteName: "Sidpin Digital", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  verification: {
    other: {
      "facebook-domain-verification": "qcxm2f0wjta3t5s0hw8n53dumc7tvn",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  for (const font of FIRST_FONTS) preload(font, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="antialiased"
    >
      <head>
        {/* Google tag (GTM) */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            try {
              if (localStorage.getItem('sidpin-cookie-consent') === 'declined') {
                gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
              }
            } catch (e) {}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KQD6BWBD"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-bg text-fg selection:bg-[#4169E1] selection:text-white">
        <LocaleProvider>
          {/* No-flash theme: apply saved/system preference before first paint. */}
          <template
            dangerouslySetInnerHTML={{
              __html: `<script id="theme-init">(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();<\/script>`,
            }}
          />
          {children}
          <OrganizationJsonLd />
          <CookieConsent />
          <LoadingSignals />
          <WhatsAppButton />
          <Tracking />
        </LocaleProvider>
      </body>
    </html>
  );
}
