import { t } from "#i18n";
// Client logo wall — "Trusted by" social proof.
// Two rows of client logos scrolling in opposite directions (CSS marquee, pauses on hover).

// Small WebP copies of the client logos live in /public/logos/wall (originals in /public/logos). Our own Sidpin marks (6.png, 8.png) are
// intentionally excluded here since this is a *client* wall.
const logoFiles = [
  "2.webp",
  "3.webp",
  "4.webp",
  "5.webp",
  "7.webp",
  "9.webp",
  "10.webp",
  "11.webp",
  "12.webp",
  "13.webp",
  "14.webp",
  "15.webp",
  "16.webp",
  "17.webp",
  "18.webp",
  "19.webp",
  "20.webp",
  "21.webp",
  "22.webp",
  "23.webp",
  "24.webp",
  "25.webp",
  "26.webp",
  "27.webp",
  "vacation.webp",
];

const half = Math.ceil(logoFiles.length / 2);
const rowTop = logoFiles.slice(0, half);
const rowBottom = logoFiles.slice(half);

function Chip({ file }: { file: string }) {
  return (
    <div className="flex h-[112px] w-[112px] shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.08] md:h-[136px] md:w-[136px] dark:ring-white/10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/logos/wall/${file}`}
        alt={t("Logo of a Sidpin Digital client")}
        loading="lazy"
        className="h-full w-full object-contain"
      />
    </div>
  );
}

function MarqueeRow({
  files,
  direction,
  duration,
}: {
  files: string[];
  direction: "l" | "r";
  duration: number;
}) {
  // Duplicate the set so the -50% translate loops seamlessly.
  const loop = [...files, ...files];
  return (
    <div className="sidpin-marq">
      <div
        className={`sidpin-track ${direction}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((file, i) => (
          <Chip key={`${direction}-${i}-${file}`} file={file} />
        ))}
      </div>
    </div>
  );
}

export default function ClientLogos() {
  return (
    <section className="bg-white px-0 py-10 md:px-6 md:py-16 dark:bg-[#070b14]">
      <style>{`
        @keyframes sidpin-track-l { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes sidpin-track-r { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .sidpin-marq { position: relative; overflow: hidden; }
        .sidpin-track { display: flex; width: max-content; gap: 16px; padding-right: 16px; will-change: transform; }
        .sidpin-track.l { animation-name: sidpin-track-l; animation-timing-function: linear; animation-iteration-count: infinite; }
        .sidpin-track.r { animation-name: sidpin-track-r; animation-timing-function: linear; animation-iteration-count: infinite; }
        .sidpin-marq:hover .sidpin-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .sidpin-track { animation: none !important; }
        }
      `}</style>

      <h2 className="mx-auto max-w-[820px] text-balance px-5 text-center font-['Hanken_Grotesk'] text-[25px] font-semibold leading-[1.2] text-[#111111] md:text-[34px] dark:text-[#eef2fb]">
        {t("Businesses that trusted us with their work")}
      </h2>

      <div dir="ltr" className="relative mx-auto mt-7 flex max-w-[1400px] flex-col gap-4 md:mt-10 md:gap-5">
        <MarqueeRow files={rowTop} direction="l" duration={45} />
        <MarqueeRow files={rowBottom} direction="r" duration={40} />

        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 start-0 w-8 bg-gradient-to-r from-white to-transparent md:w-32 dark:from-[#070b14]" />
        <div className="pointer-events-none absolute inset-y-0 end-0 w-8 bg-gradient-to-l from-white to-transparent md:w-32 dark:from-[#070b14]" />
      </div>
    </section>
  );
}
