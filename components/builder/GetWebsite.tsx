"use client";

/** From the builder to a live website: check, choose, pay, take it. */

import { useEffect, useMemo, useState } from "react";
import { Check, CircleAlert, Code, Info, LockKeyhole, Send } from "lucide-react";
import { HEAD } from "@/components/shared/styles";
import { getBuyItem, payLink } from "@/lib/buy";
import { buildEnquiry } from "@/lib/enquiry";
import { rupees } from "@/lib/money";
import { OPEN_HOURS } from "@/lib/office";
import { READY } from "@/lib/readySites";
import type { Site } from "@/lib/sites/types";
import { phoneDigits, plain } from "@/lib/sites/util";
import { INPUT, MAINB, QUIET } from "./Fields";
import { review, type Note } from "./review";
import { loadPhotos, pack, photos, usedPhotos } from "./store";
import { codeFits, isOpen, keepCode, payHere } from "./unlock";
import Window from "./Window";

export const track = (event: string, more: object = {}) => (window as unknown as { dataLayer?: object[] }).dataLayer?.push({ event, ...more });

export function saveFile(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
}

export async function saveProject(site: Site) {
  const { folderName } = await import("@/lib/sites/export/shared");
  saveFile(new Blob([await pack(site)], { type: "application/json" }), `${folderName(site)}-project.json`);
}

type Way = "take" | "host" | "fill";
const WAYS: { key: Way; name: string; price: number; after: string; text: string }[] = [
  { key: "take", name: "I put it online myself", price: READY.own, after: "one payment", text: "Download it as clean code for any hosting, and as a WordPress theme. Both are yours." },
  { key: "host", name: "You put it online for me", price: READY.own, after: `first year, then ${rupees(READY.ownYear)} a year`, text: "We host what you made here. On a free address, or on an address you own." },
  { key: "fill", name: "You fill it in and put it online", price: READY.full, after: `first year, then ${rupees(READY.fullYear)} a year`, text: "Send us photos, prices and text. We do the rest, with a .in address and Google setup." },
];

export default function GetWebsite({ site, onClose, onFix }: { site: Site; onClose: () => void; onFix: (note: Note) => void }) {
  const notes = useMemo(() => review(site), [site]);
  const [way, setWay] = useState<Way>("take");
  const [open, setOpen] = useState<boolean | null>(null);
  const chosen = WAYS.find((w) => w.key === way)!;
  useEffect(() => { isOpen(site.id).then(setOpen); }, [site.id]);
  const must = notes.filter((n) => n.level === "must").length;

  return (
    <Window title="Get your website" wide onClose={onClose}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <div>
          <h3 className="text-[19px] font-semibold tracking-tight" style={HEAD}>1. Look it over</h3>
          <p className="mt-1 text-[15px] leading-snug text-[#5b6070]">{must ? `${must} ${must === 1 ? "thing" : "things"} to change before people see it.` : "Nothing important is missing."}</p>
          <ul className="mt-3 max-h-[42dvh] overflow-y-auto rounded-[14px] border border-[#dcdfe7] lg:max-h-[52dvh]">
            {notes.map((n, i) => (
              <li key={i} className="flex items-start gap-3 border-b border-[#e4e6ec] py-3 pl-3.5 pr-2 text-[15px] leading-snug last:border-0">
                {n.level === "info" ? <Info size={19} aria-hidden className="mt-0.5 shrink-0 text-[#5b6070]" /> : <CircleAlert size={19} aria-hidden className={`mt-0.5 shrink-0 ${n.level === "must" ? "text-[#b3261e]" : "text-[#9a6200]"}`} />}
                <span className="min-w-0 flex-1 pt-0.5 [overflow-wrap:anywhere]">{n.text}</span>
                {(n.tab || n.view) && <button type="button" className="min-h-[36px] shrink-0 rounded-[8px] px-3 text-[15px] font-semibold text-[#2A3CE8] hover:bg-[#eef0fe]" onClick={() => onFix(n)}>Change</button>}
              </li>
            ))}
            {!notes.length && <li className="flex items-center gap-3 p-4 text-[16px]"><Check size={20} aria-hidden className="text-[#1c7c43]" /> Everything is filled in.</li>}
          </ul>
        </div>
        <div>
          <h3 className="text-[19px] font-semibold tracking-tight" style={HEAD}>2. Choose how it goes online</h3>
          <div role="radiogroup" aria-label="How it goes online" className="mt-3 grid gap-2.5">
            {WAYS.map((w) => (
              <button key={w.key} type="button" role="radio" aria-checked={way === w.key} onClick={() => setWay(w.key)} className={`grid grid-cols-[1fr_auto] gap-x-4 rounded-[14px] border-2 p-4 text-left ${way === w.key ? "border-[#2A3CE8] bg-[#f6f7ff]" : "border-[#dcdfe7]"}`}>
                <span className="text-[17px] font-semibold">{w.name}</span>
                <span className="text-right text-[19px] font-semibold tabular-nums" style={HEAD}>{open && w.key === "take" ? "Paid" : rupees(w.price)}</span>
                <span className="mt-1 text-[15px] leading-snug text-[#3c4150]">{w.text}</span>
                <span className="mt-1 max-w-[130px] text-right text-[14px] leading-snug text-[#5b6070]">{open && w.key === "take" ? "" : w.after}</span>
              </button>
            ))}
          </div>
          <div className="mt-5">{way === "take" ? <Take site={site} open={open} onOpen={() => setOpen(true)} /> : <SendIt key={way} site={site} way={chosen} />}</div>
        </div>
      </div>
    </Window>
  );
}

