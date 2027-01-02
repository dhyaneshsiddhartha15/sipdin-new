/** The website as a WordPress theme. No plugin is needed. Every section is a block that people edit by clicking on it. */

import { date as niceDate } from "../sections";
import { bottom, drawSection, drawSheet, pageData, siteCss, top } from "../page";
import { RUNTIME } from "../runtime";
import type { Ctx } from "../core";
import type { Section, Site } from "../types";
import { isArabic, say } from "../words";
import { esc, itemSlug, onColour, phoneDigits, plain, postSlug, rich } from "../util";
import { favicon, finished, folderName, fonts, schema, sheets, Shots, trackers, type Progress } from "./shared";
import { BLOCK_JS, FUNCTIONS_PHP } from "./wp-files";
import { file, zip, type Entry } from "./zip";

const block = (html: string) => `<!-- wp:site/section -->\n${html}\n<!-- /wp:site/section -->`;

const attrs = (data: object) => JSON.stringify(data).replace(/--/g, "\\u002d\\u002d").replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");

export async function wordpressEntries(site0: Site, uploads: Map<string, Blob>, step: Progress): Promise<{ files: Entry[]; missing: number; folder: string }> {
  const site = finished(site0);
  const folder = folderName(site);
  const shots = new Shots(uploads, "{{theme}}/images/");
  const ctx = (page: string): Ctx => ({ site, mode: "wp", page, img: shots.img, at: "" });
  const none = { sections: [] as Section[] };

  const news = (s: Section) => `<!-- wp:site/news ${attrs({ title: rich(s.d.title), text: rich(s.d.text), limit: Number(s.d.limit) || 0, bg: s.bg ?? "plain", anchor: s.id })} /-->`;

  const contents = sheets(site)
    .filter((x) => x.kind !== "post")
    .map(({ slug, kind, id }, order) => {
      const sheet = drawSheet(site, slug, "wp", shots.img)!;
      const page = kind === "page" ? site.pages.find((p) => p.id === id)! : none;
      const item = kind === "item" ? site.items.find((x) => x.id === id) : undefined;
      const main = sheet.body.slice(sheet.body.indexOf('<main id="main">') + 16, sheet.body.lastIndexOf("</main>"));
      const content = kind === "page" ? page.sections.map((s, i) => (s.type === "news" ? news(s) : block(drawSection(ctx(slug), s, page.sections[i + 1])))).join("\n\n") : main.split(/(?=<section class="s bg-tint">)/).map(block).join("\n\n");
      return {
        slug: slug === "home" ? "home" : slug,
        title: kind === "page" ? plain((page as { name?: string }).name) : plain(item?.name),
        seo: sheet.title,
        about: sheet.about,
        menu: kind === "page" && !!(page as { menu?: boolean }).menu,
        foot: kind === "page" && (!!(page as { menu?: boolean }).menu || slug === "home"),
        order,
        inner: / pg-in\b/.test(` ${sheet.bodyClass}`),
        schema: schema(site, sheet, (x) => `{{to:${x}}}`, (i) => shots.img(i, 1100)),
        content,
      };
    });

  const posts = site.posts.map((p) => ({
    slug: postSlug(site, p.id),
    title: plain(p.title),
    date: `${p.date} 09:00:00`,
    excerpt: plain(p.short),
    image: shots.img(p.img, 1500).replace("{{theme}}/", ""),
    alt: p.img?.alt ?? "",
    content: rich(p.body).split(/(?:<br>\s*){2,}/).filter((x) => plain(x)).map((x) => `<!-- wp:paragraph -->\n<p>${x}</p>\n<!-- /wp:paragraph -->`).join("\n\n"),
  }));

  const { biz } = site;
  const details = {
    id: site.id,
    name: plain(biz.name),
    line: plain(biz.line),
    phone: biz.phone,
    phoneDigits: phoneDigits(biz.phone),
    wa: biz.wa || biz.phone,
    waDigits: phoneDigits(biz.wa || biz.phone),
    email: biz.email,
    address: biz.address,
    classes: `k-${site.theme.card} bar-${site.theme.bar} e-${site.theme.edge}${site.fx.bar ? " has-dock" : ""}`,
    colour: site.theme.ground,
    article: site.lang === "hi" ? "और पढ़ें" : say(site, "All articles"),
    many: plain(site.words.many),
    items: site.items.map((x) => ({ id: x.id, name: plain(x.name), price: x.price ?? "", slug: itemSlug(site, x.id) })),
    palette: [site.theme.accent, site.theme.second, site.theme.dark, site.theme.tint],
    made: niceDate(new Date().toISOString().slice(0, 10)),
  };

  const c = ctx("");
  const style = `/*
Theme Name: ${plain(biz.name).replace(/[*/]/g, "")}
Theme URI: https://www.sidpin.digital/website-builder
Author: Sidpin Digital
Author URI: https://www.sidpin.digital
Description: The website of ${plain(biz.name).replace(/[*/]/g, "")}. Click any text or photo in the page editor to change it.
Version: 1.0
Requires at least: 6.4
Requires PHP: 7.4
License: GNU General Public License v2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
Text Domain: ${folder}
*/
`;
  const files: Entry[] = [
    file("style.css", style),
    file("site.css", `${siteCss(site, "fonts/").join("\n")}\n.wp-block-site-section{margin:0!important;max-width:none!important}.po .body figure{margin:28px 0}.po .body img{max-width:100%;height:auto;border-radius:var(--rs)}.po .body h2,.po .body h3{margin:1.4em 0 .5em}`),
    file("site.js", RUNTIME),
    file("block.js", BLOCK_JS),
    file("functions.php", isArabic(site) ? FUNCTIONS_PHP.replace(">Home</a>", `>${say(site, "Home")}</a>`).replace("/^Your name:", `/^${say(site, "Your name")}:`) : FUNCTIONS_PHP),
    file("header.php", `<?php\n/** The top of every page. The parts folder holds its HTML. */\n?><!DOCTYPE html>\n<html ${isArabic(site) ? 'lang="ar" dir="rtl"' : "<?php language_attributes(); ?>"}>\n<head>\n<meta charset="<?php bloginfo( 'charset' ); ?>">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<?php wp_head(); ?>\n</head>\n<body <?php body_class(); ?>>\n<?php wp_body_open(); ?>\n<?php sidpin_site_part( 'top' ); ?>\n`),
    file("footer.php", `<?php\n/** The bottom of every page, with the booking window and the phone bar. */\nsidpin_site_part( 'bottom' );\nwp_footer();\n?>\n</body>\n</html>\n`),
    file("page.php", `<?php\nget_header();\necho '<main id="main">';\nwhile ( have_posts() ) {\n\tthe_post();\n\tthe_content();\n}\necho '</main>';\nget_footer();\n`),
    file("front-page.php", `<?php\nrequire __DIR__ . '/page.php';\n`),
    file("single.php", `<?php\nget_header();\nwhile ( have_posts() ) {\n\tthe_post();\n\t?>\n<main id="main"><article class="s po bg-plain"><div class="w">\n<h1 class="h1 s2"><?php the_title(); ?></h1>\n<p class="meta"><span><?php echo esc_html( get_the_date( 'j F Y' ) ); ?></span></p>\n<?php the_post_thumbnail( 'large', array( 'class' => 'p' ) ); ?>\n<div class="body"><?php the_content(); ?></div>\n</div></article></main>\n\t<?php\n}\nget_footer();\n`),
    file("index.php", `<?php\nget_header();\n?>\n<main id="main"><section class="s bg-plain"><div class="w"><div class="hd"><div><h1 class="h2"><?php echo esc_html( is_search() ? '${say(site, "Search")}: ' . get_search_query() : ( is_archive() ? wp_strip_all_tags( get_the_archive_title() ) : '${say(site, "News")}' ) ); ?></h1></div></div>\n<div class="g g3 il"><?php\nwhile ( have_posts() ) {\n\tthe_post();\n\tsidpin_site_card();\n}\n?></div>\n<?php the_posts_pagination(); ?></div></section></main>\n<?php\nget_footer();\n`),
    file("404.php", `<?php\nget_header();\n?>\n<main id="main"><section class="s bg-plain"><div class="w"><h1 class="h1 s2">${say(site, "This page moved")}</h1><p class="lead">${say(site, "Go to the first page and look from there.")}</p><div class="bs"><a class="b b1" href="<?php echo esc_url( home_url( '/' ) ); ?>">${say(site, "First page")}</a></div></div></section></main>\n<?php\nget_footer();\n`),
    file("parts/top.html", top(c, "")),
    file("parts/bottom.html", `${bottom(c)}\n<script id="site-data" type="application/json">${pageData(c)}</script>`),
    file("parts/trackers.html", trackers(site)),
    file("parts/details.json", JSON.stringify(details)),
    file("parts/content.json", JSON.stringify({ pages: contents, posts })),
    { ...favicon(site, onColour(site.theme.accent)) },
    file("README.txt", guide(site)),
  ];
  files.push(...(await fonts(site, "fonts/")));
  const photos = await shots.files("images/", step);
  files.push(...photos.files);
  const cover = await screenshot(site).catch(() => null);
  if (cover) files.push({ path: "screenshot.png", data: cover });
  return { files, missing: photos.missing, folder };
}

