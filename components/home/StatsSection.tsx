import { Award, Building2, Rocket, Star } from "lucide-react";
import { REVIEW_COUNT } from "@/lib/reviews";

/** Use only numbers we can prove. The review count is in lib/reviews.ts. */
const stats = [
  { icon: Star, value: String(REVIEW_COUNT), label: "Google reviews, rated 5.0" },
  { icon: Rocket, value: "50+", label: "Projects delivered" },
  { icon: Award, value: "3+", label: "Years of excellence" },
  { icon: Building2, value: "25+", label: "Industries served" },
];

/** Four quiet facts under the hero. On large screens the right side stays free for the WhatsApp button. */
export default function StatsSection() {
  return (
    <dl className="grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/15 pt-6 font-['Hanken_Grotesk'] lg:grid-cols-4 lg:gap-x-8 lg:border-0 min-[1440px]:pr-[200px] lg:pt-0 min-[1800px]:pr-0">
      {stats.map(({ icon: Icon, value, label }) => (
        <div key={label} className="flex items-start gap-3">
          <Icon size={24} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[#8FA8FF]" aria-hidden />
          <div className="flex min-w-0 flex-col-reverse">
            <dt className="mt-1 text-[15px] leading-snug text-white/85">{label}</dt>
            <dd className="text-[24px] font-semibold leading-none text-white">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
