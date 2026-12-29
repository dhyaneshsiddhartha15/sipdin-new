"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import MobileMenu, { type NavLink } from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import { servicesMenuColumns, servicesMenuPromos } from "@/lib/servicesMenu";
import { useLocale } from "@/contexts/LocaleContext";

const NAV_LINKS: NavLink[] = [
  { nameKey: "nav.home", href: "/" },
  { nameKey: "nav.about", href: "/about" },
  { nameKey: "nav.services", href: "/services" },
  { nameKey: "nav.caseStudies", href: "/case-studies" },
  { nameKey: "nav.pricing", href: "/pricing" },
  { nameKey: "nav.studio", href: "/services/video-production" },
  { nameKey: "nav.sidpinAi", href: "/sidpin-ai" },
];

export default function Navbar() {
  const { t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  /**
   * The services menu opens under the mouse and on a click. It never closes by surprise:
   * a mouse that slips off has a moment to come back, and after a click it stays open until
   * the visitor chooses a page, clicks elsewhere, clicks "Services" again or presses Escape.
   */
  const servicesBox = useRef<HTMLDivElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const clicked = useRef(false);
  const leaving = useRef(0);

  const showServices = () => {
    window.clearTimeout(leaving.current);
    setServicesOpen(true);
  };
  const hideServices = useCallback(() => {
    window.clearTimeout(leaving.current);
    clicked.current = false;
    setServicesOpen(false);
  }, []);
  const mouseLeft = () => {
    window.clearTimeout(leaving.current);
    if (!clicked.current) leaving.current = window.setTimeout(hideServices, 350);
  };
  const clickServices = () => {
    if (servicesOpen && clicked.current) return hideServices();
    clicked.current = true;
    showServices();
  };

  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      hideServices();
      servicesButton.current?.focus();
    };
    const onPress = (event: PointerEvent) => !servicesBox.current?.contains(event.target as Node) && hideServices();
    // The cookie note and the WhatsApp button step aside while the menu is open (see globals.css).
    const root = document.documentElement;
    root.dataset.menu = "open";
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      delete root.dataset.menu;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [servicesOpen, hideServices]);
  useEffect(() => () => window.clearTimeout(leaving.current), []);

  return (
    <nav aria-label="Main" className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-5 pointer-events-none">
      <style>{`
        @keyframes nav-pop {
          0% { transform: translateY(0); }
          40% { transform: translateY(-4px); }
          70% { transform: translateY(1px); }
          100% { transform: translateY(0); }
        }
        .nav-pill-link:hover { animation: nav-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); }
      `}</style>

      <div className="pointer-events-auto relative w-full max-w-[1080px]">
        {/* The pill */}
        <div
          className="flex items-center justify-between gap-4 rounded-full px-2.5 py-2.5 ring-1 ring-[#4169E1]/30 shadow-[0_0_12px_rgba(65,105,225,0.18),0_18px_45px_-18px_rgba(0,0,0,0.25)]"
          style={{
            background: "#ffffff",
          }}
        >
          {/* Logo circle — Sidpin Digital mark */}
          <Link
            href="/"
            aria-label="Sidpin Digital home"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white ring-1 ring-[#4169E1]/20 transition-transform duration-300 hover:rotate-[15deg]"
          >
            <img
              src="/logo-mark.png"
              alt=""
              className="h-7 w-7 object-contain"
            />
          </Link>

          {/* Center links */}
          <div className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/services"
                  ? pathname.startsWith("/services")
                  : pathname === link.href;
              const isServices = link.href === "/services";
              const isSidpinAi = link.href === "/sidpin-ai";
              return (
                <div
                  key={link.nameKey}
                  className={isServices ? "static" : "relative"}
                  {...(isServices && {
                    ref: servicesBox,
                    onPointerEnter: (event: React.PointerEvent) => event.pointerType === "mouse" && showServices(),
                    onPointerLeave: (event: React.PointerEvent) => event.pointerType === "mouse" && mouseLeft(),
                    // Tab out of the last link closes the menu. A click on empty space inside it does not.
                    onBlur: (event: React.FocusEvent) => event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && hideServices(),
                    onClick: (event: React.MouseEvent) => (event.target as Element).closest("a") && hideServices(),
                  })}
                >
                  {isServices ? (
                    <button
                      ref={servicesButton}
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-menu"
                      onClick={clickServices}
                      className={`nav-pill-link inline-flex cursor-pointer items-center gap-1 py-3 font-['Inter'] text-[15.5px] font-medium transition-colors duration-200 ${isActive || servicesOpen ? "text-[#0B1226]" : "text-[#0B1226]/70 hover:text-[#0B1226]"}`}
                    >
                      {t(link.nameKey)}
                      <ChevronDown size={16} aria-hidden className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      aria-current={pathname === link.href ? "page" : undefined}
                      className={`nav-pill-link inline-block py-3 font-['Inter'] text-[15.5px] font-medium transition-colors duration-200 ${
                        isSidpinAi
                          ? "text-[#4169E1] hover:text-[#2E4FB8]"
                          : isActive
                          ? "text-[#0B1226]"
                          : "text-[#0B1226]/70 hover:text-[#0B1226]"
                      }`}
                    >
                      {t(link.nameKey)}
                    </Link>
                  )}

                  {/* Services mega-menu */}
                  {isServices && servicesOpen && (
                    <div id="services-menu" className="absolute left-1/2 top-full z-50 -mt-2.5 w-[min(1180px,calc(100vw-2rem))] -translate-x-1/2 pt-[26px]">
                      <div className="max-h-[calc(100dvh-124px)] overflow-y-auto overscroll-contain rounded-[24px] bg-white p-7 ring-1 ring-[#4169E1]/20 shadow-[0_0_12px_rgba(65,105,225,0.15),0_28px_70px_-16px_rgba(11,18,38,0.28)]">
                        <Link href="/services" className="group mb-5 flex min-h-[44px] w-fit items-center gap-2 rounded-xl px-2 font-['Inter'] text-[17px] font-semibold text-[#0B1226]">
                          All services
                          <ArrowRight size={18} aria-hidden className="text-[#4169E1] transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>

                        {/* Category columns */}
                        <div className="grid grid-cols-3 gap-x-6 gap-y-8">
                          {servicesMenuColumns.map((col) => (
                            <div key={col.name}>
                              <p className="mb-3 px-2 font-['Inter'] text-[15px] font-semibold text-[#4169E1]">
                                {col.name}
                              </p>
                              <div className="flex flex-col">
                                {col.items.map((item) => {
                                  const Icon = item.icon;
                                  return (
                                    <Link
                                      key={item.name}
                                      href={item.href}
                                      className="group flex items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-[#4169E1]/[0.06]"
                                    >
                                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#4169E1]/10 text-[#4169E1] transition-colors group-hover:bg-[#4169E1] group-hover:text-white">
                                        <Icon className="h-[17px] w-[17px]" strokeWidth={1.75} />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block font-['Inter'] text-[15px] font-semibold text-[#0B1226]">
                                          {item.name}
                                        </span>
                                        <span className="block font-['Inter'] text-[13px] leading-snug text-[#0B1226]/70">
                                          {item.description}
                                        </span>
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Promo row */}
                        <div className="mt-6 grid grid-cols-4 gap-5 border-t border-[#0B1226]/10 pt-6">
                          {servicesMenuPromos.map((promo) => {
                            const Icon = promo.icon;
                            return (
                              <Link
                                key={promo.title}
                                href={promo.href}
                                className="group flex items-start gap-3 rounded-xl px-2 py-1 transition-colors hover:bg-[#4169E1]/[0.06]"
                              >
                                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#4169E1]/10 text-[#4169E1] transition-colors group-hover:bg-[#4169E1] group-hover:text-white">
                                  <Icon className="h-[19px] w-[19px]" strokeWidth={1.75} />
                                </span>
                                <span className="min-w-0">
                                  <span className="flex flex-wrap items-baseline gap-x-2">
                                    <span className="font-['Inter'] text-[15px] font-semibold text-[#0B1226]">
                                      {promo.title}
                                    </span>
                                    <span className="whitespace-nowrap font-['Inter'] text-[13px] font-semibold text-[#4169E1]">
                                      {promo.audience}
                                    </span>
                                  </span>
                                  <span className="block font-['Inter'] text-[13px] leading-snug text-[#0B1226]/70">
                                    {promo.description}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right cluster: theme toggle + language + email pill */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle className="!h-12 !w-12 !border-[#4169E1]/20 !bg-[#4169E1]/10 !text-[#4169E1] hover:!border-[#4169E1]/50 hover:!text-[#4169E1]" />
            <LanguageSwitcher />
            <Link
              href="/contact"
              className="hidden items-center rounded-full bg-[#4169E1] px-6 py-3 font-['Inter'] text-[15px] font-medium text-white shadow-[0_0_10px_rgba(65,105,225,0.35)] transition-transform duration-300 hover:scale-[1.03] sm:flex"
            >
              {t("nav.email")}
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="grid h-12 w-12 place-items-center rounded-full bg-[#4169E1]/10 text-[#4169E1] lg:hidden"
            >
              {menuOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
            </button>
          </div>
        </div>

        {menuOpen && <MobileMenu links={NAV_LINKS} pathname={pathname} onClose={closeMenu} />}
      </div>
    </nav>
  );
}
