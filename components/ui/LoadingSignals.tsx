"use client";

/**
 * LoadingSignals — tells people that something is happening.
 * 1. A blue line at the top as soon as a link to another page is tapped, and the word "Loading" if it takes longer.
 * 2. A short note when a tap opens WhatsApp, the phone, email, a payment or another website.
 * 3. A soft pulse in the place of every picture that has not arrived yet.
 */

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "@/contexts/LocaleContext";

/** `from` is the page where the tap happened: once another page is open, the signal is over. */
type Signal = { page: boolean; text: string; from: string } | null;

const WORDS = {
  en: {
    page: "Loading the page…",
    slow: "Still loading. Your internet may be slow.",
    offline: "No internet. Please check your connection.",
    whatsapp: "Opening WhatsApp…",
    pay: "Opening the payment page…",
    call: "Opening your phone app…",
    mail: "Opening your email app…",
    site: "Opening in a new tab…",
  },
  ar: {
    page: "جارٍ تحميل الصفحة…",
    slow: "ما زال التحميل جاريًا. قد يكون الإنترنت بطيئًا.",
    offline: "لا يوجد اتصال بالإنترنت. تحقق من الاتصال.",
    whatsapp: "جارٍ فتح واتساب…",
    pay: "جارٍ فتح صفحة الدفع…",
    call: "جارٍ فتح تطبيق الهاتف…",
    mail: "جارٍ فتح تطبيق البريد…",
    site: "جارٍ الفتح في علامة تبويب جديدة…",
  },
};

function outsideWord(url: URL): keyof typeof WORDS.en | null {
  if (url.protocol === "tel:") return "call";
  if (url.protocol === "mailto:") return "mail";
  if (!url.protocol.startsWith("http")) return null;
  if (url.hostname === "wa.me") return "whatsapp";
  if (/razorpay/.test(url.hostname)) return "pay";
  return "site";
}

export default function LoadingSignals() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const words = WORDS[locale.language] ?? WORDS.en;
  const [last, setSignal] = useState<Signal>(null);
  const signal = last?.from === pathname ? last : null;
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const later = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms));
    const stop = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      setSignal(null);
    };
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      const from = location.pathname;
      const inside = url.origin === location.origin;
      if (inside && link.target !== "_blank") {
        if (url.pathname === location.pathname) return;
        stop();
        if (!navigator.onLine) {
          // Stay on this page instead of falling into the browser's error page.
          event.preventDefault();
          setSignal({ page: false, text: words.offline, from });
          later(4000, stop);
          return;
        }
        setSignal({ page: true, text: "", from });
        later(500, () => setSignal({ page: true, text: words.page, from }));
        later(8000, () => setSignal({ page: true, text: words.slow, from }));
        later(30000, stop);
        return;
      }
      const word = outsideWord(url);
      if (!word) return;
      stop();
      setSignal({ page: false, text: words[word], from });
      later(2500, stop);
    };
    const onHide = () => document.hidden && stop();
    document.addEventListener("click", onClick, true);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pageshow", stop);
    return () => {
      timers.current.forEach(clearTimeout);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pageshow", stop);
    };
  }, [words]);

  // Pictures that are still on their way.
  useEffect(() => {
    const done = (event: Event) => (event.currentTarget as HTMLImageElement).removeAttribute("data-wait");
    const mark = (scope: ParentNode) =>
      scope.querySelectorAll<HTMLImageElement>("img[data-nimg]").forEach((img) => {
        if (img.complete || img.hasAttribute("data-wait") || img.clientWidth < 90) return;
        img.setAttribute("data-wait", "");
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
      });
    mark(document);
    const watcher = new MutationObserver((changes) => changes.forEach((change) => change.addedNodes.forEach((node) => node instanceof Element && node.parentElement && mark(node.parentElement))));
    watcher.observe(document.body, { childList: true, subtree: true });
    return () => watcher.disconnect();
  }, []);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-0 z-[100]">
      {signal?.page && <span aria-hidden className="page-bar block h-[4px] w-full origin-left bg-[#2A3CE8] rtl:origin-right" />}
      {signal?.text && (
        <span className="absolute left-1/2 top-[104px] flex w-max max-w-[calc(100vw-40px)] -translate-x-1/2 items-center gap-3 rounded-full bg-[#2A3CE8] px-5 py-3 font-['Inter'] text-[16px] font-medium text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
          <span aria-hidden className="spin h-5 w-5 shrink-0 rounded-full border-[2.5px] border-white/30 border-t-white" />
          {signal.text}
        </span>
      )}
    </div>
  );
}
