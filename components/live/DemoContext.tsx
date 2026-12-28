"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { DEMO_ORDER, DEMO_SITES, type DemoKind, type DemoSite } from "@/lib/demoSites";
import { whatsappUrl } from "@/lib/site";

/**
 * The business the homepage is talking about. The visitor's own once they type a name,
 * an example until then. Every section below the first one uses it.
 */
type Demo = {
  kind: DemoKind;
  site: DemoSite;
  /** Exactly what is in the box. */
  typed: string;
  /** What the sample website shows. */
  name: string;
  own: boolean;
  setKind: (k: DemoKind) => void;
  setTyped: (v: string) => void;
  chat: string;
};

/** Counts how many visitors use the sample, by type of business. The name they type is never sent. */
export function track(event: string, kind: DemoKind) {
  const layer = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
  layer?.push({ event, business_type: kind });
}

const Context = createContext<Demo | null>(null);
const PAUSE = 6500;

/** `only` keeps the page on one kind of business and stops the samples changing by themselves. */
export function DemoProvider({ children, only }: { children: ReactNode; only?: DemoKind }) {
  const [kind, setKindState] = useState<DemoKind>(only ?? "hotel");
  const [typed, setTypedState] = useState("");
  /** Letters of the example name shown so far, while the page types it by itself. */
  const [shown, setShown] = useState(DEMO_SITES[only ?? "hotel"].example.length);
  const touched = useRef(false);
  const counted = useRef(false);

  // A link can arrive with the business already filled in: /sample-website?type=hotel&name=Ganga+View
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const asked = new URLSearchParams(window.location.search);
      const type = only ? undefined : DEMO_ORDER.find((k) => k === asked.get("type"));
      const business = asked.get("name")?.trim();
      if (!type && !business) return;
      touched.current = true;
      if (type) {
        setKindState(type);
        setShown(DEMO_SITES[type].example.length);
      }
      if (business) setTypedState(business.slice(0, 32));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [only]);

  // Until the visitor takes over, show one business after another.
  useEffect(() => {
    if (only || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let at = 0;
    const next = () => {
      if (touched.current) return;
      if (document.hidden || window.scrollY > window.innerHeight * 0.6) {
        timer = window.setTimeout(next, 1500);
        return;
      }
      at = (at + 1) % DEMO_ORDER.length;
      const k = DEMO_ORDER[at];
      setKindState(k);
      let n = 0;
      const type = () => {
        if (touched.current) return;
        n += 1;
        setShown(n);
        timer = window.setTimeout(n < DEMO_SITES[k].example.length ? type : next, n < DEMO_SITES[k].example.length ? 70 : PAUSE);
      };
      setShown(0);
      timer = window.setTimeout(type, 350);
    };
    timer = window.setTimeout(next, PAUSE);
    return () => window.clearTimeout(timer);
  }, [only]);

  const setKind = useCallback((k: DemoKind) => {
    touched.current = true;
    setKindState(k);
    setShown(DEMO_SITES[k].example.length);
  }, []);
  const setTyped = useCallback((v: string) => {
    touched.current = true;
    if (!counted.current) {
      counted.current = true;
      track("sample_site_typed", kind);
    }
    setTypedState(v.slice(0, 32));
  }, [kind]);

  const value = useMemo<Demo>(() => {
    const site = DEMO_SITES[kind];
    const own = typed.trim().length > 0;
    const name = own ? typed.trim() : site.example.slice(0, shown);
    return {
      kind,
      site,
      typed,
      name,
      own,
      setKind,
      setTyped,
      chat: whatsappUrl(
        `Namaste Sidpin Digital, I made a sample website on your page and want a real one.\nBusiness name: ${own ? name : ""}\nType: ${site.label}\nCity:`,
      ),
    };
  }, [kind, typed, shown, setKind, setTyped]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useDemo() {
  const demo = useContext(Context);
  if (!demo) throw new Error("useDemo needs DemoProvider around it");
  return demo;
}
