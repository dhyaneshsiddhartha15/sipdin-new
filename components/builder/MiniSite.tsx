"use client";

/** A small, still picture of a design with someone's own name on it. It is the real website, drawn small. */

import { useEffect, useMemo, useRef, useState } from "react";
import { still } from "@/lib/sites/frame";
import { newSite } from "@/lib/sites/designs";
import { drawSheet, siteCss } from "@/lib/sites/page";
import { isArabic } from "@/lib/sites/words";
import { framePhoto } from "./edit";

const WIDE = 1280;

export default function MiniSite({ design, name = "", place = "", ratio = 0.66, phone = false }: { design: string; name?: string; place?: string; ratio?: number; phone?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [near, setNear] = useState(false);
  const [text, setText] = useState({ name, place });
  const full = phone ? 390 : WIDE;

  useEffect(() => { const t = setTimeout(() => setText({ name, place }), 350); return () => clearTimeout(t); }, [name, place]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const size = new ResizeObserver(() => setWidth(el.clientWidth));
    const see = new IntersectionObserver((hits) => hits.some((h) => h.isIntersecting) && setNear(true), { rootMargin: "500px" });
    size.observe(el);
    see.observe(el);
    return () => { size.disconnect(); see.disconnect(); };
  }, []);

  const doc = useMemo(() => {
    if (!near) return "";
    const site = newSite(design, text.name, text.place);
    const page = drawSheet(site, "home", "view", (i, w) => framePhoto(i, Math.min(w, 1100)))!;
    const end = page.body.indexOf("</section>") + 10;
    return still(siteCss(site, `${location.origin}/fonts/sites/`).join(""), page.bodyClass, `${page.body.slice(0, end)}</main>`, isArabic(site));
  }, [design, near, text]);

  return (
    <div ref={box} aria-hidden className="relative w-full overflow-hidden bg-[#e4e7ee]" style={{ aspectRatio: `${1 / ratio}` }}>
      {doc && width > 0 && <iframe title="" tabIndex={-1} sandbox="" srcDoc={doc} className="pointer-events-none absolute left-0 top-0 origin-top-left border-0" style={{ width: full, height: full * ratio, transform: `scale(${width / full})` }} />}
    </div>
  );
}
