/** The website as clean files: HTML, one CSS file, one JavaScript file, photos and letters. It runs on any hosting. */

import { drawSheet, pageData, siteCss } from "../page";
import { RUNTIME } from "../runtime";
import type { Site } from "../types";
import { isArabic, say } from "../words";
import { esc, onColour, plain } from "../util";
import { favicon, finished, folderName, fonts, schema, sheets, Shots, trackers, type Progress } from "./shared";
import { file, zip, type Entry } from "./zip";

const tidy = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, "").trim();

export async function staticEntries(site0: Site, uploads: Map<string, Blob>, domain: string, step: Progress): Promise<{ files: Entry[]; missing: number }> {
  const site = finished(site0);
  const shots = new Shots(uploads, "images/");
  const root = domain ? `https://${domain.replace(/^https?:\/\//i, "").replace(/\/.*$/, "")}` : "";
  const name = (slug: string) => (slug === "home" ? "index.html" : `${slug}.html`);
  const url = (slug: string) => (root ? `${root}/${slug === "home" ? "" : name(slug)}` : name(slug));
  const html = `lang="${esc(site.lang)}"${isArabic(site) ? ' dir="rtl"' : ""}`;
  const [theme, css] = siteCss(site, "fonts/", tidy);
  const pages = sheets(site);
  const files: Entry[] = pages.map(({ slug }) => {
    const sheet = drawSheet(site, slug, "html", shots.img)!;
    const cover = shots.img(site.pages[0]?.sections.find((s) => s.d.img?.src)?.d.img, 1100);
    return file(
      name(slug),
      `<!DOCTYPE html>
<html ${html}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(sheet.title)}</title>
<meta name="description" content="${esc(sheet.about)}">
${root ? `<link rel="canonical" href="${esc(url(slug))}">\n<meta property="og:url" content="${esc(url(slug))}">` : ""}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(sheet.title)}">
<meta property="og:description" content="${esc(sheet.about)}">
${cover ? `<meta property="og:image" content="${esc(/^http/.test(cover) ? cover : root ? `${root}/${cover}` : cover)}">` : ""}
<meta name="theme-color" content="${site.theme.ground}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="site.css">
<script type="application/ld+json">${schema(site, sheet, url, (i) => { const x = shots.img(i, 1100); return root && !/^http/.test(x) ? `${root}/${x}` : x; })}</script>
${trackers(site)}
</head>
<body class="${sheet.bodyClass}">
${sheet.body}
<script id="site-data" type="application/json">${pageData({ site, mode: "html", page: slug, img: shots.img, at: "" })}</script>
<script src="site.js"></script>
</body>
</html>
`,
    );
  });
  files.push(
    file("site.css", `/* Colours, letters and shapes. Change them here. */\n${theme}\n\n${css}\n`),
    file("site.js", RUNTIME),
    favicon(site, onColour(site.theme.accent)),
    file("404.html", `<!DOCTYPE html><html ${html}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${say(site, "Page not found")} | ${esc(plain(site.biz.name))}</title><link rel="stylesheet" href="/site.css"></head><body><main class="s bg-plain"><div class="w"><h1 class="h1 s2">${say(site, "This page moved")}</h1><p class="lead">${say(site, "Go to the first page and look from there.")}</p><div class="bs"><a class="b b1" href="/">${say(site, "First page")}</a></div></div></main></body></html>`),
    file(".htaccess", "ErrorDocument 404 /404.html\nOptions -Indexes\n<IfModule mod_expires.c>\nExpiresActive On\nExpiresByType image/webp \"access plus 1 year\"\nExpiresByType font/woff2 \"access plus 1 year\"\nExpiresByType text/css \"access plus 1 week\"\n</IfModule>\n<IfModule mod_deflate.c>\nAddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml\n</IfModule>\n"),
    file("robots.txt", `User-agent: *\nAllow: /\n${root ? `\nSitemap: ${root}/sitemap.xml\n` : ""}`),
    file("HOW TO PUT IT ONLINE.txt", guide(site, root)),
  );
  if (root) files.push(file("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${esc(url(p.slug))}</loc></url>`).join("\n")}\n</urlset>\n`));
  files.push(...(await fonts(site, "fonts/")));
  const photos = await shots.files("images/", step);
  return { files: [...files, ...photos.files], missing: photos.missing };
}

const guide = (site: Site, root: string) => `${plain(site.biz.name)}: your website

Look at it first
Open index.html on your computer. Everything works except the map, which needs the internet.

Hostinger, GoDaddy, BigRock or any hosting with cPanel or hPanel
1. Open the File Manager of your hosting and go into the folder public_html.
2. Delete the sample file that is there (default.php or index.html).
3. Upload the ZIP and choose Extract. If the files land in a folder, move them up into public_html.
4. Open ${root || "your web address"} on your phone.

Netlify or Vercel
Drag the unpacked folder onto their upload page.

Tell Google
Open Google Search Console, add your address${root ? `, and send it ${root}/sitemap.xml` : ". For a sitemap, type your web address in the builder before you download"}.

Changing something later
Open your saved website in the builder, change it, and download again. Or change the text in the .html files.

What works without a server: menu, search, filters, basket, forms on WhatsApp, UPI codes, photo viewer, timetable.
What needs more: card payments with a receipt, customer login, live room booking. Sidpin Digital can add these.

Sidpin Digital, +91 74538 69244, https://www.sidpin.digital
`;

export async function staticZip(site: Site, uploads: Map<string, Blob>, domain: string, step: Progress) {
  const { files, missing } = await staticEntries(site, uploads, domain, step);
  return { blob: zip(files), name: `${folderName(site)}-website.zip`, missing };
}
