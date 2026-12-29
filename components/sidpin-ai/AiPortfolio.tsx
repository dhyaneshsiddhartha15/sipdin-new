/** AiPortfolio — software we have built, on the Sidpin.ai page. */

import { H2, HEAD, PAD, WRAP } from "@/components/shared/styles";
import StudyCard from "@/components/work/StudyCard";
import { getAllCaseStudies } from "@/lib/caseStudies";

const SHOWN = ["wafeeq-inclusive-digital-learning", "solbit-crm-ai-business-os", "rescue-by-anuj-animal-rescue-website"];

export default function AiPortfolio() {
  return (
    <section dir="ltr" lang="en" className={`bg-surface ${PAD}`}>
      <div className={WRAP}>
        <h2 className={`${H2} text-fg`} style={HEAD}>
          Software we have built
        </h2>
        <ul className="mt-7 grid gap-x-7 gap-y-10 md:mt-10 md:grid-cols-3">
          {getAllCaseStudies()
            .filter((study) => SHOWN.includes(study.slug))
            .sort((a, b) => SHOWN.indexOf(a.slug) - SHOWN.indexOf(b.slug))
            .map((study) => (
              <li key={study.slug}>
                <StudyCard study={study} />
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
