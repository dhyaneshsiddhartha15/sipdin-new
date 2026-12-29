import type { Metadata } from "next";
import { Hanken_Grotesk, Inter, Geist, Dancing_Script } from "next/font/google";
import Script from "next/script";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";
import CookieConsent from "@/components/ui/CookieConsent";
import LoadingSignals from "@/components/ui/LoadingSignals";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

/** Script face used for accent words in headings (e.g. the Sidpin.ai hero). */
const dancingScript = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Video, Marketing & Websites in Haridwar | Sidpin Digital",
  description:
    "Creative studio near Haridwar and Rishikesh. Brand films and reels, Google and Meta ads, social media and websites that bring enquiries.",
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
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${hankenGrotesk.variable} ${inter.variable} ${geist.variable} ${dancingScript.variable} antialiased`}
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
        </LocaleProvider>
      </body>
    </html>
  );
}
