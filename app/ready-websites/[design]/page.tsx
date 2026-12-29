import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Demo from "@/components/ready/Demo";
import { getNiche, NICHES } from "@/lib/readySites";

/** Full-size samples. They stay out of Google: the page about the design is the one to find. */

type Props = { params: Promise<{ design: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => NICHES.map(({ key }) => ({ design: key }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const niche = getNiche((await params).design);
  if (!niche) return {};
  return { title: `Sample website: ${niche.name} | Sidpin Digital`, description: "A finished website design with your own name on it.", robots: { index: false, follow: true }, alternates: { canonical: niche.path } };
}

export default async function DemoPage({ params }: Props) {
  const niche = getNiche((await params).design);
  if (!niche) notFound();
  return (
    <main dir="ltr" lang="en" className="flex-1">
      <h1 className="sr-only">Sample website: {niche.name}</h1>
      <Suspense fallback={<p className="grid min-h-screen place-items-center text-[18px] text-fg-2">Loading your sample…</p>}>
        <Demo design={niche.key} />
      </Suspense>
    </main>
  );
}
