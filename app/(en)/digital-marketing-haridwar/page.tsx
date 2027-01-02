import CityPage from "@/components/ready/CityPage";
import { cityMetadata } from "@/components/ready/metadata";
import { getLocalPage } from "@/lib/cities";

const city = getLocalPage("/digital-marketing-haridwar");

/** Checked once a day, so the Ardh Kumbh lines leave the page when it is over. */
export const revalidate = 86400;

export const metadata = cityMetadata(city);

export default function Page() {
  return <CityPage city={city} />;
}