/* ---------- Taking it away ---------- */

function Take({ site, open, onOpen }: { site: Site; open: boolean | null; onOpen: () => void }) {
  const [code, setCode] = useState("");
  const [say, setSay] = useState("");
  const [busy, setBusy] = useState("");
  const [asked, setAsked] = useState(false);
  const [domain, setDomain] = useState("");
  const price = rupees(READY.own);
  const item = getBuyItem("your-own-website")!;

  const pay = async () => {
    setSay("");
    setBusy("pay");
    track("builder_pay", { design: site.design });
    const done = await payHere(site.id, plain(site.biz.name)).catch(() => "off" as const);
    setBusy("");
    if (done === "paid") return onOpen();
    if (done === "off") {
      window.open(payLink(item, site.id), "_blank", "noopener");
      setAsked(true);
    }
  };
  const unlock = async () => {
    if (await codeFits(code, site.id)) {
      keepCode(site.id, code.trim());
      onOpen();
    } else setSay(`This code does not open website ${site.id}. Copy the whole code from our message and try again.`);
  };
  const take = async (kind: "code" | "wordpress") => {
    setSay("");
    setBusy(kind);
    try {
      await loadPhotos(usedPhotos(site));
      const blobs = new Map([...photos].map(([id, p]) => [id, p.blob]));
      const step = (done: number, all: number) => setSay(`Collecting photos: ${done} of ${all}`);
      const result = kind === "code" ? await (await import("@/lib/sites/export/static")).staticZip(site, blobs, domain.trim(), step) : await (await import("@/lib/sites/export/wordpress")).wordpressZip(site, blobs, step);
      saveFile(result.blob, result.name);
      track("builder_download", { kind, design: site.design });
      setSay(result.missing ? `Saved. ${result.missing} photos could not be loaded. Check your internet and download once more.` : kind === "code" ? "Saved. Open the ZIP and read HOW TO PUT IT ONLINE." : "Saved. In WordPress: Appearance, Themes, Add New Theme, Upload Theme.");
    } catch (error) {
      setSay(error instanceof Error && /letters/.test(error.message) ? error.message : "The download stopped. Check your internet and try again.");
    }
    setBusy("");
  };

  if (open === null) return <p className="text-[16px] text-[#5b6070]">One moment…</p>;
  if (open) {
    return (
      <div className="space-y-4">
        <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">Your web address, if you have one</span><input value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="mybusiness.in" inputMode="url" className={`${INPUT} h-[46px]`} /><span className="mt-1.5 block text-[14px] text-[#5b6070]">For Google: page addresses and a sitemap</span></label>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <button type="button" className={MAINB} disabled={!!busy} onClick={() => take("code")}><Code size={19} aria-hidden /> {busy === "code" ? "Preparing…" : "Download the code"}</button>
          <button type="button" className={MAINB} disabled={!!busy} onClick={() => take("wordpress")}>{busy === "wordpress" ? "Preparing…" : "Download for WordPress"}</button>
        </div>
        <p role="status" className="min-h-[22px] text-[15px] text-[#14161c]">{say}</p>
        <p className="text-[15px] leading-snug text-[#5b6070]">Change it here as often as you like and download again. It stays open for this website.</p>
      </div>
    );
  }
  const chat = buildEnquiry("Namaste Sidpin Digital, I paid for my website from the builder. Please send me the code.", { "Website number": site.id, Business: plain(site.biz.name), "Name used for the payment": " " }).chat;
  return (
    <div className="space-y-4">
      <button type="button" className={`${MAINB} w-full !min-h-[56px] !text-[18px]`} disabled={busy === "pay"} onClick={pay}>{busy === "pay" ? "Opening Razorpay…" : `Pay ${price} and download`}</button>
      <p className="flex items-start gap-2 text-[15px] leading-snug text-[#5b6070]"><LockKeyhole size={17} aria-hidden className="mt-0.5 shrink-0" /> UPI, card or net banking on Razorpay. No GST is added. Editing and looking are free.</p>
      <div className={`rounded-[14px] bg-[#f4f5f8] p-4 ${asked ? "outline outline-2 outline-[#2A3CE8]" : ""}`}>
        <p className="text-[16px] font-semibold">{asked ? "Paid? Get your code" : "Already paid?"}</p>
        <p className="mt-1 text-[15px] leading-snug text-[#3c4150]">Send us one message. We check the payment and send the code that opens your downloads. {OPEN_HOURS}</p>
        <a href={chat} target="_blank" rel="noopener noreferrer" className={`${QUIET} mt-3 w-full`}><Send size={17} aria-hidden /> I have paid. Send me the code</a>
        <div className="mt-3 flex gap-2"><input aria-label="Code from Sidpin Digital" value={code} onChange={(e) => { setCode(e.target.value); setSay(""); }} placeholder="Code from Sidpin Digital" className={`${INPUT} h-[46px]`} /><button type="button" className={QUIET} disabled={!code.trim()} onClick={unlock}>Open</button></div>
        {say && <p role="alert" className="mt-2 text-[15px] text-[#b3261e]">{say}</p>}
        <p className="mt-3 text-[14px] text-[#5b6070]">Your website number: <b className="font-semibold text-[#14161c]">{site.id}</b></p>
      </div>
    </div>
  );
}

/* ---------- Sending it to us ---------- */

function SendIt({ site, way }: { site: Site; way: (typeof WAYS)[number] }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"" | "busy" | "done" | "file">("");
  const [say, setSay] = useState("");
  const item = getBuyItem(way.key === "fill" ? "ready-full-website" : "your-own-website")!;
  const chat = buildEnquiry(`Namaste Sidpin Digital, please put my website online. ${way.name}, ${rupees(way.price)}.`, { "Website number": site.id, Business: plain(site.biz.name), Name: name || " " }).chat;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phoneDigits(phone).length < 11) return setSay("Please write your name and a phone number we can call.");
    setSay("");
    setState("busy");
    track("builder_send", { way: way.key, design: site.design });
    const answer = await fetch("/api/website-project", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name, phone, want: `${way.name}, ${rupees(way.price)}`, project: JSON.parse(await pack(site)) }) }).catch(() => null);
    if (answer?.ok) return setState("done");
    await saveProject(site);
    setState("file");
  };

  if (state === "done" || state === "file") {
    return (
      <div className="rounded-[14px] bg-[#f4f5f8] p-4 text-[16px] leading-relaxed">
        <p className="font-semibold">{state === "done" ? "We have your website." : "One more step"}</p>
        <p className="mt-1 text-[#3c4150]">{state === "done" ? `We look through it and write to you on WhatsApp. ${OPEN_HOURS} You can pay now or after we talk.` : "Your website was saved as a file on this device, because it is too big to send from here. Attach that file in WhatsApp."}</p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2"><a className={MAINB} href={payLink(item, site.id)} target="_blank" rel="noopener noreferrer">Pay {rupees(way.price)}</a><a className={QUIET} href={chat} target="_blank" rel="noopener noreferrer">Open WhatsApp</a></div>
      </div>
    );
  }
  return (
    <form onSubmit={send} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">Your name</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${INPUT} h-[46px]`} /></label>
        <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">Phone, with WhatsApp</span><input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className={`${INPUT} h-[46px]`} /></label>
      </div>
      {say && <p role="alert" className="text-[15px] text-[#b3261e]">{say}</p>}
      <button className={`${MAINB} w-full !min-h-[56px] !text-[18px]`} disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send my website to Sidpin Digital"}</button>
      <p className="text-[15px] leading-snug text-[#5b6070]">You pay after this step. We get the website you made, your name and your number, nothing else.</p>
    </form>
  );
}
