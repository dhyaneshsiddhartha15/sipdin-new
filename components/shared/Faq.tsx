/** Faq — a list of questions that open one by one. */

import { Plus } from "lucide-react";
import { BODY, HEAD } from "./styles";

export type FaqItem = { q: string; a: React.ReactNode };

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[19px] font-semibold leading-snug text-fg [&::-webkit-details-marker]:hidden" style={HEAD}>
            {item.q}
            <Plus size={22} aria-hidden className="shrink-0 text-[#2A3CE8] transition-transform duration-200 group-open:rotate-45 dark:text-[#8CA6FF]" />
          </summary>
          <div className="max-w-[640px] pb-5 text-[17px] leading-relaxed text-fg-2" style={BODY}>
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
