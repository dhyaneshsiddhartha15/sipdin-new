/** ReviewStrip — three parts of public Google reviews, with a link to read them all. */

import { t } from "#i18n";
import { GOOGLE_REVIEWS, REVIEW_COUNT, REVIEWS_URL } from "@/lib/reviews";
import { BODY, H2, HEAD, PAD, WRAP } from "./styles";

export default function ReviewStrip({ from = 0 }: { from?: number }) {
  return (
    <section className={`bg-[#F6F1EA] text-[#17130C] dark:bg-[#14110B] dark:text-[#F6F1EA] ${PAD}`}>
      <div className={WRAP}>
        <h2 className={H2} style={HEAD}>
          {t("What people say on Google")}
        </h2>
        <ul className="mt-6 grid md:mt-8 md:grid-cols-3 md:gap-x-10">
          {t(GOOGLE_REVIEWS).slice(from, from + 3).map((review) => (
            <li key={review.name} className="border-t border-current/20 py-5">
              <figure>
                <blockquote className="text-[20px] font-medium leading-snug" style={HEAD}>
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-2 text-[16px]" style={BODY}>
                  <span className="font-semibold">{review.name}</span>
                  <span className="block opacity-80">{review.about}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center text-[17px] font-semibold underline underline-offset-4" style={BODY}>
          {t("Read all {review_count} reviews", { review_count: REVIEW_COUNT })}
        </a>
      </div>
    </section>
  );
}
