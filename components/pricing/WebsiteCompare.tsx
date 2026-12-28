import { Check, Minus, Plus } from "lucide-react";
import { HEAD } from "@/components/site/Parts";
import { WEBDEV_FEATURES, type PlanValue } from "@/lib/pricing";
import { WEBSITE_PLANS } from "@/lib/websitePrices";

function Value({ v }: { v: PlanValue }) {
  if (v === true) return <Check size={19} className="text-brand" role="img" aria-label="Included" />;
  if (v === false) return <Minus size={17} className="text-fg-3" role="img" aria-label="Not included" />;
  return <>{v}</>;
}

/** Every website feature, plan by plan. Closed until someone wants the detail. */
export default function WebsiteCompare() {
  return (
    <details className="group mt-10 border-y border-line">
      <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-[19px] font-semibold [&::-webkit-details-marker]:hidden" style={HEAD}>
        Compare every website feature
        <Plus size={20} aria-hidden className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-45" />
      </summary>
      <div className="overflow-x-auto pb-8" tabIndex={0} role="region" aria-label="Website features by plan">
        <table className="w-full min-w-[640px] border-collapse text-start text-[16px]">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="py-3 pe-4 text-start font-normal text-fg-2">Feature</th>
              {WEBSITE_PLANS.map((p) => (
                <th key={p.name} scope="col" className="px-3 py-3 text-start font-semibold" style={HEAD}>{p.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {WEBDEV_FEATURES.map((f) => (
              <tr key={f.label} className="border-b border-line last:border-0">
                <th scope="row" className="py-3 pe-4 text-start font-normal text-fg-2">{f.label}</th>
                {f.values.map((v, i) => (
                  <td key={i} className="px-3 py-3 align-middle"><Value v={v} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
