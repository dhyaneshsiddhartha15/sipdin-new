import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/** A customer sends us the website they made, as one file. We get it by email and put it online for them. */

export const runtime = "nodejs";

const MOST = 4_200_000;
const line = (v: unknown, max = 120) => String(v ?? "").replace(/[\r\n<>]+/g, " ").trim().slice(0, max);

export async function POST(req: Request) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return NextResponse.json({ ok: false }, { status: 503 });
  const text = await req.text();
  if (text.length > MOST) return NextResponse.json({ ok: false, error: "big" }, { status: 413 });
  let data: { name?: string; phone?: string; want?: string; note?: string; project?: { sidpinWebsite?: number; site?: { id?: string; biz?: { name?: string } } } };
  try {
    data = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const { project } = data;
  const phone = line(data.phone, 30);
  if (!project?.sidpinWebsite || !project.site?.id || phone.replace(/\D/g, "").length < 8 || !line(data.name)) return NextResponse.json({ ok: false }, { status: 400 });
  const number = line(project.site.id, 12);
  const business = line(project.site.biz?.name, 80) || "Website";
  try {
    await nodemailer
      .createTransport({ host: SMTP_HOST || "smtp.gmail.com", port: Number(SMTP_PORT) || 587, secure: Number(SMTP_PORT) === 465, auth: { user: SMTP_USER, pass: SMTP_PASS }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000 })
      .sendMail({
        from: `"Sidpin Digital website" <${SMTP_USER}>`,
        to: MAIL_TO || SMTP_USER,
        subject: `Website from the builder: ${business} (${number})`,
        text: [`Business: ${business}`, `Website number: ${number}`, `Name: ${line(data.name)}`, `Phone: ${phone}`, `They want: ${line(data.want)}`, `Note: ${line(data.note, 1500)}`, "", "To open it: www.sidpin.digital/website-builder, then \"Open a saved file\", and choose the attached file."].join("\n"),
        attachments: [{ filename: `${business.replace(/[^\w -]+/g, "").slice(0, 40) || "website"}-${number}.json`, content: JSON.stringify(project), contentType: "application/json" }],
      });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/website-project] send failed:", error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
