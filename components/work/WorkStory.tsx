/** WorkStory — one client project: what they needed, what we made and what it looks like. */

import { t, to } from "#i18n";
import Image from "next/image";
import Link from "@/i18n/Link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { CityChips } from "@/components/shared/CityLinks";
import FinalStep from "@/components/shared/FinalStep";
import { BODY, H1, H2, HEAD, LINK, PAD, WRAP } from "@/components/shared/styles";
import { answersFor, designFor, offerFor, startFor } from "@/lib/caseStories";
import { moreWork, workPath, type CaseStudy } from "@/lib/caseStudies";
import { pageName, pagesShowing } from "@/lib/cities";
import CrmFlow from "./CrmFlow";
import Film from "./Film";
import StudyCard from "./StudyCard";

const GRID = "lg:grid lg:grid-cols-[1fr_1.7fr] lg:gap-16";

function Links({ study, dark = false }: { study: CaseStudy; dark?: boolean }) {
  if (!study.links) return null;
  return (
    <ul className={`flex flex-wrap gap-x-8 gap-y-1 ${dark ? "mt-6" : "mt-4 lg:col-start-2"}`}>
      {study.links.map((link) => (
        <li key={link.href}>
          <a
            href={to(link.href)}
            {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`inline-flex min-h-[48px] items-center gap-1.5 text-[18px] font-semibold underline underline-offset-4 ${dark ? "decoration-white/50 hover:decoration-white" : "text-fg decoration-fg/40 hover:decoration-fg"}`}
            style={BODY}
          >
            {link.label} <ArrowUpRight size={18} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function WorkStory({ study: original }: { study: CaseStudy }) {
  const study = t(original);
  const { picture, film } = study;
  const tall = picture && picture.w / picture.h < 1.4;
  const panel = study.panel ? { background: study.panel } : { backgroundColor: study.tile ?? `color-mix(in srgb, ${study.colour} 20%, transparent)` };
  const ending = Boolean(study.result || study.review);
  const answers = t(answersFor(original));
  const start = t(startFor(original));
  const offer = t(offerFor(original));
  const design = t(designFor(original));
  return (
    <main>
      <BreadcrumbJsonLd trail={[{ name: t("Our work"), path: "/case-studies" }, { name: study.name, path: workPath(study) }]} />
      <section className="bg-bg pb-[56px] pt-[112px] md:pb-[88px] md:pt-[152px]">
        <div className={WRAP}>
          <Link href="/case-studies" className="inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium text-fg-2 hover:text-fg" style={BODY}>
            <ArrowLeft size={17} aria-hidden />{" "}{t("Our work")}
          </Link>
          <p className="mt-3 text-[16px] font-medium text-fg md:text-[17px]" style={BODY}>
            {study.name} <span className="text-fg-2">· {study.what}</span>
          </p>
          <h1 className={`${H1} mt-3 max-w-[900px] text-fg`} style={HEAD}>
            {study.title}
          </h1>
          <p className="mt-4 max-w-[660px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
            {study.intro}
          </p>

          <div className="mt-8 md:mt-12">
            {film ? (
              <Film {...film} name={study.name} />
            ) : picture ? (
              <div className={`relative overflow-hidden rounded-2xl md:rounded-3xl ${tall ? "" : study.heroPhone ? "px-4 pt-6 sm:pe-0 md:ps-12 md:pt-14" : "px-4 pt-6 md:px-14 md:pt-14"}`} style={panel}>
                <Image
                  src={picture.src}
                  alt={picture.alt}
                  width={picture.w}
                  height={picture.h}
                  priority
                  sizes="(max-width: 1200px) 100vw, 1120px"
                  className={tall ? "mx-auto max-h-[720px] w-full object-cover md:w-auto md:object-contain" : `h-auto w-full rounded-t-lg md:rounded-t-2xl ${study.heroPhone ? "sm:w-[76%]" : ""}`}
                />
                {study.heroPhone && (
                  <Image
                    src={study.heroPhone.src}
                    alt={study.heroPhone.alt}
                    width={study.heroPhone.w}
                    height={study.heroPhone.h}
                    sizes="230px"
                    className="absolute end-4 top-[24%] hidden h-auto w-[21%] rounded-[20px] border-4 border-[#14161c] shadow-[0_24px_50px_-18px_rgba(60,30,0,0.6)] sm:block md:end-8 md:rounded-[30px] md:border-[6px]"
                  />
                )}
              </div>
            ) : null}
          </div>

          {study.facts && (
            <dl className="mt-8 grid gap-6 sm:grid-cols-3 md:mt-12">
              {study.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse justify-end border-t border-line pt-4">
                  <dt className="mt-1 max-w-[260px] text-[16px] leading-snug text-fg-2" style={BODY}>
                    {fact.label}
                  </dt>
                  <dd className="text-[38px] font-semibold leading-none tracking-tight text-fg md:text-[48px]" style={HEAD}>
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className={`bg-surface ${PAD}`}>
        <div className={WRAP}>
          <div className={GRID}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("What they needed")}
            </h2>
            <p className="mt-4 text-[19px] leading-relaxed text-fg md:text-[22px] lg:mt-2" style={BODY}>
              {study.need}
            </p>
          </div>
          <div className={`mt-12 md:mt-20 ${GRID}`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("What we made")}
            </h2>
            <ul className="mt-5 border-t border-line lg:mt-2">
              {study.made.map((part) => (
                <li key={part.title} className="border-b border-line py-5 md:grid md:grid-cols-[1fr_1.6fr] md:gap-8">
                  <h3 className="text-[20px] font-semibold leading-tight text-fg" style={HEAD}>
                    {part.title}
                  </h3>
                  <p className="mt-1.5 text-[17px] leading-relaxed text-fg-2 md:mt-0" style={BODY}>
                    {part.text}
                  </p>
                </li>
              ))}
            </ul>
            {!ending && <Links study={study} />}
          </div>
        </div>
      </section>

      {study.crm && (
        <section className={`bg-[#F6F1EA] dark:bg-[#14110B] ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {study.crm.title}
            </h2>
            <p className="mt-3 max-w-[660px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {study.crm.text}
            </p>
            <CrmFlow steps={study.crm.steps} note={study.crm.note} />
          </div>
        </section>
      )}

      {answers && (
        <section className={`${study.crm ? "bg-surface" : "bg-[#F6F1EA] dark:bg-[#14110B]"} ${PAD}`}>
          <div className={`${WRAP} ${GRID}`}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {answers.title}
            </h2>
            <div className="mt-6 lg:mt-2">
              <dl className="border-t border-line">
                {answers.rows.map((row) => (
                  <div key={row.ask} className="border-b border-line py-5">
                    <dt className="text-[22px] font-semibold leading-tight text-fg md:text-[25px]" style={HEAD}>
                      &ldquo;{row.ask}&rdquo;
                    </dt>
                    <dd className="mt-2 text-[17px] leading-relaxed text-fg-2 md:text-[18px]" style={BODY}>
                      {row.answer}
                    </dd>
                  </div>
                ))}
              </dl>
              {answers.note && (
                <p className="mt-5 text-[16px] leading-relaxed text-fg-2" style={BODY}>
                  {answers.note}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {(study.phones || study.wide || study.swatches) && (
        <section className={`bg-bg ${PAD}`}>
          <div className={WRAP}>
            <h2 className={`${H2} text-fg`} style={HEAD}>
              {t("See it")}
            </h2>
            {study.swatches && (
              <ul className="mt-6 flex h-[220px] overflow-hidden rounded-2xl border border-line md:h-[300px]">
                {study.swatches.map((colour) => (
                  <li key={colour.hex} className="flex-1" style={{ backgroundColor: colour.hex }}>
                    <span className="sr-only">{colour.name}</span>
                  </li>
                ))}
              </ul>
            )}
            {study.phones && (
              <ul className="-mx-[20px] mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[20px] pb-3 md:mx-0 md:mt-8 md:justify-center md:gap-8 md:rounded-3xl md:px-10 md:py-14" style={panel}>
                {study.phones.map((shot) => (
                  <li key={shot.src} className="w-[62%] shrink-0 snap-center py-5 first:ms-auto last:me-auto sm:w-[38%] md:w-[250px] md:py-0">
                    <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(max-width: 768px) 62vw, 250px" className="h-auto w-full rounded-[26px] border-[5px] border-[#14161c] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)]" />
                  </li>
                ))}
              </ul>
            )}
            {study.wide?.map((shot) => (
              <figure key={shot.src} className="mt-6 md:mt-8">
                <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(max-width: 1200px) 100vw, 1120px" className={`h-auto w-full rounded-xl border border-line md:rounded-2xl ${shot.w / shot.h < 1.2 ? "mx-auto md:max-w-[760px]" : ""}`} />
                {shot.caption && (
                  <figcaption className="mt-3 text-[16px] leading-relaxed text-fg-2" style={BODY}>
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {ending && (
        <section className="bg-[#0C1424] py-[52px] text-white md:py-[80px]">
          <div className={WRAP}>
            {study.result && (
              <p className="max-w-[860px] text-balance text-[26px] font-medium leading-snug md:text-[36px]" style={HEAD}>
                {study.result}
              </p>
            )}
            {study.review && (
              <figure className={study.result ? "mt-8" : ""}>
                <blockquote className="max-w-[860px] text-balance text-[26px] font-medium leading-snug md:text-[36px]" style={HEAD}>
                  &ldquo;{study.review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-[16px] text-white/80" style={BODY}>
                  {study.review.name}
                </figcaption>
              </figure>
            )}
            <Links study={study} dark />
          </div>
        </section>
      )}

      <section className={`bg-bg ${PAD}`}>
        <div className={WRAP}>
          {start && (
            <div className="mb-12 md:mb-20">
              <h2 className={`${H2} max-w-[820px] text-fg`} style={HEAD}>
                {t("What it takes to have something like this")}
              </h2>
              <dl className="mt-6 grid border-t border-line md:mt-9 md:grid-cols-3 md:gap-10 md:border-0">
                {[[t("What it costs"), start.price], [t("How long it takes"), start.time], [t("Your first step"), start.first]].map(([label, text]) => (
                  <div key={label} className="border-b border-line py-5 md:border-b-0 md:border-t">
                    <dt className="text-[21px] font-semibold leading-tight text-fg md:text-[24px]" style={HEAD}>
                      {label}
                    </dt>
                    <dd className="mt-2 text-[17px] leading-relaxed text-fg-2" style={BODY}>
                      {text}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <FinalStep title={offer.title} text={offer.text} message={t("Hello Sidpin Digital, I saw your work for {name} and would like something similar.\nWhat I run: ", { name: study.name })} />
          <div className="mt-5 flex flex-col items-start gap-x-10 sm:flex-row sm:flex-wrap">
            {[design, study.service].map((next) => next && (
              <Link key={next.href} href={next.href} className={`inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
                {next.label}
              </Link>
            ))}
          </div>

          <div className="mt-10 empty:hidden md:mt-14">
            <CityChips title={t("More like this, near you")} links={pagesShowing(study.slug).map((page) => ({ label: pageName(page), href: page.path }))} />
          </div>

          <h2 className="mt-12 text-[28px] font-semibold tracking-tight text-fg md:mt-20 md:text-[36px]" style={HEAD}>
            {t("More of our work")}
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
            {moreWork(original).map((other) => (
              <li key={other.slug} className="max-md:last:hidden">
                <StudyCard study={other} />
              </li>
            ))}
          </ul>
          <Link href="/case-studies" className={`mt-6 inline-flex min-h-[48px] items-center text-[18px] font-semibold underline underline-offset-4 ${LINK}`} style={BODY}>
            {t("See all our work")}
          </Link>
        </div>
      </section>
    </main>
  );
}
