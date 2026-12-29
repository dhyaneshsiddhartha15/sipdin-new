"use client";

/** Film — one film that starts when you press play, from the client's own channel. */

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

export default function Film({ id, image, alt, name }: { id: string; image: string; alt: string; name: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-black md:rounded-3xl">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={`Film for ${name}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play the film for ${name}`} className="group absolute inset-0 cursor-pointer">
          <Image src={image} alt={alt} fill priority sizes="(max-width: 1200px) 100vw, 1120px" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0A0F24] md:h-20 md:w-20">
            <Play size={28} fill="currentColor" className="ms-1" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
