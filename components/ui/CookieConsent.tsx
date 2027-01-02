"use client";

import { rich, t } from "#i18n";
import { useEffect, useState } from "react";

const STORAGE_KEY = "sidpin-cookie-consent";

const details = [
  {
    name: "Strictly Necessary",
    desc: "Required for the website to function — theme preference, security, and basic navigation. Always active.",
  },
  {
    name: "Analytics",
    desc: "Help us understand how visitors use our site so we can improve pages, content, and performance.",
  },
  {
    name: "Marketing",
    desc: "Used to measure our campaigns and show you relevant Sidpin Digital offers across platforms.",
  },
];

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const decide = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    // "Decline" really switches measuring and advertising cookies off.
    if (value === "declined") {
      (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t("Cookie notice")}
      className="float-note cookie-slide-up fixed bottom-5 start-5 end-[92px] z-[90] rounded-2xl border border-white/10 bg-[#0C1424] px-5 py-3.5 font-['Inter'] text-white shadow-[0_18px_44px_rgba(0,0,0,0.35)] sm:end-auto sm:max-w-[560px]"
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <p className="text-[15px] leading-snug text-white/85">
          {rich("We use cookies to improve this site. {0}", [<button key="0"
            type="button"
            onClick={() => setShowDetails((s) => !s)}
            aria-expanded={showDetails}
            className="cursor-pointer underline underline-offset-2 hover:text-white"
          >
            {showDetails ? t("Hide details") : t("Details")}
          </button>])}
        </p>
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => decide("accepted")} className="min-h-[44px] min-w-[44px] cursor-pointer text-[15px] font-semibold text-white hover:underline">
            {t("Accept")}
          </button>
          <button type="button" onClick={() => decide("declined")} className="min-h-[44px] min-w-[44px] cursor-pointer text-[15px] font-semibold text-white/75 hover:text-white hover:underline">
            {t("Decline")}
          </button>
        </div>
      </div>

      {showDetails && (
        <dl className="mt-2 space-y-2.5 border-t border-white/15 pb-1 pt-3">
          {t(details).map((d) => (
            <div key={d.name}>
              <dt className="text-[14px] font-semibold">{d.name}</dt>
              <dd className="text-[14px] leading-relaxed text-white/70">{d.desc}</dd>
            </div>
          ))}
        </dl>
      )}

      <style>{`
        .cookie-slide-up {
          animation: cookieSlideUp 600ms cubic-bezier(0.22, 1, 0.36, 1) 800ms both;
        }
        @keyframes cookieSlideUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
