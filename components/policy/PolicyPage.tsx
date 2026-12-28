"use client";

/**
 * PolicyPage: layout for the legal pages. Sticky list of sections on the left,
 * the text on the right.
 */

import { useEffect, useMemo, useRef, useState } from "react";

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] };

export type PolicySection = {
  id: string;
  title: string;
  body: PolicyBlock[];
};

export default function PolicyPage({
  title,
  effective,
  intro,
  sections,
}: {
  title: string;
  effective: string;
  intro?: string;
  sections: PolicySection[];
}) {
  const [active, setActive] = useState(sections[0]?.id);
  const refs = useRef<Record<string, HTMLElement | null>>({});

  // Scroll-spy: highlight the section nearest the top of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    Object.values(refs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const nav = useMemo(() => sections.map((s) => ({ id: s.id, title: s.title })), [sections]);

  return (
    <main className="bg-bg text-fg">
      <section className="mx-auto max-w-[1280px] px-6 pb-10 pt-36 md:px-10 md:pt-48">
        <h1 className="max-w-[16ch] text-balance text-[40px] font-semibold leading-[1.03] tracking-[-0.03em] text-fg md:text-[72px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
          {title}
        </h1>
        <p className="mt-5 text-[17px] text-fg-2" style={{ fontFamily: "Inter, sans-serif" }}>
          {effective}
        </p>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-[1280px] px-6 py-10 md:px-10 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
          {/* Sticky section nav */}
          <aside className="hidden lg:block">
            <nav className="sticky top-28">
              <p className="mb-4 text-[16px] font-semibold text-fg" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                On this page
              </p>
              <ul className="space-y-1">
                {nav.map((s) => {
                  const on = active === s.id;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className={`block border-s-2 py-2 ps-4 text-[15px] leading-snug transition-colors ${
                          on
                            ? "border-brand font-semibold text-fg"
                            : "border-transparent text-fg-2 hover:text-fg"
                        }`}
                        style={{ fontFamily: "Inter, sans-serif" }}
                      >
                        {s.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Body */}
          <article className="max-w-2xl">
            {intro && (
              <p className="mb-12 text-[18px] leading-relaxed text-fg-2" style={{ fontFamily: "Inter, sans-serif" }}>
                {intro}
              </p>
            )}
            {sections.map((s) => (
              <section
                key={s.id}
                id={s.id}
                ref={(el) => {
                  refs.current[s.id] = el;
                }}
                className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0"
              >
                <h2 className="mb-5 text-[26px] font-semibold tracking-tight text-fg md:text-[30px]" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                  {s.title}
                </h2>
                <div className="space-y-4">
                  {s.body.map((b, i) => {
                    if (b.type === "h")
                      return (
                        <h3 key={i} className="pt-2 text-[18px] font-bold text-fg" style={{ fontFamily: "Hanken Grotesk, sans-serif" }}>
                          {b.text}
                        </h3>
                      );
                    if (b.type === "ul")
                      return (
                        <ul key={i} className="space-y-2.5 ps-1">
                          {b.items.map((it, j) => (
                            <li key={j} className="flex gap-3 text-[16px] leading-relaxed text-fg-2" style={{ fontFamily: "Inter, sans-serif" }}>
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      );
                    return (
                      <p key={i} className="text-[16px] leading-relaxed text-fg-2" style={{ fontFamily: "Inter, sans-serif" }}>
                        {b.text}
                      </p>
                    );
                  })}
                </div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </main>
  );
}
