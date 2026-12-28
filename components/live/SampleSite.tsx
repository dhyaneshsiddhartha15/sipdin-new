"use client";

import type { CSSProperties } from "react";
import { useDemo } from "./DemoContext";
import s from "./live.module.css";

/** The website itself. The same content in a browser window or on a phone. */
export default function SampleSite({ phone = false }: { phone?: boolean }) {
  const { kind, site, name } = useDemo();
  const colours = { "--ink": site.ink, "--wash": site.wash, "--button": site.button, "--buttonInk": site.buttonInk } as CSSProperties;

  return (
    <div className={`${s.site} ${phone ? s.phoneSite : ""}`} style={colours} dir="ltr" aria-hidden>
      {/* A new key plays the building animation again. */}
      <div key={kind}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/live/${kind}.webp`} alt="" width={1600} height={1000} className={s.picture} />
        <div className={s.wash} />
        <div className={s.bar}>
          <span className={`${s.brand} ${site.serif ? s.serif : ""}`}>{name || "\u00a0"}</span>
          <span className={s.links}>{site.nav.map((n) => <span key={n}>{n}</span>)}</span>
          <span className={s.burger}><i /><i /><i /></span>
        </div>
        <div className={s.words}>
          <p className={`${s.big} ${name.length > 15 ? s.long : ""} ${site.serif ? s.serif : ""}`}>{name || "\u00a0"}</p>
          <p className={s.line}>{site.line}</p>
          <span className={s.go}>{site.cta}</span>
        </div>
        <div className={`${s.module} ${site.module.type === "booking" ? s.booking : ""}`}>
          {site.module.items.map(([a, b]) =>
            site.module.type === "booking" ? (
              <div key={a} className={s.cell}><span>{a}</span><b>{b}</b></div>
            ) : (
              <div key={a} className={s.cell}><b>{a}</b><span>{b}</span></div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
