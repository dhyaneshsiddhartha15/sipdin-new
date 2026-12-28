"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { Check, MapPin, Search } from "lucide-react";
import { CRM_URL } from "@/lib/site";
import { useDemo } from "./DemoContext";
import SampleSite from "./SampleSite";
import s from "./live.module.css";

const HEAD = { fontFamily: "Hanken Grotesk, sans-serif" };

const BEATS = [
  { title: "People find you", text: "We run the ads on Google, Instagram and Facebook, and keep your Google Maps listing in good shape.", price: "₹18,000 a month, plus your ad budget", href: "/services/social-media-marketing", link: "How ads work" },
  { title: "They like what they see", text: "Bought pictures look like everybody else’s. We come with a camera and film your real place, product and people.", price: "Films from ₹18,000", href: "/hotel-video-production-rishikesh", link: "See our films" },
  { title: "They message you", text: "One tap from the website opens WhatsApp. No long form, no lost visitor.", price: "Included in every website", href: "/services/web-development", link: "What a website includes" },
  { title: "Nobody is forgotten", text: "Add Sidpin CRM, our own app, and every enquiry lands in one list. Your team sees who to call back today.", price: "Free plan, then from ₹999 a month", href: CRM_URL, link: "Open Sidpin CRM" },
];

/** A card that floats beside the phone during its own part of the story. */
function Float({ on, className, from, children }: { on: boolean; className: string; from: [string, string]; children: ReactNode }) {
  return (
    <div data-on={on} aria-hidden dir="ltr" className={`${s.float} absolute rounded-2xl bg-white text-[#141a2c] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ${className}`} style={{ "--fx": from[0], "--fy": from[1] } as CSSProperties}>
      {children}
    </div>
  );
}

