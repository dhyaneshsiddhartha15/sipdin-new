import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { READY } from "@/lib/readySites";

/**
 * Payment for a website made in the builder.
 * It is switched on by RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET on the server. Without them, the builder
 * sends people to our Razorpay page and we send the code by hand.
 */

export const runtime = "nodejs";

const API = "https://api.razorpay.com/v1";
const off = () => NextResponse.json({ ok: false }, { status: 503 });
const no = () => NextResponse.json({ ok: false }, { status: 400 });

export async function POST(req: Request) {
  const { RAZORPAY_KEY_ID: id, RAZORPAY_KEY_SECRET: secret } = process.env;
  if (!id || !secret) return off();
  const ask = (path: string, body?: object) =>
    fetch(`${API}${path}`, { method: body ? "POST" : "GET", headers: { authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`, "content-type": "application/json" }, ...(body && { body: JSON.stringify(body) }), cache: "no-store" });

  const data = (await req.json().catch(() => null)) as { do?: string; site?: string; payment?: string; order?: string; signature?: string } | null;
  const site = String(data?.site ?? "");
  if (!/^[a-z0-9]{4,12}$/.test(site)) return no();
  const amount = READY.own * 100;

  if (data?.do === "order") {
    const answer = await ask("/orders", { amount, currency: "INR", receipt: `site-${site}`, notes: { site, what: "Website builder" } });
    if (!answer.ok) return off();
    const order = (await answer.json()) as { id: string };
    return NextResponse.json({ ok: true, key: id, id: order.id, amount });
  }

  if (data?.do === "check") {
    const payment = String(data.payment ?? "");
    if (!/^pay_[A-Za-z0-9]{6,30}$/.test(payment)) return no();
    if (data.signature) {
      const want = createHmac("sha256", secret).update(`${data.order}|${payment}`).digest("hex");
      const got = String(data.signature);
      if (got.length !== want.length || !timingSafeEqual(Buffer.from(got), Buffer.from(want))) return no();
    }
    const answer = await ask(`/payments/${payment}`);
    if (!answer.ok) return no();
    const paid = (await answer.json()) as { status: string; amount: number; currency: string; order_id: string | null };
    if (!["captured", "authorized"].includes(paid.status) || paid.currency !== "INR" || paid.amount < amount || !paid.order_id) return no();
    const order = await ask(`/orders/${paid.order_id}`);
    const notes = order.ok ? ((await order.json()) as { notes?: { site?: string } }).notes : undefined;
    return notes?.site === site ? NextResponse.json({ ok: true }) : no();
  }
  return no();
}
