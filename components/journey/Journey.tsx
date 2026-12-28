"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import FilmPlayer from "@/components/home/FilmPlayer";
import { useLocale } from "@/contexts/LocaleContext";
import { HEAD } from "@/components/site/Parts";
import { START_PROJECT_URL } from "@/lib/offer";
import { startLandscape, type Landscape } from "./landscape";
import s from "./journey.module.css";

const STILLS = ["himalaya", "ganga", "desert", "gulf"];
const STOPS = ["Himalaya", "Rishikesh", "Doha", "Your place"];

/** How strongly each still picture shows at a point on the journey. */
const strength = (at: number, i: number) => Math.max(0, 1 - Math.abs(at - i));

const ease = (t: number) => t * t * (3 - 2 * t);

/** Rests at each stop and travels between them, instead of moving at one speed. */
function rest(p: number) {
  const i = Math.min(STOPS.length - 2, Math.floor(p));
  return i + ease(Math.min(1, Math.max(0, (p - i - 0.2) / 0.6)));
}

function Stage({ i, now, children, className = "" }: { i: number; now: number; children: ReactNode; className?: string }) {
  return (
    <div data-on={now === i} data-side={i > now ? "after" : "before"} className={`${s.stage} absolute inset-0 ${className}`}>
      {children}
    </div>
  );
}

const TITLE = "text-balance font-semibold tracking-[-0.035em]";
const BIG = { ...HEAD, fontSize: "clamp(42px, min(6.6vw, 12.4svh), 112px)", lineHeight: 0.98 };
const MIDDLE = { ...HEAD, fontSize: "clamp(38px, min(5.2vw, 10svh), 84px)", lineHeight: 1 };
const PILL = "inline-flex min-h-[56px] items-center justify-center rounded-full px-8 text-[17px] font-semibold transition-colors duration-200";
const LINK = "inline-flex min-h-[44px] w-fit items-center gap-2 text-[17px] font-semibold underline-offset-4 hover:underline";

/** Shows one real project beside its place. */
function Project({ place, name, text, link, href, children }: { place: string; name: string; text: string; link: string; href: string; children: ReactNode }) {
  return (
    <div className={`mx-auto grid h-full max-w-[1400px] content-center gap-7 px-6 pb-24 pt-28 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16 lg:pb-20 ${s.stop} ${s.project}`}>
      <div>
        <p className="text-[18px] font-medium text-white/85 md:text-[20px]">{place}</p>
        <h2 className={`${TITLE} mt-2 ${s.title}`} style={MIDDLE}>{name}</h2>
        <p className={`mt-4 max-w-[38ch] text-[17px] leading-relaxed text-white/90 md:mt-6 md:text-[20px] ${s.words}`}>{text}</p>
        <Link href={href} className={`${LINK} mt-3 md:mt-5`}>{link}<ArrowRight size={18} aria-hidden /></Link>
      </div>
      <div className={s.show}>{children}</div>
    </div>
  );
}

