import CityPage from "@/components/ready/CityPage";
import { cityMetadata } from "@/components/ready/metadata";
import { getLocalPage } from "@/lib/cities";

const city = getLocalPage("/video-production-rishikesh");

export const metadata = cityMetadata(city);

export default function Page() {
  return <CityPage city={city} />;
}
