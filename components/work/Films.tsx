"use client";

/** Films — our films, played here from the client's own channel. Only one plays at a time. */

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { FILMS } from "@/lib/clientWork";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };
const BODY = { fontFamily: "Inter, sans-serif" };

export default function Films({ dark = false }: { dark?: boolean }) {
  // Only one film plays at a time, so two soundtracks never run together.
  const [playingId, setPlayingId] = useState<string | null>(null);
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {FILMS.map((film) => (
        <article key={film.id}>
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
            {playingId === film.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0`}
                title={`Film for ${film.name}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <button type="button" onClick={() => setPlayingId(film.id)} aria-label={`Play the film for ${film.name}`} className="group absolute inset-0 cursor-pointer">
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
          <p className={`mt-1 text-[16px] leading-snug ${dark ? "text-white/80" : "text-fg-2"}`} style={BODY}>
            {film.what}
          </p>
          <Link href={film.href} className={`inline-flex min-h-[44px] items-center text-[16px] font-semibold underline underline-offset-4 ${dark ? "decoration-white/50 hover:decoration-white" : "decoration-fg/40 hover:decoration-fg"}`} style={BODY}>
            See the work
          </Link>
        </article>
      ))}
    </div>
  );
}
