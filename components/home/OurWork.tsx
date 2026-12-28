"use client";

/**
 * OurWork — proof, near the top of the home page. Replaces "Made with Sidpin" and "Recent Work".
 * Show only work we really did, and say what it was. Films play here from the client's own channel.
 */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

type FilmItem = { id: string; image: string; alt: string; name: string; what: string; href: string };
type SiteItem = { image: string; alt: string; name: string; what: string; href?: string };

const FILMS: FilmItem[] = [
  {
    id: "saw0uWa_2zE",
    image: "/clients/a-himalayan-yogi.webp",
    alt: "A Himalayan Yogi seated beside the Ganga at sunset, with the title Omkar Initiation",
    name: "A Himalayan Yogi",
    what: "Films, reels and posters for a spiritual teacher in Rishikesh",
    href: "/recent-work/himalayan-yogi",
  },
  {
    id: "5jEn7CBPMf0",
    image: "/work/home/raga-on-the-ganges-film.webp",
    alt: "The Ganga running through a valley near Rishikesh",
    name: "Raga on the Ganges",
    what: "Film and social media for a riverside resort",
    href: "/recent-work/raga-rishikesh",
  },
];

const SITES: SiteItem[] = [
  { image: "/work/home/rudradharma.webp", alt: "Home page of the Rudradharma website", name: "Rudradharma", what: "Online store and ads", href: "/case-studies/rudradharma-spiritual-ecommerce" },
  { image: "/clients/rishikesh-pottery-studio.webp", alt: "Two people shaping clay together on a potter's wheel", name: "Rishikesh Pottery Studio", what: "Brand and Instagram" },
  { image: "/work/home/dohabus.webp", alt: "Home page of the Dohabus website, with a yellow tour bus", name: "Dohabus, Qatar", what: "Tour website", href: "/case-studies/dohabus-qatar-tourism-platform" },
  { image: "/work/home/ag-fitness.webp", alt: "Home page of the AG Fitness website, with a man lifting a barbell", name: "AG Fitness", what: "Website and social media" },
  { image: "/clients/panchbhoot-yatra.webp", alt: "Home page of the Panchbhoot Yatra website, with a search for Char Dham trips", name: "Panchbhoot Yatra", what: "Travel website" },
  { image: "/work/home/camera-market-dehradun.webp", alt: "Home page of the Camera Market Dehradun online store", name: "Camera Market Dehradun", what: "Online store", href: "/case-studies/camera-market-dehradun-photography-e-commerce" },
];

function Film({ film, playing, onPlay }: { film: FilmItem; playing: boolean; onPlay: () => void }) {
  return (
    <article>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0`}
            title={`Film for ${film.name}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button type="button" onClick={onPlay} aria-label={`Play the film for ${film.name}`} className="group absolute inset-0 cursor-pointer">
            <Image src={film.image} alt={film.alt} fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0A0F24]">
              <Play size={26} fill="currentColor" className="ms-1" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <h3 className="mt-4 text-[21px] font-semibold leading-tight" style={HEAD}>
        {film.name}
      </h3>
      <p className="mt-1 text-[16px] leading-snug text-white/80" style={BODY}>
        {film.what}
      </p>
      <Link href={film.href} className="inline-flex min-h-[44px] items-center text-[16px] font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white" style={BODY}>
        See the work
      </Link>
    </article>
  );
}

function Site({ site }: { site: SiteItem }) {
  const inside = (
    <>
      <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-white/10">
        <Image src={site.image} alt={site.alt} fill sizes="(max-width: 768px) 50vw, 360px" className="object-cover object-top" />
      </span>
      <span className="mt-3 block text-[16px] font-semibold leading-tight md:text-[18px]" style={HEAD}>
        {site.name}
      </span>
      <span className="mt-1 block text-[14px] leading-snug text-white/80 md:text-[15px]" style={BODY}>
        {site.what}
      </span>
      {site.href && (
        <span className="mt-1 inline-flex items-center gap-1 text-[14px] font-semibold text-white md:text-[15px]" style={BODY}>
          Read more <ArrowRight size={14} aria-hidden />
        </span>
      )}
    </>
  );
  return site.href ? (
    <Link href={site.href} className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
      {inside}
    </Link>
  ) : (
    <div>{inside}</div>
  );
}

export default function OurWork() {
  // Only one film plays at a time, so two soundtracks never run together.
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section dir="ltr" lang="en" id="work" aria-labelledby="work-title" className="w-full bg-[#0A0F24] py-[56px] text-white md:py-[104px]">
      <div className="mx-auto max-w-[1200px] px-[20px] md:px-[40px]">
        <h2 id="work-title" className="text-balance text-[33px] font-semibold leading-[1.1] tracking-tight md:text-[50px]" style={HEAD}>
          See the work first
        </h2>
        <p className="mt-3 max-w-[640px] text-[17px] leading-relaxed text-white/85 md:text-[19px]" style={BODY}>
          Films, websites and brands we made for real businesses. Press play or open one.
        </p>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-2">
          {FILMS.map((film) => (
            <Film key={film.id} film={film} playing={playingId === film.id} onPlay={() => setPlayingId(film.id)} />
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 md:mt-10 md:grid-cols-3 md:gap-x-8 md:gap-y-10">
          {SITES.map((site) => (
            <Site key={site.name} site={site} />
          ))}
        </div>

        <Link href="/case-studies" className="mt-9 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-white px-8 text-[17px] font-semibold text-[#0A0F24] transition-colors duration-200 hover:bg-white/90 sm:w-auto" style={HEAD}>
          See all case studies
        </Link>
      </div>
    </section>
  );
}
