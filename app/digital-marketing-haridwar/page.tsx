import type { Metadata } from "next";
import CityPage from "@/components/ready/CityPage";
import { getMarketingCity } from "@/lib/cities";

const city = getMarketingCity("Haridwar");
const url = `https://www.sidpin.digital${city.path}`;

/** Checked once a day, so the Ardh Kumbh lines leave the page when it is over. */
export const revalidate = 86400;

export const metadata: Metadata = { ...city.seo, alternates: { canonical: url }, openGraph: { ...city.seo, url } };

export default function Page() {
  return <CityPage city={city} />;
}
