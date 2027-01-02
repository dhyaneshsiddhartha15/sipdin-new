import { t } from "#i18n";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FinalStep from "@/components/shared/FinalStep";
import { BODY, H1, H2, HEAD, PAD, WRAP } from "@/components/shared/styles";
import StudyCard from "@/components/work/StudyCard";
import { getAllCaseStudies, WORK_GROUPS } from "@/lib/caseStudies";
import { bothLanguages } from "@/lib/share";

export const metadata: Metadata = {
  title: "Our Work: Websites, Films, Stores and Apps | Sidpin Digital",
  description:
    "Websites, films, online stores, brands and apps we made for a yatra company, a resort, a gym, a pottery studio and a camera shop near Rishikesh.",
  alternates: bothLanguages("/case-studies"),
};

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-bg pb-[40px] pt-[124px] md:pb-[56px] md:pt-[176px]">
          <div className={WRAP}>
            <h1 className={`${H1} max-w-[820px] text-fg`} style={HEAD}>
              {t("Find a business like yours")}
            </h1>
            <p className="mt-4 max-w-[620px] text-[18px] leading-relaxed text-fg-2 md:text-[20px]" style={BODY}>
              {t("Every project here is real. Open one to see what the client needed and what we made.")}
            </p>
            <nav aria-label={t("Kinds of work")} className="mt-6 flex flex-wrap gap-2.5 md:mt-8">
              {t(WORK_GROUPS).map((group) => (
                <a key={group.key} href={`#${group.key}`} className="inline-flex min-h-[48px] items-center rounded-full border border-fg/25 px-5 text-[16px] font-medium text-fg transition-colors duration-200 hover:border-fg" style={HEAD}>
                  {group.title}
                </a>
              ))}
            </nav>
          </div>
        </section>
        {t(WORK_GROUPS).map((group, index) => (
          <section key={group.key} id={group.key} className={`scroll-mt-24 ${index % 2 ? "bg-bg" : "bg-surface"} ${PAD}`}>
            <div className={WRAP}>
              <h2 className={`${H2} text-fg`} style={HEAD}>
                {group.title}
              </h2>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:mt-10 md:gap-x-7 md:gap-y-12 lg:grid-cols-3">
                {studies.filter((study) => study.group === group.key).map((study, place) => (
                  <li key={study.slug}>
                    <StudyCard study={study} priority={index === 0 && place === 0} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
        <section className={`bg-surface-2/50 ${PAD}`}>
          <div className={WRAP}>
            <FinalStep title={t("Your business could be the next one here")} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
