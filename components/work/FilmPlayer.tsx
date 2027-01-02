"use client";

/** FilmPlayer — the film from the client's own channel. The still picture and a note stay until the player is ready. */

import { t } from "#i18n";
import { useState } from "react";
import Image from "next/image";

export default function FilmPlayer({ id, image, name }: { id: string; image: string; name: string }) {
  const [ready, setReady] = useState(false);
  return (
    <>
      {!ready && (
        <div className="absolute inset-0">
          <Image src={image} alt="" fill sizes="(max-width: 1200px) 100vw, 1120px" className="object-cover opacity-60" />
          <p role="status" className="absolute left-1/2 top-1/2 flex w-max -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-[#0A0F24] px-5 py-3 text-[16px] font-medium text-white" style={{ fontFamily: "Inter, sans-serif" }}>
            <span aria-hidden className="spin h-5 w-5 rounded-full border-[2.5px] border-white/30 border-t-white" />
            {t("Loading the film…")}
          </p>
        </div>
      )}
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={t("Film for {name}", { name })}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        onLoad={() => setReady(true)}
        className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}
