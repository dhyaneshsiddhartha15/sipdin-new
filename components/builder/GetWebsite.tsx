"use client";

/** From the builder to a live website: check, choose, pay, take it. */

import { rich, t } from "#i18n";
import { useCallback, useEffect, useMemo, useState } from "react";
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
import { payPage, sendSite, wake, type Money, type What } from "./server";
import { loadPhotos, pack, photos, saveSite, usedPhotos } from "./store";
import { codeFits, keepCode, markAsked, openLock, wasAsked, type Lock } from "./unlock";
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

/** Opens the payment page in this tab. The website is saved first: Razorpay brings people back to it. "stay" when it can't be saved here. */
async function goPay(site: Site, what: What, price: number): Promise<"away" | "paid" | { url: string }> {
  track("builder_pay", { design: site.design, what });
  const page = await payPage(site, what, price);
  if (page === "paid") return "paid";
  const url = page === "off" ? payLink(getBuyItem(what === "full" ? "ready-full-website" : "your-own-website")!, site.id) : page.url;
  if (page === "off") return { url };
  markAsked(site.id);
  const kept = await saveSite({ id: site.id, name: plain(site.biz.name), design: site.design, when: Date.now(), site }).then(() => true, () => false);
  if (!kept) return { url };
  window.location.assign(url);
  return "away";
}

