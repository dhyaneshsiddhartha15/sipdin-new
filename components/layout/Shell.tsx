/** Shell — the whole document around every page. English and Arabic have their own root layout and share this one. */

import type { ReactNode } from "react";
import Script from "next/script";
import Tracking from "@/components/analytics/Tracking";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";
import CookieConsent from "@/components/ui/CookieConsent";
import LoadingSignals from "@/components/ui/LoadingSignals";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import type { Lang } from "@/i18n/core";

/**
 * Someone who pressed "AR" comes back to the Arabic website next time, on the same page.
 * Only their own choice counts, never the country or the browser. The Back button is left alone.
 */
const KEEP_ARABIC = `(function(){try{if(localStorage.getItem('sidpin-language')!=='ar')return;var n=performance.getEntriesByType('navigation')[0];if(n&&n.type!=='navigate')return;if(document.referrer&&new URL(document.referrer).origin===location.origin)return;location.replace('/ar'+(location.pathname==='/'?'':location.pathname)+location.search+location.hash)}catch(e){}})()`;

export default function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : undefined}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="antialiased"
    >
      <head>
        {lang === "en" && <script dangerouslySetInnerHTML={{ __html: KEEP_ARABIC }} />}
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
      </body>
    </html>
  );
}