/** First part of the homepage: scroll from the Himalaya to the Gulf, past real projects on the way. */
export default function Journey() {
  const { t } = useLocale();
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stills = useRef<(HTMLElement | null)[]>([]);
  const [now, setNow] = useState(0);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: Landscape | null = null;
    let target = 0;
    let at = 0;
    let frame = 0;

    if (!calm && canvas.current) {
      scene = startLandscape(canvas.current, () => {
        scene = null;
        setDrawn(false);
      });
      if (scene) window.setTimeout(() => setDrawn(true), 60);
    }

    const paint = () => {
      frame = 0;
      at = calm ? Math.round(target) : at + (target - at) * 0.14;
      if (Math.abs(target - at) < 0.001) at = target;
      if (scene) scene.at = at;
      stills.current.forEach((img, i) => { if (img) img.style.opacity = i === 0 ? "1" : String(strength(at, i) + (at > i ? 1 : 0)); });
      if (at !== target) frame = requestAnimationFrame(paint);
    };
    const read = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      target = rest(p * (STOPS.length - 1));
      setNow(Math.round(p * (STOPS.length - 1)));
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const move = (e: PointerEvent) => {
      if (scene && e.pointerType === "mouse") scene.pointer = [(e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2];
    };
    const size = new ResizeObserver(() => { scene?.resize(); read(); });
    if (canvas.current) size.observe(canvas.current);
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      window.removeEventListener("scroll", read);
      window.removeEventListener("pointermove", move);
      scene?.stop();
    };
  }, []);

  const go = (i: number) => {
    const el = box.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (i / (STOPS.length - 1)) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section ref={box} className="relative h-[430svh] text-white" aria-label="From the Himalaya to the Gulf">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className={s.scene} aria-hidden>
          {STILLS.map((n, i) => (
            <picture key={n}>
              <source media="(max-aspect-ratio: 4/5)" srcSet={`/journey/${n}-tall.webp`} />
              <img
                ref={(e) => { stills.current[i] = e; }}
                src={`/journey/${n}.webp`}
                alt=""
                fetchPriority={i === 0 ? "high" : "low"}
                className={s.still}
                style={{ opacity: i === 0 ? 1 : 0 }}
              />
            </picture>
          ))}
          <canvas ref={canvas} data-on={drawn} className={s.canvas} />
          <div className={s.shade} />
        </div>

        <Stage i={0} now={now}>
          <div aria-hidden className="absolute inset-0 -z-10 hidden bg-[linear-gradient(270deg,rgba(8,14,38,0.55),rgba(8,14,38,0.3)_44%,rgba(8,14,38,0)_74%)] lg:rtl:block" />
          <div className={`mx-auto flex h-full max-w-[1400px] flex-col justify-center px-6 pb-20 pt-28 md:px-10 ${s.stop}`}>
            <h1 className={`${TITLE} max-w-[11ch] rtl:!leading-[1.22] rtl:!tracking-normal ${s.title}`} style={BIG}>{t("home.title")}</h1>
            <p className={`mt-6 max-w-[40ch] text-[18px] leading-relaxed text-white/90 md:mt-8 md:text-[21px] ${s.intro}`}>{t("home.text")}</p>
            <div className={`mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 md:mt-10 ${s.act}`}>
              <a href={START_PROJECT_URL} target="_blank" rel="noopener noreferrer" className={`${PILL} bg-[#2a3ce8] text-white hover:bg-[#1f2db8]`}>{t("home.start")}</a>
              <a href="#work" className={LINK}>{t("home.work")}</a>
            </div>
          </div>
        </Stage>

        <div dir="ltr" lang="en">
          <Stage i={1} now={now}>
            <Project place="Rishikesh, India" name="A Himalayan Yogi" text="A spiritual teacher who guides people beside the Ganga and as far away as London. We make his films, reels and posters." link="See the project" href="/recent-work/himalayan-yogi">
              <FilmPlayer id="RytCOWCePIw" title="Neelkanth, conscious hiking. Film for A Himalayan Yogi" className="group relative block w-full overflow-hidden rounded-[22px] shadow-[0_50px_90px_-30px_rgba(3,20,24,0.75)] lg:rounded-[30px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/film/neelkanth.webp" alt="A Himalayan Yogi speaking to a group of hikers in a forest, with the title Neelkanth" width={1280} height={720} loading="lazy" className="aspect-video w-full object-cover" />
                <span className="absolute bottom-4 left-4 flex items-center gap-3 text-[17px] font-semibold md:bottom-7 md:left-7">
                  <span className="grid h-13 w-13 place-items-center rounded-full bg-white p-4 text-[#0d1738] transition-transform duration-300 group-hover:scale-105"><Play size={20} fill="currentColor" aria-hidden /></span>
                  Watch the film
                </span>
              </FilmPlayer>
            </Project>
          </Stage>

          <Stage i={2} now={now}>
            <Project place="Doha, Qatar" name="Dohabus" text="City bus tours, desert safaris and sea tours in Qatar. We designed and built the website where travellers find and book them." link="See the project" href="/case-studies/dohabus-qatar-tourism-platform">
              <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_50px_90px_-30px_rgba(60,18,8,0.8)] lg:rounded-[22px]">
                <div aria-hidden className="flex h-8 items-center gap-1.5 px-4 md:h-10"><i className="h-2.5 w-2.5 rounded-full bg-[#d5dae8]" /><i className="h-2.5 w-2.5 rounded-full bg-[#d5dae8]" /><i className="h-2.5 w-2.5 rounded-full bg-[#d5dae8]" /></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/work/sites/dohabus.webp" alt="Home page of the Dohabus website, with a yellow tour bus" width={1120} height={630} loading="lazy" className="aspect-video w-full object-cover object-top" />
              </div>
            </Project>
          </Stage>

          <Stage i={3} now={now}>
            <div className={`mx-auto flex h-full max-w-[1400px] flex-col justify-center px-6 pb-24 pt-28 md:px-10 ${s.stop}`}>
              <h2 className={`${TITLE} max-w-[10ch] ${s.title}`} style={BIG}>Your place is next.</h2>
              <p className={`mt-6 max-w-[40ch] text-[18px] leading-relaxed text-white/90 md:mt-8 md:text-[21px] ${s.intro}`}>Tell us where it is and who should come. You get a plan and a fixed price in writing.</p>
              <a href={START_PROJECT_URL} target="_blank" rel="noopener noreferrer" className={`${PILL} mt-8 w-fit bg-white text-[#0d1738] hover:bg-[#eef2ff] md:mt-10 ${s.act}`}>Start a project</a>
            </div>
          </Stage>

          <ol className="absolute inset-x-0 bottom-5 mx-auto flex max-w-[1400px] gap-2 px-6 pe-24 md:bottom-7 md:gap-4 md:px-10">
            {STOPS.map((n, i) => (
              <li key={n} className="flex-1 lg:max-w-[150px]">
                <button type="button" onClick={() => go(i)} aria-current={now === i} className="flex min-h-[44px] w-full cursor-pointer flex-col justify-end gap-2 text-start text-[14px] font-medium">
                  <span className={`truncate transition-opacity duration-300 max-sm:text-[13px] ${now === i ? "opacity-100" : "opacity-70"}`}>{n}</span>
                  <span className={`h-[3px] w-full rounded-full transition-colors duration-300 ${i <= now ? "bg-white" : "bg-white/35"}`} />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
