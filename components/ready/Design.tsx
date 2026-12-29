"use client";

/** Design — draws one ready-made design. Buttons inside it are samples and say what they would do. */

import type { DesignKey } from "@/lib/readySites";
import Cafe, { CAFE_LOOKS } from "./designs/Cafe";
import Gym, { GYM_LOOKS } from "./designs/Gym";
import Stay, { STAY_LOOKS } from "./designs/Stay";
import Travel, { TRAVEL_LOOKS } from "./designs/Travel";
import type { DesignProps, Look } from "./designs/types";
import Yoga, { YOGA_LOOKS } from "./designs/Yoga";

const DESIGNS: Record<DesignKey, { draw: (props: DesignProps) => React.ReactNode; looks: Look[] }> = {
  stay: { draw: (props) => <Stay {...props} />, looks: STAY_LOOKS },
  cafe: { draw: (props) => <Cafe {...props} />, looks: CAFE_LOOKS },
  yoga: { draw: (props) => <Yoga {...props} />, looks: YOGA_LOOKS },
  gym: { draw: (props) => <Gym {...props} />, looks: GYM_LOOKS },
  travel: { draw: (props) => <Travel {...props} />, looks: TRAVEL_LOOKS },
};

export const looksOf = (design: DesignKey) => DESIGNS[design].looks;

export default function Design({ design, ...props }: DesignProps & { design: DesignKey }) {
  return <div className="@container">{DESIGNS[design].draw(props)}</div>;
}
