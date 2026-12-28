import Films from "@/components/site/Films";
import { BODY, CallToAction, H2, HEAD, MainButton, PageHead, Points, Rows, Split, TextLink, WRAP } from "@/components/site/Parts";
import { getAllRecentWork, type RecentWork } from "@/lib/recentWork";
import { VIDEO_CHECK_URL } from "@/lib/site";

/** One client: who they are, what we made, and where to see it. */
export default function RecentWorkDetail({ work }: { work: RecentWork }) {
  const others = getAllRecentWork().filter((w) => w.slug !== work.slug);

  return (
    <main className="bg-bg text-fg" style={BODY}>
      <PageHead title={work.brand} text={work.intro}>
        {work.websiteUrl ? <MainButton href={work.websiteUrl}>Open the website</MainButton> : work.instagramUrl && <MainButton href={work.instagramUrl}>Open {work.handle}</MainButton>}
        {work.websiteUrl && work.instagramUrl && <TextLink href={work.instagramUrl}>Open {work.handle}</TextLink>}
        {work.youtubeUrl && <TextLink href={work.youtubeUrl}>Open the YouTube channel</TextLink>}
      </PageHead>

      <section className={`${WRAP} pb-16 md:pb-24`}>
        {work.picture && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={work.picture.src} alt={work.picture.alt} width={1280} height={720} className="mb-10 aspect-video w-full rounded-[24px] border border-line object-cover object-top md:mb-14 md:rounded-[32px]" />
        )}
        <dl className={`grid gap-x-10 border-b border-line ${work.duration ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {[
            { k: "Business", v: work.industry },
            { k: "Worked on", v: work.platforms.join(", ") },
            ...(work.duration ? [{ k: "Campaign length", v: work.duration.toLowerCase() }] : []),
          ].map((x) => (
            <div key={x.k} className="border-t border-line py-5">
              <dt className="text-[16px] text-fg-2">{x.k}</dt>
              <dd className="mt-1 text-[20px] font-semibold leading-snug" style={HEAD}>{x.v}</dd>
            </div>
          ))}
        </dl>

        {work.films ? (
          <div className="mt-16 md:mt-20">
            <h2 className={H2} style={HEAD}>Films we made</h2>
            <Films films={work.films} className="mt-8" />
          </div>
        ) : work.youtubeUploadsId ? (
          <div className="mt-12 aspect-video overflow-hidden rounded-[28px] bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/videoseries?list=${work.youtubeUploadsId}`}
              title={`${work.brand} on YouTube`}
              className="h-full w-full border-0"
              allow="encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />
          </div>
        ) : null}

        {!!work.posters?.length && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {work.posters.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt={`Poster made for ${work.brand}`} loading="lazy" className="w-full rounded-[24px] border border-line" />
            ))}
          </div>
        )}
      </section>

      {work.did && (
        <Split title="What we did">
          <Points items={work.did} />
        </Split>
      )}

      {work.clientQuote && <section className="bg-surface-2">
        <figure className={`${WRAP} py-16 md:py-24`}>
          <blockquote className="max-w-[30ch] text-balance text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] md:text-[44px]" style={HEAD}>
            &ldquo;{work.clientQuote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-6 text-[17px] text-fg-2">
            {work.clientQuote.name}
            {work.clientQuote.role !== work.clientQuote.name && `, ${work.clientQuote.role}`}
          </figcaption>
        </figure>
      </section>}

      <Split tint={!work.clientQuote} title="More clients">
        <Rows rows={others.map((w) => ({ name: w.brand, what: w.platforms.join(", "), href: `/recent-work/${w.slug}` }))} />
      </Split>

      <CallToAction
        title="Want us to look at yours?"
        text="Send us your website or your Instagram name. We will tell you what we would change first. It is free."
        href={VIDEO_CHECK_URL}
        label="Message us on WhatsApp"
      />
    </main>
  );
}
