import { Play } from "lucide-react";
import FilmPlayer from "@/components/home/FilmPlayer";
import type { Film } from "@/lib/films";
import { HEAD } from "./Parts";

/** Films side by side. Pressing one plays it on the page. */
export default function Films({ films, className = "" }: { films: Film[]; className?: string }) {
  return (
    <div className={`grid gap-x-8 gap-y-12 md:grid-cols-2 ${className}`}>
      {films.map((f) => (
        <FilmPlayer key={f.id} id={f.id} title={f.title} className="group block w-full text-start">
          <span className="relative block overflow-hidden rounded-[24px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.image} alt={f.alt} width={1280} height={720} loading="lazy" className="aspect-video w-full object-cover" />
            <span className="absolute bottom-5 start-5 grid h-14 w-14 place-items-center rounded-full bg-white text-[#0d1738] transition-colors duration-200 group-hover:bg-[#eef2ff]">
              <Play size={20} fill="currentColor" aria-hidden />
            </span>
          </span>
          <span className="mt-4 block text-[20px] font-semibold leading-snug" style={HEAD}>{f.title}</span>
          <span className="mt-0.5 block text-[16px] text-fg-2">{f.note}</span>
        </FilmPlayer>
      ))}
    </div>
  );
}
