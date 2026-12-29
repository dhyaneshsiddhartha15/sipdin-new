import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { tidy } from "@/components/ready/share";
import { rupees } from "@/lib/money";
import { getSample, READY, SAMPLES } from "@/lib/readySites";

/**
 * /share-card?design=cafe&name=…&place=… — the picture WhatsApp shows when a ready-made design is sent.
 * With a name, the owner sees their own name before opening the link.
 */

const SIZE = { width: 1200, height: 630 };

/** The photo comes from Unsplash. If it cannot be loaded, the card is plain navy, never broken. */
async function photo(id: string) {
  try {
    const answer = await fetch(`https://images.unsplash.com/photo-${id}?fm=jpg&fit=crop&w=1200&h=630&q=70`, { signal: AbortSignal.timeout(4000) });
    if (!answer.ok) return null;
    return `data:image/jpeg;base64,${Buffer.from(await answer.arrayBuffer()).toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const niche = getSample(query.get("design") ?? "") ?? SAMPLES[0];
  // The lettering has no Hindi. A name in Hindi gets the card without a name, never an empty one.
  const read = (key: string) => {
    const text = tidy(query.get(key) ?? "").trim();
    return /[^\u0020-\u024F\u2018-\u201D]/.test(text) ? "" : text;
  };
  const name = read("name");
  const place = read("place");
  const reels = query.get("for") === "reels";
  const [font, picture] = await Promise.all([readFile(join(process.cwd(), "assets/hanken-grotesk-600.ttf")), photo(niche.photo)]);
  const title = name || (reels ? "Three reels for your cafe" : niche.name);
  const line = name ? `${place ? `${place}. ` : ""}Your website could look like this.` : reels ? "One visit, 2 hours. Rs 6,999." : `See your own name on it. From ${rupees(READY.own).replace("₹", "Rs ")}.`;
  const card = new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative", background: "#0A0F24", color: "#fff", fontFamily: "Hanken Grotesk" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {picture && <img src={picture} alt="" width={SIZE.width} height={SIZE.height} style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }} />}
        <div style={{ position: "absolute", top: 0, left: 0, ...SIZE, display: "flex", backgroundImage: "linear-gradient(180deg, rgba(10,15,36,0.45) 0%, rgba(10,15,36,0.3) 30%, rgba(10,15,36,0.9) 78%)" }} />
        <div style={{ position: "absolute", left: 64, right: 64, bottom: 60, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 22 ? 78 : 108, lineHeight: 1.04, letterSpacing: "-0.025em" }}>{title}</div>
          <div style={{ marginTop: 20, fontSize: 40, lineHeight: 1.25, color: "rgba(255,255,255,0.92)" }}>{line}</div>
        </div>
        <div style={{ position: "absolute", left: 64, top: 52, display: "flex", fontSize: 30 }}>Sidpin Digital</div>
      </div>
    ),
    { ...SIZE, fonts: [{ name: "Hanken Grotesk", data: font, weight: 600, style: "normal" }] },
  );
  // WhatsApp leaves out a picture that is too heavy, so the card goes out as a small JPEG.
  const jpeg = await sharp(Buffer.from(await card.arrayBuffer())).jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, s-maxage=604800" } });
}
