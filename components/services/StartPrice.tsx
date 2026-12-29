"use client";

/** StartPrice — "From ₹15,000", in the visitor's own currency, for services with fixed plans. */

import { useSyncExternalStore } from "react";
import { planPrice, regionFromClock, type PricedService, type PriceRegion } from "@/lib/servicePrices";

const neverChanges = () => () => {};

export default function StartPrice({ service }: { service: PricedService }) {
  const region = useSyncExternalStore(neverChanges, regionFromClock, () => "india" as PriceRegion);
  return <>From {planPrice(service, 0, region)}</>;
}
