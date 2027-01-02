/** GoogleReviews — real quotes from public Google reviews, with a link to check them. */

import { t } from "#i18n";
import { Star } from "lucide-react";
import { GOOGLE_REVIEWS, REVIEW_COUNT, REVIEW_RATING, REVIEWS_URL } from "@/lib/reviews";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

export default function GoogleReviews() {
  return (
    <section aria-labelledby="reviews-title" className="w-full bg-[#F6F1EA] py-[56px] text-[#17130C] md:py-[104px] dark:bg-[#14110B] dark:text-[#F6F1EA]">
      <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div>
            <span className="flex gap-1" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={26} className="fill-[#F5A800] text-[#F5A800]" />
              ))}
            </span>
            <h2 id="reviews-title" className="mt-4 text-balance text-[33px] font-semibold leading-[1.1] tracking-tight md:text-[50px]" style={HEAD}>
              {t("{review_count} people rated us on Google. All gave 5 stars.", { review_count: REVIEW_COUNT })}
            </h2>
          </div>
          <a href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[48px] shrink-0 items-center text-[17px] font-semibold underline underline-offset-4" style={BODY}>
            {t("Read them on Google")}
          </a>
        </div>

        <ul className="mt-8 grid gap-x-10 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {t(GOOGLE_REVIEWS).map((review) => (
            <li key={review.name} className="border-t border-current/20 py-6">
              <figure>
                <blockquote className="text-[20px] font-medium leading-snug md:text-[22px]" style={HEAD}>
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-[16px]" style={BODY}>
                  <span className="font-semibold">{review.name}</span>
                  <span className="block opacity-80">{review.about}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[14px] opacity-80" style={BODY}>
          {t("Parts of longer Google reviews. Average rating {review_rating}, December 2026.", { review_rating: REVIEW_RATING })}
        </p>
      </div>
    </section>
  );
}
