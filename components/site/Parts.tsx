import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { PHONE, PHONE_URL, UDYAM_NUMBER, UDYAM_PORTAL } from "@/lib/site";

/** Building blocks shared by every inner page, so they all look like the homepage. */

export const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
export const BODY = { fontFamily: "Inter, sans-serif" };
export const WRAP = "mx-auto max-w-[1280px] px-6 md:px-10";
export const H2 = "text-balance text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[48px]";
export const H3 = "text-[20px] font-semibold leading-snug tracking-[-0.01em]";

const external = (href: string) => /^https?:/.test(href);

/** First block of an inner page: one heading, one short paragraph, one action. */
export function PageHead({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <section className={`${WRAP} pb-16 pt-36 md:pb-20 md:pt-48`}>
      <h1
        className="max-w-[17ch] text-balance font-semibold leading-[1.03] tracking-[-0.03em]"
        style={{ ...HEAD, fontSize: "clamp(40px, 5.8vw, 80px)" }}
      >
        {title}
      </h1>
      <p className="mt-6 max-w-[58ch] text-[18px] leading-relaxed text-fg-2 md:text-[20px]">{text}</p>
      {children && <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">{children}</div>}
    </section>
  );
}

export function MainButton({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  const look = light ? "bg-white text-[#0d1738] hover:bg-[#eef2ff]" : "bg-[#2a3ce8] text-white hover:bg-[#1f2db8]";
  const className = `inline-flex min-h-[54px] items-center justify-center rounded-full px-7 text-center text-[17px] font-semibold transition-colors duration-200 sm:px-8 ${look}`;
  return external(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  );
}

export function TextLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  const className = `inline-flex min-h-[44px] w-fit items-center gap-2 text-[16px] font-semibold underline-offset-4 hover:underline ${light ? "text-white" : "text-brand"}`;
  const inside = (
    <>
      {children}
      <ArrowRight size={17} aria-hidden className="shrink-0 rtl:rotate-180" />
    </>
  );
  return external(href) ? (
    <a href={href} className={className}>{inside}</a>
  ) : (
    <Link href={href} className={className}>{inside}</Link>
  );
}

export type Row = { name: string; what: string; price?: string; href?: string };

/** A list of services: name, what you get, price. The whole row is the link. */
export function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="border-b border-line">
      {rows.map((r) => {
        const inside = (
          <>
            <span>
              <span className="block text-[20px] font-semibold transition-colors duration-200 group-hover:text-brand" style={HEAD}>{r.name}</span>
              <span className="mt-1 block max-w-[54ch] text-[16px] leading-relaxed text-fg-2">{r.what}</span>
            </span>
            {r.price && <span className="text-[18px] font-semibold tabular-nums sm:text-end" style={HEAD}>{r.price}</span>}
          </>
        );
        const className = "group grid gap-1.5 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8";
        return (
          <li key={r.name} className="border-t border-line">
            {!r.href ? (
              <div className="grid gap-1.5 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">{inside}</div>
            ) : external(r.href) ? (
              <a href={r.href} className={className}>{inside}</a>
            ) : (
              <Link href={r.href} className={className}>{inside}</Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Heading on the left, content on the right. */
export function Split({ title, text, children, tint = false, id }: { title: string; text?: string; children: ReactNode; tint?: boolean; id?: string }) {
  return (
    <section id={id} className={`scroll-mt-28 ${tint ? "bg-surface-2" : ""}`}>
      <div className={`${WRAP} grid gap-10 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
        <div>
          <h2 className={H2} style={HEAD}>{title}</h2>
          {text && <p className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-fg-2">{text}</p>}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export type Point = { title: string; text: string };

export function Points({ items, numbered = false }: { items: Point[]; numbered?: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="border-b border-line">
      {items.map((s, n) => (
        <li key={s.title} className="flex gap-5 border-t border-line py-6">
          {numbered && <span className="w-6 shrink-0 text-[20px] font-semibold text-brand" style={HEAD}>{n + 1}</span>}
          <div>
            <h3 className={H3} style={HEAD}>{s.title}</h3>
            <p className="mt-1.5 max-w-[58ch] text-[16px] leading-relaxed text-fg-2">{s.text}</p>
          </div>
        </li>
      ))}
    </List>
  );
}

export type Question = { q: string; a: string };

/** Questions that open on a tap. The same words go to search engines, so keep one block on a page. */
export function Questions({ items }: { items: Question[] }) {
  const data = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <div className="border-b border-line">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      {items.map((f) => (
        <details key={f.q} className="group border-t border-line">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-[19px] font-semibold leading-snug [&::-webkit-details-marker]:hidden" style={HEAD}>
            {f.q}
            <Plus size={20} aria-hidden className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-[62ch] pb-6 text-[16px] leading-relaxed text-fg-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Closing card. */
export function CallToAction({ title, text, href, label, tel = true, children }: { title: string; text: string; href: string; label: string; tel?: boolean; children?: ReactNode }) {
  return (
    <section className={`${WRAP} py-16 md:py-24`}>
      <div className="rounded-[32px] bg-[#0d1738] p-8 text-white md:p-16">
        <h2 className={`${H2} max-w-[20ch]`} style={HEAD}>{title}</h2>
        <p className="mt-5 max-w-[54ch] text-[18px] leading-relaxed text-white/80">{text}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <MainButton href={href} light>{label}</MainButton>
          {tel && (
            <a href={PHONE_URL} className="inline-flex min-h-[44px] items-center text-[17px] font-semibold text-white underline-offset-4 hover:underline">
              Call {PHONE}
            </a>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

/** MSME registration in one line, with the government website where it can be checked. */
export function MsmeNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[16px] leading-relaxed text-fg-2 ${className}`}>
      Sidpin Digital is a registered MSME (micro enterprise) with the Government of India. Udyam Registration No.{" "}
      <span className="whitespace-nowrap font-semibold text-fg">{UDYAM_NUMBER}</span>. You can{" "}
      <a href={UDYAM_PORTAL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline-offset-4 hover:underline">
        check it on the government website
      </a>
      , under Print/Verify.
    </p>
  );
}
