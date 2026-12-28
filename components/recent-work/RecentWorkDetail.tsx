import Films from "@/components/site/Films";
import { BODY, CallToAction, H2, HEAD, MainButton, PageHead, Rows, Split, TextLink, WRAP } from "@/components/site/Parts";
import { getAllRecentWork, type RecentWork } from "@/lib/recentWork";
import { VIDEO_CHECK_URL } from "@/lib/site";

/** A social media client: who they are, their real channel, their artwork and their words. */
export default function RecentWorkDetail({ work }: { work: RecentWork }) {
  const others = getAllRecentWork().filter((w) => w.slug !== work.slug);

  return (
    <main className="bg-bg text-fg" style={BODY}>
      <PageHead title={work.brand} text={work.intro}>
        <MainButton href={work.instagramUrl}>Open {work.handle}</MainButton>
        {work.youtubeUrl && <TextLink href={work.youtubeUrl}>Watch on YouTube</TextLink>}
      </PageHead>

      <section className={`${WRAP} pb-16 md:pb-24`}>
        <dl className="grid gap-x-10 border-b border-line sm:grid-cols-3">
          {[
            { k: "Business", v: work.industry },
            { k: "Worked on", v: work.platforms.join(", ") },
            { k: "Campaign length", v: work.duration.toLowerCase() },
          ].map((x) => (
            <div key={x.k} className="border-t border-line py-5">
              <dt className="text-[16px] text-fg-2">{x.k}</dt>
              <dd className="mt-1 text-[20px] font-semibold leading-snug" style={HEAD}>{x.v}</dd>
            </div>
          ))}
        </dl>

        {work.films && <Films films={work.films} className="mt-12" />}

        {work.youtubeUploadsId && (
          <div className={work.films ? "mt-16 md:mt-24" : "mt-12"}>
            {work.films && (
              <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
                <h2 className={H2} style={HEAD}>Latest from the channel</h2>
                {work.youtubeUrl && <TextLink href={work.youtubeUrl}>Open the channel</TextLink>}
              </div>
            )}
            {/* The channel's own uploads, newest first. It loads only when the visitor scrolls near it. */}
            <div className="aspect-video overflow-hidden rounded-[28px] bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/videoseries?list=${work.youtubeUploadsId}`}
                title={`Latest videos from ${work.brand} on YouTube`}
                className="h-full w-full border-0"
                allow="encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        )}

        {!!work.posters?.length && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {work.posters.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt={`Poster made for ${work.brand}`} loading="lazy" className="w-full rounded-[24px] border border-line" />
            ))}
          </div>
        )}
      </section>

      <section className="bg-surface-2">
        <figure className={`${WRAP} py-16 md:py-24`}>
          <blockquote className="max-w-[30ch] text-balance text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] md:text-[44px]" style={HEAD}>
            &ldquo;{work.clientQuote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-6 text-[17px] text-fg-2">
            {work.clientQuote.name}
            {work.clientQuote.role !== work.clientQuote.name && `, ${work.clientQuote.role}`}
          </figcaption>
        </figure>
      </section>

      <Split title="Other pages we work on">
        <Rows rows={others.map((w) => ({ name: w.brand, what: w.industry, href: `/recent-work/${w.slug}` }))} />
      </Split>

      <CallToAction
        title="Want help with your page?"
        text="Send us your Instagram name. We will tell you what we would change first. It is free."
        href={VIDEO_CHECK_URL}
        label="Message us on WhatsApp"
      />
    </main>
  );
}
