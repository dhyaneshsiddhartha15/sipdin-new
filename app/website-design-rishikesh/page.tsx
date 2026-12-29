import type { Metadata } from "next";
import CityPage from "@/components/ready/CityPage";
import { getCity } from "@/lib/cities";

const city = getCity("Rishikesh");
const url = `https://www.sidpin.digital${city.path}`;

export const metadata: Metadata = { ...city.seo, alternates: { canonical: url }, openGraph: { ...city.seo, url } };

export default function Page() {
  return <CityPage city={city} />;
}
