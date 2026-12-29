import NichePage from "@/components/ready/NichePage";
import { nicheMetadata } from "@/components/ready/metadata";
import { getNiche } from "@/lib/readySites";

const niche = getNiche("clinic")!;

export const metadata = nicheMetadata(niche);

export default function Page() {
  return <NichePage niche={niche} />;
}
