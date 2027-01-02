import { t } from "#i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Sample from "@/components/ready/Sample";
import { tidy } from "@/components/ready/share";
import { getSample, SAMPLES } from "@/lib/readySites";
import { sharing } from "@/lib/share";

/** Full-size samples. They stay out of Google: the page about the design is the one to find. */

type Props = { params: Promise<{ design: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export const dynamicParams = false;
export const generateStaticParams = () => SAMPLES.map(({ key }) => ({ design: key }));

/** The link can carry the name of a business. Then the title and the picture on WhatsApp show that name. */
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const niche = getSample((await params).design);
  if (!niche) return {};
  const query = await searchParams;
  const read = (key: string) => tidy(typeof query[key] === "string" ? query[key] : "").trim();
  const name = read("name");
  const title = name ? t("{name}: a website made ready for you", { name }) : t("Sample website: {name} | Sidpin Digital", { name: t(niche.name) });
  const description = name ? t("Open it to see your name on a finished website. A sample by Sidpin Digital.") : t("A finished website design with your own name on it.");
  const card = new URLSearchParams({ design: niche.key, ...(name && { name }), ...(read("place") && { place: read("place") }) });
  return { title, description, openGraph: sharing({ title, description }, name ? `/ready-websites/${niche.key}?${new URLSearchParams({ name, ...(read("place") && { place: read("place") }) })}` : `/ready-websites/${niche.key}`, `/share-card?${card}`), robots: { index: false, follow: true }, alternates: { canonical: niche.path } };
}

export default async function DemoPage({ params }: Props) {
  const niche = t(getSample((await params).design));
  if (!niche) notFound();
  return (
    <main className="flex-1">
      <h1 className="sr-only">{t("Sample website: {name}", { name: niche.name })}</h1>
      <Suspense fallback={<p className="grid min-h-screen place-items-center text-[18px] text-fg-2">{t("Loading your sample…")}</p>}>
        <Sample design={niche.key} />
      </Suspense>
    </main>
  );
}
