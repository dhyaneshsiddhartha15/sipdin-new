"use client";

/** DesignTile — a small phone that shows the real design, for lists. */

import type { DesignKey } from "@/lib/readySites";
import Design, { looksOf } from "./Design";

const BACK: Record<DesignKey, string> = { stay: "#CFDDD5", cafe: "#FFE9AE", yoga: "#CFE3E6", gym: "#2A2D33", travel: "#CFE0F7" };

export default function DesignTile({ design, yours }: { design: DesignKey; yours: string }) {
  return (
    <span inert className="relative block h-[340px] overflow-hidden rounded-2xl md:h-[380px]" style={{ backgroundColor: BACK[design] ?? looksOf(design)[0].ground }}>
      <span className="absolute left-1/2 top-9 block h-[480px] w-[228px] -translate-x-1/2 overflow-hidden rounded-[30px] border-[6px] border-[#14161c] bg-white shadow-[0_24px_50px_-22px_rgba(10,20,50,0.7)] transition-transform duration-500 group-hover:-translate-y-2">
        <span className="block" style={{ width: 390, zoom: 0.5538 }}>
          <Design design={design} name={yours} place="Rishikesh" look={0} />
        </span>
      </span>
    </span>
  );
}
