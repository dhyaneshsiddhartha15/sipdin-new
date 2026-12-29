"use client";

/**
 * MobileMenu — the menu on phones and tablets. The list scrolls inside the panel,
 * the page behind stays still, and the two contact buttons are always in reach.
 */

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { buildEnquiry } from "@/lib/enquiry";
import { servicesMenuColumns, servicesMenuPromos } from "@/lib/servicesMenu";
import type { TranslationKey } from "@/lib/translations";

const CHAT = buildEnquiry("Hello Sidpin Digital, I would like to talk about my business.\nWhat I run: ", {}).chat;
const ROW = "flex min-h-[52px] w-full items-center rounded-xl px-3 text-[17px] font-medium text-[#0B1226] active:bg-[#4169E1]/10";

export type NavLink = { nameKey: TranslationKey; href: string };

export default function MobileMenu({ links, pathname, onClose }: { links: NavLink[]; pathname: string; onClose: () => void }) {
  const { t } = useLocale();
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    root.dataset.menu = "open";
    behind.forEach((part) => (part.inert = true));
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    // On a wide screen the normal menu takes over.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && onClose();
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = before;
      delete root.dataset.menu;
      behind.forEach((part) => (part.inert = false));
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [onClose]);

  const isHere = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <div className="lg:hidden">
      <div aria-hidden onClick={onClose} className="menu-fade fixed inset-0 -z-10 touch-none bg-[#0B1226]/50" />
      <div
        id="mobile-menu"
        className="menu-drop mt-3 flex max-h-[calc(100vh-112px)] flex-col overflow-hidden rounded-3xl bg-white font-['Inter'] shadow-[0_24px_60px_-16px_rgba(11,18,38,0.45)] ring-1 ring-[#4169E1]/20 supports-[height:100dvh]:max-h-[calc(100dvh-112px)]"
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3 [-webkit-overflow-scrolling:touch]">
          <ul>
            {links.map((link) => {
              const here = isHere(link.href);
              if (link.href === "/services") {
                return (
                  <li key={link.nameKey}>
                    <button type="button" aria-expanded={servicesOpen} aria-controls="mobile-services" onClick={() => setServicesOpen((open) => !open)} className={`${ROW} justify-between ${here ? "text-[#2A3CE8]" : ""}`}>
                      {t("nav.services")}
                      <ChevronDown size={22} aria-hidden className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
                    </button>
                    <div id="mobile-services" hidden={!servicesOpen} className="mb-2 mt-1 rounded-2xl bg-[#4169E1]/[0.07] p-2">
                      <Link href="/services" onClick={onClose} className="flex min-h-[48px] items-center rounded-xl px-3 text-[16px] font-semibold text-[#0B1226] active:bg-[#4169E1]/15">
                        {t("nav.allServices")}
                      </Link>
                      {servicesMenuColumns.map((column) => (
                        <div key={column.name} dir="ltr" lang="en">
                          <p className="px-3 pb-1 pt-3 text-[15px] font-semibold text-[#2A3CE8]">{column.name}</p>
                          <ul>
                            {column.items.map((item) => (
                              <li key={item.name}>
                                <Link href={item.href} onClick={onClose} aria-current={pathname === item.href ? "page" : undefined} className={`flex min-h-[48px] items-center gap-3 rounded-xl px-3 text-[16px] text-[#0B1226] active:bg-[#4169E1]/15 ${pathname === item.href ? "bg-white font-semibold" : ""}`}>
                                  <item.icon size={18} strokeWidth={1.75} aria-hidden className="shrink-0 text-[#4169E1]" />
                                  {item.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div dir="ltr" lang="en" className="mt-2 border-t border-[#0B1226]/10 pt-2">
                        <p className="px-3 pb-1 pt-2 text-[15px] font-semibold text-[#2A3CE8]">Fixed prices</p>
                        {servicesMenuPromos.map((promo) => (
                          <Link key={promo.title} href={promo.href} onClick={onClose} className="flex min-h-[48px] items-center justify-between gap-3 rounded-xl px-3 text-[16px] text-[#0B1226] active:bg-[#4169E1]/15">
                            {promo.title}
                            <span className="text-[15px] font-semibold">{promo.audience}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }
              return (
                <li key={link.nameKey}>
                  <Link href={link.href} onClick={onClose} aria-current={here ? "page" : undefined} className={`${ROW} ${here ? "bg-[#4169E1]/[0.07] text-[#2A3CE8]" : ""}`}>
                    {t(link.nameKey)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-[#0B1226]/10 bg-white p-3">
          <Link href="/contact" onClick={onClose} className="flex min-h-[52px] items-center justify-center rounded-full border border-[#0B1226]/30 text-[16px] font-semibold text-[#0B1226]">
            {t("nav.email")}
          </Link>
          <a href={CHAT} target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] items-center justify-center rounded-full bg-[#2A3CE8] text-[16px] font-semibold text-white">
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