/** The picture WordPress shows in its list of themes. */
async function screenshot(site: Site) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 900;
  const g = canvas.getContext("2d")!;
  const t = site.theme;
  g.fillStyle = t.dark;
  g.fillRect(0, 0, 1200, 900);
  g.fillStyle = t.accent;
  g.fillRect(0, 780, 1200, 120);
  g.fillStyle = onColour(t.dark);
  let size = 120;
  const name = plain(site.biz.name);
  do g.font = `700 ${(size -= 4)}px system-ui, sans-serif`;
  while (g.measureText(name).width > 1040 && size > 40);
  g.fillText(name, 80, 440);
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/png"));
  return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
}

const guide = (site: Site) => `${plain(site.biz.name)}: WordPress theme

Put it online
1. In WordPress, open Appearance, Themes, Add New Theme, Upload Theme. Choose this ZIP as it is, without unpacking it.
2. Click Activate. A page called Website setup opens.
3. Click "Set up my website". It creates the pages, the menu and the articles, and makes Home the first page.

Change something
Text and photos: open Pages, choose a page and click on the text or the photo.
Phone, WhatsApp, email, address and all prices: Appearance, Website details. They change everywhere at once.
Menu: Appearance, Menus.
Articles: Posts. New articles appear on the website by themselves.
Messages from the forms: Enquiries. Each one also comes to the email address of the website's administrator.

Works with
WordPress 6.4 or newer and PHP 7.4 or newer. SEO plugins such as Yoast or Rank Math can take over the titles.

Sidpin Digital, +91 74538 69244, https://www.sidpin.digital
`;

export async function wordpressZip(site: Site, uploads: Map<string, Blob>, step: Progress) {
  const { files, missing, folder } = await wordpressEntries(site, uploads, step);
  return { blob: zip(files, folder), name: `${folder}-wordpress-theme.zip`, missing };
}

export { esc };
