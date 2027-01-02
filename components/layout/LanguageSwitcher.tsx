"use client";

import { usePathname } from "next/navigation";
import { lang, t } from "#i18n";
import { pathIn, type Lang } from "@/i18n/core";

/** Order of the slider segments (kept LTR so EN is always on the left). */
const LANG_ORDER: { key: Lang; label: string; name: string }[] = [
  { key: "en", label: "EN", name: "English" },
  { key: "ar", label: "AR", name: "العربية" },
];

const SEGMENT = "w-11 rounded-full text-center text-[13px] font-bold leading-none";

/** Leads to the same page in the other language. The choice is kept for the next visit (see Shell). */
export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const now = lang();

  const choose = (event: React.MouseEvent<HTMLAnchorElement>, key: Lang) => {
    try {
      localStorage.setItem("sidpin-language", key);
    } catch {}
    event.currentTarget.href = pathIn(key, location.pathname) + location.search + location.hash;
  };

  return (
    <div className={`flex items-center ${className}`}>
      {/* EN / AR sliding toggle (always LTR so the geometry never flips) */}
      <div
        dir="ltr"
        role="group"
        aria-label={t("Language")}
        className="flex h-10 items-center rounded-full bg-[#4169E1]/10 p-1"
      >
        {LANG_ORDER.map((l) =>
          l.key === now ? (
            <span
              key={l.key}
              aria-current="true"
              aria-label={l.name}
              role="img"
              lang={l.key}
              className={`${SEGMENT} text-white`}
              style={{ paddingBlock: "0.45rem", background: "#2F55D4", boxShadow: "0 2px 8px rgba(65,105,225,0.45)" }}
            >
              {l.label}
            </span>
          ) : (
            <a
              key={l.key}
              href={pathIn(l.key, pathname)}
              hrefLang={l.key}
              lang={l.key}
              aria-label={l.name}
              onClick={(event) => choose(event, l.key)}
              onAuxClick={(event) => choose(event, l.key)}
              className={`${SEGMENT} text-[#1F2DB8] dark:text-[#A9BBFF]`}
              style={{ paddingBlock: "0.45rem" }}
            >
              {l.label}
            </a>
          ),
        )}
      </div>
    </div>
  );
}