export default function GetWebsite({ site, back, onClose, onFix }: { site: Site; back?: What; onClose: () => void; onFix: (note: Note) => void }) {
  const notes = useMemo(() => review(site), [site]);
  const [way, setWay] = useState<Way>(back === "full" ? "fill" : "take");
  const [lock, setLock] = useState<Lock | null>(null);
  const chosen = t(WAYS).find((w) => w.key === way)!;
  const open = lock?.open ?? null;

  const look = useCallback(async (ask = false) => {
    const now = await openLock(site.id, ask);
    if (now.now) track("builder_paid", { design: site.design, value: now.money?.amount, currency: "INR" });
    setLock({ open: now.open, money: now.money });
    return now;
  }, [site.id, site.design]);

  useEffect(wake, []);

  /* `back` is what was just paid for: UPI sometimes needs a few seconds before Razorpay knows it. */
  useEffect(() => {
    let on = true;
    (async () => {
      for (let i = 0; on && i < 5; i++) {
        if (i) await new Promise((ok) => setTimeout(ok, 3000));
        if (!on) return;
        const now = await look();
        if (back === "full" ? now.money?.what === "full" : now.open || !wasAsked(site.id)) return;
      }
    })();
    const again = () => { if (document.visibilityState === "visible" && wasAsked(site.id)) look(); };
    document.addEventListener("visibilitychange", again);
    window.addEventListener("pageshow", again);
    return () => { on = false; document.removeEventListener("visibilitychange", again); window.removeEventListener("pageshow", again); };
  }, [look, back, site.id]);

  const paid = (w: (typeof WAYS)[number]) => (w.key === "fill" ? lock?.money?.what === "full" : !!open);
  const must = notes.filter((n) => n.level === "must").length;

  return (
    <Window title={t("Get your website")} wide onClose={onClose}>
      {lock?.money && (
        <div role="status" className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[14px] bg-[#e8f5ec] p-4 text-[16px] leading-snug text-[#14532d]">
          <p className="flex min-w-[220px] flex-1 items-start gap-2.5"><Check size={20} aria-hidden className="mt-0.5 shrink-0" /><span><b className="font-semibold">{t("We have your payment of {rupees}. Thank you.", { rupees: rupees(lock.money.amount) })}</b> {lock.money.what === "full" ? t("Now send us your website, if you have not done it yet.") : t("Your downloads are open.")}</span></p>
          <button type="button" className={`${QUIET} max-sm:w-full lg:hidden`} onClick={() => { if (lock.money?.what !== "full") setWay("take"); document.getElementById("get-it")?.scrollIntoView({ behavior: "smooth", block: "center" }); }}>{lock.money.what === "full" ? t("Send my website") : t("Go to the downloads")}</button>
        </div>
      )}
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <div>
          <h3 className="text-[19px] font-semibold tracking-tight" style={HEAD}>{t("1. Look it over")}</h3>
          <p className="mt-1 text-[15px] leading-snug text-[#5b6070]">{must === 1 ? t("1 thing to change before people see it.") : must ? t("{must} things to change before people see it.", { must }) : t("Nothing important is missing.")}</p>
          <ul className="mt-3 max-h-[42dvh] overflow-y-auto rounded-[14px] border border-[#dcdfe7] lg:max-h-[52dvh]">
            {notes.map((n, i) => (
              <li key={i} className="flex items-start gap-3 border-b border-[#e4e6ec] py-3 ps-3.5 pe-2 text-[15px] leading-snug last:border-0">
                {n.level === "info" ? <Info size={19} aria-hidden className="mt-0.5 shrink-0 text-[#5b6070]" /> : <CircleAlert size={19} aria-hidden className={`mt-0.5 shrink-0 ${n.level === "must" ? "text-[#b3261e]" : "text-[#9a6200]"}`} />}
                <span className="min-w-0 flex-1 pt-0.5 [overflow-wrap:anywhere]">{n.text}</span>
                {(n.tab || n.view) && <button type="button" className="min-h-[36px] shrink-0 rounded-[8px] px-3 text-[15px] font-semibold text-[#2A3CE8] hover:bg-[#eef0fe]" onClick={() => onFix(n)}>{t("Change")}</button>}
              </li>
            ))}
            {!notes.length && <li className="flex items-center gap-3 p-4 text-[16px]"><Check size={20} aria-hidden className="text-[#1c7c43]" />{" "}{t("Everything is filled in.")}</li>}
          </ul>
        </div>
        <div>
          <h3 className="text-[19px] font-semibold tracking-tight" style={HEAD}>{t("2. Choose how it goes online")}</h3>
          <div role="radiogroup" aria-label={t("How it goes online")} className="mt-3 grid gap-2.5">
            {t(WAYS).map((w) => (
              <button key={w.key} type="button" role="radio" aria-checked={way === w.key} onClick={() => setWay(w.key)} className={`grid grid-cols-[1fr_auto] gap-x-4 rounded-[14px] border-2 p-4 text-start ${way === w.key ? "border-[#2A3CE8] bg-[#f6f7ff]" : "border-[#dcdfe7]"}`}>
                <span className="text-[17px] font-semibold">{w.name}</span>
                <span className="text-end text-[19px] font-semibold tabular-nums" style={HEAD}>{paid(w) ? t("Paid") : rupees(w.price)}</span>
                <span className="mt-1 text-[15px] leading-snug text-[#3c4150]">{w.text}</span>
                <span className="mt-1 max-w-[130px] text-end text-[14px] leading-snug text-[#5b6070]">{paid(w) && w.key === "take" ? "" : w.after}</span>
              </button>
            ))}
          </div>
          <div id="get-it" className="mt-5">{way === "take" ? <Take site={site} open={open} look={look} /> : <SendIt key={way} site={site} way={chosen} open={!!open} money={lock?.money ?? null} look={look} />}</div>
        </div>
      </div>
    </Window>
  );
}

/* ---------- Taking it away ---------- */

function Take({ site, open, look }: { site: Site; open: boolean | null; look: (ask?: boolean) => Promise<Lock & { offline?: boolean }> }) {
  const [code, setCode] = useState("");
  const [say, setSay] = useState("");
  const [busy, setBusy] = useState("");
  const [page, setPage] = useState("");
  const [domain, setDomain] = useState("");
  const price = rupees(READY.own);

  /* The back button brings this page back as it was, with the button still waiting. */
  useEffect(() => { const back = () => setBusy(""); window.addEventListener("pageshow", back); return () => window.removeEventListener("pageshow", back); }, []);

  const pay = async () => {
    setSay("");
    setBusy("pay");
    const done = await goPay(site, "own", READY.own);
    if (done === "away") return;
    setBusy("");
    if (done === "paid") look(true); else setPage(done.url);
  };
  const find = async () => {
    setSay("");
    setBusy("find");
    const now = await look(true);
    setBusy("");
    if (!now.open) setSay(now.offline ? t("We could not ask Razorpay. Check your internet and try again.") : t("No payment has arrived for website {id} yet. UPI can take a few minutes, so try once more. If money has left your account, send us a message below.", { id: site.id }));
  };
  const unlock = async () => {
    if (await codeFits(code, site.id)) {
      keepCode(site.id, code.trim());
      look();
    } else setSay(t("This code does not open website {id}. Copy the whole code from our message and try again.", { id: site.id }));
  };
  const take = async (kind: "code" | "wordpress") => {
    setSay("");
    setBusy(kind);
    try {
      await loadPhotos(usedPhotos(site));
      const blobs = new Map([...photos].map(([id, p]) => [id, p.blob]));
      const step = (done: number, all: number) => setSay(t("Collecting photos: {done} of {all}", { done, all }));
      const result = kind === "code" ? await (await import("@/lib/sites/export/static")).staticZip(site, blobs, domain.trim(), step) : await (await import("@/lib/sites/export/wordpress")).wordpressZip(site, blobs, step);
      saveFile(result.blob, result.name);
      track("builder_download", { kind, design: site.design });
      setSay(result.missing ? t("Saved. {missing} photos could not be loaded. Check your internet and download once more.", { missing: result.missing }) : kind === "code" ? t("Saved. Open the ZIP and read HOW TO PUT IT ONLINE.") : t("Saved. In WordPress: Appearance, Themes, Add New Theme, Upload Theme."));
    } catch (error) {
      setSay(error instanceof Error && /letters/.test(error.message) ? t(error.message) : t("The download stopped. Check your internet and try again."));
    }
    setBusy("");
  };

  if (open === null) return <p className="text-[16px] text-[#5b6070]">{t("One moment…")}</p>;
  if (open) {
    return (
      <div className="space-y-4">
        <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">{t("Your web address, if you have one")}</span><input value={domain} onChange={(e) => setDomain(e.target.value)} placeholder={t("mybusiness.in")} inputMode="url" className={`${INPUT} h-[46px]`} /><span className="mt-1.5 block text-[14px] text-[#5b6070]">{t("For Google: page addresses and a sitemap")}</span></label>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <button type="button" className={MAINB} disabled={!!busy} onClick={() => take("code")}><Code size={19} aria-hidden /> {busy === "code" ? t("Preparing…") : t("Download the code")}</button>
          <button type="button" className={MAINB} disabled={!!busy} onClick={() => take("wordpress")}>{busy === "wordpress" ? t("Preparing…") : t("Download for WordPress")}</button>
        </div>
        <p role="status" className="min-h-[22px] text-[15px] text-[#14161c]">{say}</p>
        <p className="text-[15px] leading-snug text-[#5b6070]">{t("Change it here as often as you like and download again. It stays open for this website.")}</p>
      </div>
    );
  }
  const chat = buildEnquiry(t("Namaste Sidpin Digital, I paid for my website from the builder. Please open the download."), { "Website number": site.id, Business: plain(site.biz.name), "Name used for the payment": " " }).chat;
  return (
    <div className="space-y-4">
      {page ? <a href={page} target="_blank" rel="noopener noreferrer" className={`${MAINB} w-full !min-h-[56px] !text-[18px]`}>{t("Open the payment page: {price}", { price })}</a>
        : <button type="button" className={`${MAINB} w-full !min-h-[56px] !text-[18px]`} disabled={!!busy} onClick={pay}>{busy === "pay" ? t("Opening Razorpay…") : t("Pay {price} and download", { price })}</button>}
      <p className="flex items-start gap-2 text-[15px] leading-snug text-[#5b6070]"><LockKeyhole size={17} aria-hidden className="mt-0.5 shrink-0" /> {page ? t("It opens in a new tab. Keep this one open and come back when you have paid.") : t("UPI, card or net banking on Razorpay. Then you come back here and the downloads are open. No GST is added.")}</p>
      <div className="rounded-[14px] bg-[#f4f5f8] p-4">
        <p className="text-[16px] font-semibold">{t("Already paid?")}</p>
        <p className="mt-1 text-[15px] leading-snug text-[#3c4150]">{rich("We look for the payment of website {0}. It works on another phone or computer too.", [<b key="0" className="font-semibold text-[#14161c]">{site.id}</b>])}</p>
        <button type="button" className={`${QUIET} mt-3 w-full`} disabled={!!busy} onClick={find}>{busy === "find" ? t("Looking…") : t("Find my payment")}</button>
        {say && <p role="alert" className="mt-3 text-[15px] leading-snug text-[#b3261e]">{say}</p>}
        <details className="mt-2">
          <summary className="flex min-h-[44px] cursor-pointer items-center text-[15px] font-semibold text-[#2A3CE8]">{t("Paid another way, or have a code?")}</summary>
          <p className="text-[15px] leading-snug text-[#3c4150]">{t("Send us one message. We check the payment and send a code that opens your downloads. {open_hours}", { open_hours: t(OPEN_HOURS) })}</p>
          <a href={chat} target="_blank" rel="noopener noreferrer" className={`${QUIET} mt-3 w-full`}><Send size={17} aria-hidden />{" "}{t("Message Sidpin Digital")}</a>
          <div className="mt-3 flex gap-2"><input aria-label={t("Code from Sidpin Digital")} value={code} onChange={(e) => { setCode(e.target.value); setSay(""); }} placeholder={t("Code from Sidpin Digital")} className={`${INPUT} h-[46px]`} /><button type="button" className={QUIET} disabled={!code.trim()} onClick={unlock}>{t("Open")}</button></div>
        </details>
      </div>
    </div>
  );
}

/* ---------- Sending it to us ---------- */

function SendIt({ site, way, open, money, look }: { site: Site; way: (typeof WAYS)[number]; open: boolean; money: Money | null; look: (ask?: boolean) => Promise<Lock> }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"" | "busy" | "done" | "file">("");
  const [link, setLink] = useState("");
  const [say, setSay] = useState("");
  const [going, setGoing] = useState(false);
  const [page, setPage] = useState("");
  const what: What = way.key === "fill" ? "full" : "own";
  const settled = what === "full" ? money?.what === "full" : open;
  /* Opened with a code from us: we know what was paid, this page does not. */
  const askUs = what === "full" && open && !money;
  const due = what === "full" && money?.what === "own" ? way.price - READY.own : way.price;
  const chat = buildEnquiry(t("Namaste Sidpin Digital, please put my website online. {name}, {rupees}.", { name: way.name, rupees: rupees(way.price) }), { "Website number": site.id, Business: plain(site.biz.name), Name: name || " ", "Open my website": link || " " }).chat;
  useEffect(() => { const back = () => setGoing(false); window.addEventListener("pageshow", back); return () => window.removeEventListener("pageshow", back); }, []);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phoneDigits(phone).length < 11) return setSay(t("Please write your name and a phone number we can call."));
    setSay("");
    setState("busy");
    track("builder_send", { way: way.key, design: site.design });
    const sent = await sendSite(site, { name: name.trim(), phone: phone.trim(), want: `${WAYS.find((w) => w.key === way.key)!.name}, ${rupees(way.price)}` }, (done, all) => setSay(all > 1 ? t("Sending your photos: {x} of {all}", { x: done + 1, all }) : "")).catch(() => null);
    setSay("");
    if (sent) {
      setLink(sent);
      return setState("done");
    }
    await saveProject(site);
    setState("file");
  };
  const pay = async () => {
    setGoing(true);
    const done = await goPay(site, what, way.price);
    if (done === "away") return;
    setGoing(false);
    if (done === "paid") look(true); else setPage(done.url);
  };

  if (state === "done" || state === "file") {
    const button = settled || askUs ? null
      : page ? <a className={MAINB} href={page} target="_blank" rel="noopener noreferrer">{t("Open the payment page")}</a>
      : <button type="button" className={MAINB} disabled={going} onClick={pay}>{going ? t("Opening Razorpay…") : t("Pay {rupees}", { rupees: rupees(due) })}</button>;
    return (
      <div role="status" className="rounded-[14px] bg-[#f4f5f8] p-4 text-[16px] leading-relaxed">
        <p className="font-semibold">{state === "done" ? t("We have your website.") : t("One more step")}</p>
        <p className="mt-1 text-[#3c4150]">{state === "done" ? t("We look through it and write to you on WhatsApp. {open_hours}{x}", { open_hours: t(OPEN_HOURS), x: button ? t(" You can pay now or after we talk.") : "" }) : t("Your website could not be sent from here, so it was saved as a file on this device. Attach that file in WhatsApp.")}</p>
        {due < way.price && button && <p className="mt-2 text-[#3c4150]">{t("The {rupees} you paid is taken off.", { rupees: rupees(READY.own) })}</p>}
        <div className={`mt-4 grid gap-2.5 ${button ? "sm:grid-cols-2" : ""}`}>{button}<a className={QUIET} href={chat} target="_blank" rel="noopener noreferrer">{t("Open WhatsApp")}</a></div>
      </div>
    );
  }
  return (
    <form onSubmit={send} className="space-y-3" noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">{t("Your name")}</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${INPUT} h-[46px]`} /></label>
        <label className="block"><span className="mb-1.5 block text-[15px] font-medium text-[#3c4150]">{t("Phone, with WhatsApp")}</span><input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className={`${INPUT} h-[46px]`} /></label>
      </div>
      {say && <p role={state === "busy" ? "status" : "alert"} className={`text-[15px] ${state === "busy" ? "text-[#14161c]" : "text-[#b3261e]"}`}>{say}</p>}
      <button className={`${MAINB} w-full !min-h-[56px] !text-[18px]`} disabled={state === "busy"}>{state === "busy" ? t("Sending…") : t("Send my website to Sidpin Digital")}</button>
      <p className="text-[15px] leading-snug text-[#5b6070]">{t("{x} We get the website you made, your name and your number, nothing else.", { x: settled ? "" : t("You pay after this step. ") })}</p>
    </form>
  );
}
