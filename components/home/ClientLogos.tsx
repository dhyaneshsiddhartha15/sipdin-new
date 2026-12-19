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
    <div className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl bg-white ring-1 ring-black/[0.06] shadow-[0_10px_30px_-16px_rgba(15,23,42,0.35)] transition-transform duration-300 hover:-translate-y-1 md:h-24 md:w-48 dark:ring-white/10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/logos/wall/${file}`}
        alt="Logo of a Sidpin Digital client"
        loading="lazy"
        className="max-h-[68%] max-w-[80%] object-contain"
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
    <section className="bg-white px-6 py-12 md:py-16 dark:bg-[#070b14]">
      <style>{`
        @keyframes sidpin-track-l { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes sidpin-track-r { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .sidpin-marq { position: relative; overflow: hidden; }
        .sidpin-track { display: flex; width: max-content; gap: 20px; will-change: transform; }
        .sidpin-track.l { animation-name: sidpin-track-l; animation-timing-function: linear; animation-iteration-count: infinite; }
        .sidpin-track.r { animation-name: sidpin-track-r; animation-timing-function: linear; animation-iteration-count: infinite; }
        .sidpin-marq:hover .sidpin-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .sidpin-track { animation: none !important; }
        }
      `}</style>

      <div className="mx-auto max-w-[1100px] text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#4169E1]/20 bg-[#4169E1]/[0.05] px-5 py-2 font-['Geist'] text-[12px] font-medium uppercase tracking-[0.3em] text-[#4169E1] dark:border-[#6E8CFF]/25 dark:bg-[#6E8CFF]/[0.06] dark:text-[#6E8CFF]">
          Our Clients
        </span>
        <h2 className="mx-auto max-w-[820px] font-['Hanken_Grotesk'] text-[30px] font-semibold leading-[1.15] text-[#111111] md:text-[44px] dark:text-[#eef2fb]">
          Brands We Have Worked With
        </h2>
        <p className="mx-auto mt-6 max-w-[640px] font-['Inter'] text-[16px] leading-relaxed text-[#666666] md:text-[17px] dark:text-[#aab4c9]">
          Hotels, yoga schools, shops, institutes and service businesses from
          Uttarakhand and beyond.
        </p>
      </div>

      <div className="relative mx-auto mt-10 flex max-w-[1400px] flex-col gap-4">
        <MarqueeRow files={rowTop} direction="l" duration={45} />
        <MarqueeRow files={rowBottom} direction="r" duration={40} />

        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent md:w-32 dark:from-[#070b14]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent md:w-32 dark:from-[#070b14]" />
      </div>
    </section>
  );
}