function Lane({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl bg-[#eef1f8] p-2.5 sm:p-3">
      <p className="truncate text-[14px] font-semibold text-[#4a5368]">{title}</p>
      <div className="mt-2 space-y-2">{children}</div>
    </div>
  );
}

/** What happens after the website is live, told with the visitor's own business. */
export default function Story() {
  const { kind, site, name: shown } = useDemo();
  const name = shown || site.example;
  const box = useRef<HTMLDivElement>(null);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = -r.top / (r.height - window.innerHeight);
      setBeat(Math.min(BEATS.length - 1, Math.max(0, Math.floor(p * BEATS.length))));
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  const jump = (i: number) => {
    const el = box.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.4) / BEATS.length) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section className={s.deep} style={{ "--room": site.room } as CSSProperties} aria-labelledby="story">
      <div ref={box} className="relative h-[440svh]">
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
          <div className="mx-auto grid h-full w-full max-w-[1320px] grid-rows-[auto_1fr] gap-4 px-6 pb-6 pt-24 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-1 lg:items-center lg:gap-16 lg:pb-10 lg:pt-24">
            <div>
              <h2 id="story" className="text-[17px] font-semibold text-white/70 lg:text-[19px]">
                A website is the start. Then:
              </h2>
              <div className="mt-2 grid lg:mt-6">
                {BEATS.map((b, i) => (
                  <div key={b.title} data-on={beat === i} className={`${s.beat} [grid-area:1/1]`}>
                    <h3 className="text-balance text-[32px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-[40px] lg:text-[68px]" style={HEAD}>{b.title}</h3>
                    <p className="mt-2 max-w-[44ch] text-[16px] leading-normal text-white/80 sm:text-[17px] lg:mt-5 lg:text-[19px] lg:leading-relaxed">{b.text}</p>
                    <p className="mt-2 text-[16px] font-semibold lg:mt-5 lg:text-[17px]">{b.price}</p>
                    <Link href={b.href} className="inline-flex min-h-[44px] items-center text-[16px] font-semibold underline underline-offset-4">{b.link}</Link>
                  </div>
                ))}
              </div>
              <ol className="mt-4 hidden gap-2 lg:flex">
                {BEATS.map((b, i) => (
                  <li key={b.title}>
                    <button type="button" onClick={() => jump(i)} aria-label={`Go to: ${b.title}`} aria-current={beat === i} className="group grid h-11 w-16 cursor-pointer place-items-center">
                      <span className={`h-1 w-full rounded-full transition-colors duration-300 ${i <= beat ? "bg-white" : "bg-white/25 group-hover:bg-white/50"}`} />
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative grid min-h-0 place-items-center max-lg:[container-type:size]">
              <div className={`${s.phone} w-[min(46vw,46cqh)] lg:w-[min(24vw,36svh)]`}>
                <SampleSite phone />
              </div>

              <Float on={beat === 0} from={["-30px", "-20px"]} className="left-0 top-[6%] w-[min(62%,300px)] p-3.5 lg:-left-[5%] lg:top-[34%] lg:p-4">
                <p className="flex items-center gap-2 rounded-full bg-[#eef1f8] px-3 py-2 text-[14px] text-[#4a5368]"><Search size={15} className="shrink-0" /><span className="truncate">{site.search}</span></p>
                <p className="mt-3 text-[17px] font-semibold leading-tight text-[#1a3fc0]">{name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-[14px] text-[#4a5368]"><MapPin size={14} /> Open now</p>
              </Float>
              <Float on={beat === 0} from={["40px", "30px"]} className="bottom-[6%] right-0 w-[min(50%,230px)] overflow-hidden lg:-right-[2%] lg:bottom-[10%]">
                <p className="truncate px-3 pt-3 text-[14px] font-semibold">{name}</p>
                <p className="px-3 pb-2 text-[13px] text-[#4a5368]">Sponsored</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/live/${kind}.webp`} alt="" className="aspect-[5/4] w-full object-cover object-[76%_center]" />
                <p className="p-3 text-[14px] font-semibold leading-snug">{site.ad}</p>
              </Float>

              <Float on={beat === 1} from={["0px", "50px"]} className="bottom-[8%] left-[2%] w-[min(66%,360px)] overflow-hidden !bg-black lg:bottom-[14%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/film/raga-steps.webp" alt="" className="aspect-video w-full object-cover" />
                <p className="px-4 py-3 text-[14px] font-semibold text-white">A frame from our own film in Rishikesh</p>
              </Float>

              <Float on={beat === 2} from={["-40px", "20px"]} className="left-0 top-[34%] w-[min(66%,300px)] rounded-es-md !bg-white p-4 lg:-left-[5%] lg:top-[38%]">
                <p className="text-[14px] font-semibold text-[#0b7a4b]">{site.person}</p>
                <p className="mt-1 text-[17px] leading-snug">{site.message}</p>
              </Float>
              <Float on={beat === 2} from={["40px", "40px"]} className="bottom-[10%] right-0 w-[min(62%,290px)] rounded-ee-md !bg-[#d8f8c8] p-4 lg:-right-[2%] lg:bottom-[20%]">
                <p className="text-[17px] leading-snug">{site.reply}</p>
              </Float>

              <Float on={beat === 3} from={["0px", "60px"]} className="inset-x-0 bottom-[4%] mx-auto w-full max-w-[560px] p-3.5 lg:bottom-[12%] lg:p-5">
                <p className="truncate text-[16px] font-semibold" style={HEAD}>{name}, today</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Lane title="New"><div className="rounded-lg border border-dashed border-[#c3cbdd] px-2 py-2 text-[14px] text-[#4a5368]">All answered</div></Lane>
                  <Lane title="Call back"><div className="rounded-lg bg-white px-2 py-2 text-[14px] font-medium shadow-sm">4 pm</div></Lane>
                  <Lane title="Won">
                    <div className="rounded-lg bg-[#0b7a4b] px-2 py-2 text-[14px] font-semibold leading-tight text-white"><span className="flex items-center gap-1"><Check size={14} className="shrink-0" />{site.person}</span><span className="font-normal">{site.result}</span></div>
                  </Lane>
                </div>
              </Float>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
