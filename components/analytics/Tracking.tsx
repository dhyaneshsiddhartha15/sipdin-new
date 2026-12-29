"use client";

/**
 * Tracking — counts the taps that matter on every page: WhatsApp, call, email and payment.
 * It also notes when a visitor came from a link made for one organisation (/for/new-vision).
 */

import { useEffect } from "react";
import { track, type Action } from "@/lib/track";

function actionFor(link: HTMLAnchorElement): Action | null {
  if (link.protocol === "tel:") return "call_click";
  if (link.protocol === "mailto:") return "email_click";
  if (/^(wa\.me|(api|web)\.whatsapp\.com)$/.test(link.hostname)) return "whatsapp_click";
  if (/(^|\.)(razorpay\.com|rzp\.io)$/.test(link.hostname)) return "payment_click";
  return null;
}

export default function Tracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // Left and middle buttons open a link. The right button only opens a menu.
      if (event.button > 1) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      const action = link && actionFor(link);
      if (action) track(action, { on_page: location.pathname });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const pitch = query.get("utm_source") === "pitch" ? query.get("utm_content")?.toLowerCase() : null;
    if (pitch && /^[a-z0-9-]{2,40}$/.test(pitch)) track("pitch_visit", { pitch });
  }, []);

  return null;
}
