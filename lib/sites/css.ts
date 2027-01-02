/** The look of every ready-made website. Colours, letters and corners come from the theme. */

import { ARABIC_FONT, fontCss, fontOf } from "./fonts";
import type { Site, Theme } from "./types";
import { isArabic } from "./words";
import { contrast, mix, onColour, readable } from "./util";

/** Dark letters for bright colours, also when the theme itself is dark. */
const deep = (t: Theme) => (contrast(t.ink, "#ffffff") > 7 ? t.ink : "#101114");

const ground = (name: string, bg: string, fg: string, t: Theme, dark = false) => {
  const on = onColour(t.accent, deep(t));
  const clash = contrast(t.accent, bg) < 1.35;
  const main = clash ? fg : t.accent;
  return `.bg-${name}{--bg:${bg};--fg:${fg};--mut:${mix(fg, bg, dark ? 0.24 : 0.3)};--ln:${mix(fg, bg, dark ? 0.76 : 0.85)};--card:${dark ? mix(bg, "#ffffff", 0.07) : name === "tint" || contrast(bg, "#ffffff") > 1.06 ? "#ffffff" : mix(bg, fg, 0.04)};--link:${readable(t.accent, bg)};--b:${main};--bt:${clash ? onColour(fg, bg) : on}}`;
};

export function themeCss(t: Theme, fontBase: string) {
  const f = fontOf(t.font);
  const darkGround = contrast(t.ground, "#ffffff") > 4;
  return `${fontCss(t.font, fontBase)}
:root{--head:"${f.head}","Rupee",system-ui,sans-serif;--text:"${f.body}","Rupee",system-ui,sans-serif;--hw:${f.weight};--hs:${f.track};--hu:${f.upper ? "uppercase" : "none"};--k:${f.scale};--hl:${f.lead};--ws:${f.wide ?? "100%"};--r:${t.radius}px;--rs:${Math.round(t.radius * 0.55)}px;--rb:${t.btn === "pill" ? 99 : t.btn === "soft" ? Math.min(14, Math.max(6, t.radius)) : 0}px;--accent:${t.accent};--on:${onColour(t.accent, deep(t))};--second:${t.second};--ons:${onColour(t.second, deep(t))};--dark:${t.dark};--ink:${t.ink};--ground:${t.ground}}
${ground("plain", t.ground, t.ink, t, darkGround)}
${ground("tint", t.tint, t.ink, t, darkGround)}
${ground("dark", t.dark, onColour(t.dark, deep(t)), t, true)}
${ground("accent", t.accent, onColour(t.accent, deep(t)), t, onColour(t.accent, deep(t)) === "#ffffff")}`;
}

/**
 * The same look for a website that reads from right to left. Left and right change places in every rule.
 * Arabic letters join and have marks above and below, so they get no letter spacing and taller lines.
 */
function mirror(css: string) {
  const parts = (value: string) => value.match(/(?:[^\s(]|\((?:[^()]|\([^()]*\))*\))+/g) ?? [];
  return css.replace(/([;{]\s*)([a-z-]+):([^;{}]+)/g, (_, start: string, name0: string, value0: string) => {
    let [name, value] = [name0, value0];
    const swap = (text: string) => text.replace(/left|right/g, (side) => (side === "left" ? "right" : "left"));
    if (/left|right/.test(name) && value !== "50%") name = swap(name);
    if (name === "text-align" || name === "transform-origin") value = swap(value);
    if (["margin", "padding", "inset"].includes(name)) {
      const [top, right, bottom, left, ...rest] = parts(value);
      if (left && !left.startsWith("!")) value = [top, left, bottom, right, ...rest].join(" ");
    }
    if (name === "letter-spacing") value = "0";
    if (name === "line-height" && Number(value) > 0.9 && Number(value) < 1.25) value = "1.3";
    return `${start}${name}:${value.replace(/\(90deg/g, "(270deg")}`;
  });
}

const ARABIC_CSS = `
.rb .ic,.back .ic,.b.t span+.ic,#light .l .ic,#light .r .ic{scale:-1 1}
@keyframes run{to{translate:100% 0}}
.f input[type=tel]{direction:ltr;text-align:right}
.h1,.h2,.big .bw{text-transform:none}
`;

/** All styles of a website, in one text. `base` is the folder with its fonts. */
export function siteCss(site: Site, base: string, tidy: (css: string) => string = (css) => css) {
  const css = tidy(CSS);
  if (!isArabic(site)) return [themeCss(site.theme, base), css];
  const theme = themeCss(site.theme, base).replace(/"Rupee",system-ui/g, `"Rupee","${ARABIC_FONT}",system-ui`).replace(/--hs:[^;]+/, "--hs:0").replace(/--hl:[^;]+/, "--hl:1.28");
  return [`${fontCss("arabic", base)}\n${theme}`, `${mirror(css)}${ARABIC_CSS}`];
}

export const CSS = `
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:90px}
body{margin:0;font-family:var(--text);font-size:17px;line-height:1.6;color:var(--ink);background:var(--ground);-webkit-font-smoothing:antialiased;overflow-x:clip}
h1,h2,h3,h4,p,ul,ol,dl,dd,figure,blockquote,fieldset{margin:0;padding:0;border:0}
ul,ol{list-style:none}
a{color:inherit;text-decoration:none}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer;background:none;border:0;padding:0}
img,svg,iframe{display:block;max-width:100%}
.ic{flex:none}
.p{width:100%;height:100%;object-fit:cover;background:color-mix(in srgb,var(--fg,#777) 12%,transparent)}
[hidden]{display:none!important}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
:focus-visible{outline:3px solid var(--link,var(--accent));outline-offset:3px;border-radius:4px}
.w{width:min(100% - 40px,1240px);margin-inline:auto;position:relative}
.s{position:relative;padding-block:clamp(60px,8vw,116px);background:var(--bg);color:var(--fg);overflow:clip}
.gap-s{padding-block:clamp(30px,4vw,54px)}
.gap-l{padding-block:clamp(84px,12vw,176px)}
.s:has(>.edge){padding-bottom:calc(clamp(60px,8vw,116px) + clamp(20px,4vw,60px))}
.gap-s:has(>.edge){padding-bottom:calc(clamp(30px,4vw,54px) + clamp(26px,5vw,76px))}
.e-scallop .gap-s:has(>.edge){padding-bottom:calc(clamp(30px,4vw,54px) + 24px)}
.bg-plain+.bg-plain:not(.gap-s),.bg-tint+.bg-tint,.bg-dark+.bg-dark:not(.hero){padding-top:0}
.hero.v-seam+.s{padding-top:clamp(60px,8vw,116px)!important}
.h1,.h2{font-family:var(--head);font-weight:var(--hw);letter-spacing:var(--hs);text-transform:var(--hu);line-height:var(--hl);font-stretch:var(--ws);text-wrap:balance}
.h1{font-size:calc(clamp(40px,6.4vw,88px)*var(--k))}
.h1.s2{font-size:calc(clamp(34px,4.6vw,62px)*var(--k))}
.h2{font-size:calc(clamp(31px,4.3vw,56px)*var(--k))}
.h3,.card h3,.dish-r h4{font-family:var(--text);font-weight:650;font-size:clamp(19px,1.6vw,22px);line-height:1.28;letter-spacing:-.012em}
.lead{font-size:clamp(17px,1.5vw,20px);line-height:1.55;color:var(--mut);max-width:60ch;text-wrap:pretty}
.h1+.lead,.h2+.lead{margin-top:16px}
.sm,.meta,.tiny,.hint{font-size:16px;line-height:1.5;color:var(--mut)}
.tiny,.hint{font-size:15px}
.stt{font-weight:650;line-height:1.35}
.kick{font-weight:650;font-size:17px;margin-bottom:14px;color:var(--link)}
.body{max-width:66ch;color:var(--mut);display:grid;gap:14px}
.hd{display:flex;align-items:end;justify-content:space-between;gap:24px;flex-wrap:wrap;margin-bottom:clamp(26px,3.6vw,48px)}
.b{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:12px 26px;border-radius:var(--rb);font-weight:650;font-size:17px;line-height:1.2;text-align:center;transition:transform .18s,background-color .18s,box-shadow .18s;cursor:pointer}
.b1{background:var(--b);color:var(--bt)}
.b1:hover{background:color-mix(in srgb,var(--b) 88%,var(--fg))}
.b2{box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--fg) 38%,transparent)}
.b2:hover{box-shadow:inset 0 0 0 2px var(--fg)}
.b:active{transform:scale(.97)}
.b.t{min-height:44px;padding:0;color:var(--link);box-shadow:none}
.b.t:hover{text-decoration:underline;text-underline-offset:5px}
.b.mini{min-height:44px;padding:8px 18px;font-size:16px}
.bs{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.bs:empty{display:none}
/* top */
.note{background:var(--dark);color:#fff;font-size:16px;line-height:1.4;text-align:center;padding:11px 48px;position:relative;z-index:32}
.bar-over .note{background:var(--accent);color:var(--on)}
.note a{text-decoration:underline;text-underline-offset:4px;font-weight:600}
.note button{position:absolute;right:6px;top:50%;translate:0 -50%;width:44px;height:44px;display:grid;place-items:center}
.top{position:sticky;top:0;z-index:30;background:var(--bg);color:var(--fg);transition:background-color .25s,color .25s,box-shadow .25s}
.top .w{display:flex;align-items:center;gap:26px;min-height:76px}
.logo{display:flex;align-items:center;gap:12px;font-family:var(--head);font-weight:var(--hw);letter-spacing:var(--hs);font-stretch:var(--ws);text-transform:var(--hu);font-size:calc(25px*var(--k));line-height:1.05;margin-right:auto;min-height:44px}
.logo img{height:52px;width:auto;object-fit:contain;background:none}
.nav{display:flex;gap:clamp(16px,2vw,30px);font-weight:550}
.nav a{min-height:44px;display:inline-flex;align-items:center;position:relative}
.nav a::after{content:"";position:absolute;inset:auto 0 8px;height:2px;background:currentColor;scale:0 1;transform-origin:left;transition:scale .22s}
.nav a:hover::after,.nav a[aria-current]::after{scale:1 1}
.tr{display:flex;align-items:center;gap:10px}
.ibt{width:48px;height:48px;display:grid;place-items:center;border-radius:99px;position:relative}
.ibt i{position:absolute;top:3px;right:1px;min-width:21px;height:21px;padding:0 5px;border-radius:99px;background:var(--accent);color:var(--on);font:700 13px/21px var(--text);text-align:center}
.burger{display:none}
.bar-float .top{background:none;top:14px;margin:14px 0 -92px}
.bar-float .top .w{background:var(--bg);border-radius:calc(var(--rb) + 8px);padding:0 14px 0 24px;box-shadow:0 14px 40px -18px rgb(0 0 0/.4)}
.bar-over .top{background:transparent;color:#fff;margin-bottom:-76px;--fg:#fff}
.bar-over .top.on{background:var(--bg);color:var(--ink);--fg:var(--ink);box-shadow:0 1px 0 var(--ln)}
.bar-over.pg-in .top{background:var(--bg);color:var(--ink);--fg:var(--ink);margin-bottom:0}
.bar-solid .top.on{box-shadow:0 1px 0 var(--ln)}
.bar-float.pg-in main>.s:first-child{padding-top:150px}
.sheet{position:fixed;inset:0;z-index:40;background:var(--dark);color:#fff;overflow:auto;padding:18px 20px 120px;display:flex;flex-direction:column}
.sheet>button{align-self:flex-end}
.sheet nav{display:grid;margin-block:auto;padding-block:24px}
.sheet nav a{font-family:var(--head);font-weight:var(--hw);text-transform:var(--hu);font-stretch:var(--ws);font-size:calc(38px*var(--k));line-height:1.1;padding:12px 0}
/* first screens */
.bgp{position:absolute;inset:0;z-index:0}
.bgp::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgb(0 0 0/.5),rgb(0 0 0/.08) 30%,rgb(0 0 0/.16) 45%,rgb(0 0 0/.76))}
.hero{padding-block:clamp(34px,5vw,72px) clamp(52px,7vw,96px)}
.hero.v-photo{min-height:min(92svh,900px);display:flex;flex-direction:column;justify-content:flex-end;color:#fff;--fg:#fff;--mut:rgb(255 255 255/.9);--link:#fff;--ln:rgb(255 255 255/.35);background:var(--dark);padding-top:190px}
.hero.v-photo .w{z-index:1;margin-inline:auto}
.hero.v-photo .h1{max-width:14ch}
.hero .ht{position:relative;z-index:2}
.hf,.nf{display:flex;flex-wrap:wrap;gap:20px 42px;margin-top:34px}
.hf dt,.nf dt{font-family:var(--head);font-weight:var(--hw);font-stretch:var(--ws);font-size:calc(34px*var(--k));line-height:1.05}
.hf dd,.nf dd{font-size:16px;color:var(--mut);max-width:20ch;margin-top:4px;line-height:1.4}
.fw{margin-top:clamp(28px,4vw,48px);z-index:3}
.find{display:grid;grid-template-columns:repeat(3,1fr) auto;gap:0;background:#fff;color:#14181f;--fg:#14181f;--mut:#4b5260;--ln:#d9dde4;--link:#14181f;--b:var(--accent);--bt:var(--on);border-radius:calc(var(--r) + 4px);padding:10px;box-shadow:0 26px 60px -28px rgb(0 0 0/.6)}
.find .f{padding:8px 18px;border-right:1px solid var(--ln);gap:0}
.find .f:nth-of-type(3){border:0}
.find .f>span{font-size:15px;color:var(--mut);font-weight:500}
.find .f input,.find .f select{border:0;padding:0;min-height:36px;background:none;font-weight:600;font-size:17px;box-shadow:none;border-radius:0;outline-offset:6px}
.find .b{min-height:64px;border-radius:var(--r)}
.find .er{grid-column:1/-1;padding:8px 18px}
.hero.v-split>.w:first-child,.hero.v-seam>.w,.hero.v-arch>.w:first-child,.hero.v-poster>.w{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(28px,5vw,76px);align-items:center}
.sp{position:relative}
.spp{aspect-ratio:5/5.4;border-radius:var(--r);overflow:hidden}
.e-arch .spp{border-radius:999px 999px var(--r) var(--r)}
.fl{position:absolute;left:-26px;bottom:34px;background:#fff;color:#14181f;--mut:#4b5260;border-radius:var(--r);padding:16px 22px 16px 18px;display:flex;gap:14px;align-items:center;max-width:300px;box-shadow:0 22px 50px -22px rgb(0 0 0/.5)}
.fl .ic{color:var(--accent)}
.flt{font-weight:650;line-height:1.3}
.ar{display:grid;grid-template-columns:1.25fr 1fr;gap:16px;align-items:end;height:clamp(400px,42vw,560px)}
.ar .p{border-radius:999px 999px var(--rs) var(--rs)}
.ar .p:first-child{grid-row:1/3;height:100%}
.ar .a0{height:100%;border-radius:var(--rs) var(--rs) 999px 999px}
.ar .a1{height:100%}
.ar:not(:has(.a0)){grid-template-columns:1fr}
.hero.v-poster{padding-top:0;padding-bottom:0}
.hero.v-poster .w{padding-block:clamp(24px,4vw,56px) clamp(40px,5vw,70px)}
.awn{height:54px;background:repeating-linear-gradient(90deg,var(--accent) 0 44px,#fff 44px 88px);-webkit-mask:radial-gradient(22px at 50% 26px,#000 98%,#0000) 0 0/44px 100%,linear-gradient(#000 0 0) 0 0/100% 26px no-repeat;mask:radial-gradient(22px at 50% 26px,#000 98%,#0000) 0 0/44px 100%,linear-gradient(#000 0 0) 0 0/100% 26px no-repeat;margin-bottom:8px}
.dish{position:relative;aspect-ratio:1;max-width:560px;width:100%;justify-self:center}
.dish .p{border-radius:50%}
.bdg{position:absolute;right:0;top:4%;width:128px;height:128px;border-radius:50%;background:var(--second);color:var(--ons);display:grid;place-items:center;text-align:center;font-family:var(--head);font-size:22px;line-height:1.05;rotate:10deg;padding:12px}
.run{display:flex;background:var(--accent);color:var(--on);font-family:var(--head);font-size:clamp(20px,2.4vw,30px);line-height:1;padding:17px 0;overflow:hidden;white-space:nowrap}
.run p{flex:none;padding-right:1.2em;animation:run 26s linear infinite}
@keyframes run{to{translate:-100% 0}}
.hero.v-round{padding-top:clamp(20px,3vw,44px)}
.hero.v-round .w{display:grid;justify-items:center;text-align:center}
.sun{width:min(74vw,460px);aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 0 0 14px color-mix(in srgb,var(--second) 26%,transparent),0 0 0 44px color-mix(in srgb,var(--second) 13%,transparent),0 0 0 92px color-mix(in srgb,var(--second) 7%,transparent);margin-top:60px}
.hero.v-round .ht{margin-top:-40px;max-width:900px}
.hero.v-round .h1{text-shadow:0 0 34px var(--bg),0 0 14px var(--bg),0 0 60px var(--bg)}
.hero.v-round .lead{margin-inline:auto}
.hero.v-round .bs,.hero.v-round .hf{justify-content:center}
.hero.v-type{min-height:min(94svh,860px);display:grid;align-items:end;padding-top:100px}
.big{position:absolute;inset:88px 0 auto;text-align:center;color:var(--accent);line-height:.8;pointer-events:none}
.big .bw{font-family:var(--head);font-weight:900;font-stretch:125%;text-transform:uppercase;letter-spacing:-.05em;font-size:min(calc(112vw/var(--n,6)),380px,34svh);white-space:nowrap;pointer-events:auto}
.cut{position:absolute;inset:0;mix-blend-mode:lighten;-webkit-mask:linear-gradient(#000 62%,#0000 97%);mask:linear-gradient(#000 62%,#0000 97%)}
.cut .p{background:none}
.hero.v-type .w{padding-top:calc(min(calc(112vw/var(--n,6)),380px,34svh)*.86);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:30px;z-index:2}
.hero.v-type .ht{max-width:640px}
.hero.v-type .h1{font-size:calc(clamp(34px,4.6vw,62px)*var(--k))}
.hero.v-type .lead{color:rgb(255 255 255/.88)}
.hero.v-seam{padding-block:0}
.hero.v-seam>.w{align-items:end;min-height:min(80svh,740px)}
.hero.v-seam .ht{align-self:center;padding-block:clamp(40px,6vw,90px)}
.sm-ph{align-self:stretch;position:relative;min-height:380px}
.sm-ph .p{position:absolute;inset:0 -12vw 0 0;width:calc(100% + 12vw);max-width:none;background:none;-webkit-mask:linear-gradient(90deg,#0000,#000 16%);mask:linear-gradient(90deg,#0000,#000 16%)}
/* edges between coloured sections */
.edge{position:absolute;left:0;right:0;bottom:-1px;height:clamp(26px,5vw,76px);z-index:2;pointer-events:none;color:var(--next)}
.edge svg{width:100%;height:100%}
/* lists */
.g{display:grid;gap:clamp(18px,2.2vw,30px)}
.g2{grid-template-columns:repeat(2,1fr)}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}
.card{display:flex;flex-direction:column;border-radius:var(--r);overflow:hidden;background:var(--card);transition:transform .25s,box-shadow .25s;position:relative}
.k-line .card{background:none;box-shadow:inset 0 0 0 1.5px var(--ln)}
.k-shadow .card{background:#fff;color:#14181f;--fg:#14181f;--mut:#4b5260;--ln:#e2e5ea;box-shadow:0 18px 44px -30px rgb(0 0 0/.5)}
.k-shadow .bg-dark .card,.k-shadow .bg-accent .card{--link:#14181f}
.card .ph,.g .ph{display:block;aspect-ratio:4/3;overflow:hidden;position:relative}
.card .p,.tile .p,.gb .p{transition:scale .6s cubic-bezier(.2,.7,.2,1)}
.card:hover .p,.tile:hover .p,.gb:hover .p{scale:1.045}
.cb{padding:20px 22px 22px;display:flex;flex-direction:column;gap:8px;flex:1}
.k-line .cb,.k-flat .cb{padding-inline:20px}
.card h3 a::after{content:"";position:absolute;inset:0}
.card h3 a{display:inline-flex;gap:9px;align-items:baseline}
.meta{display:flex;flex-wrap:wrap;gap:4px 16px;font-weight:550}
.meta span+span{position:relative;padding-left:16px}
.meta span+span::before{content:"";position:absolute;left:0;top:.55em;width:5px;height:5px;border-radius:50%;background:currentColor;opacity:.5}
.cf{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:auto;padding-top:12px}
.cf .b{position:relative;z-index:1}
.pr{font-weight:700;font-size:21px;letter-spacing:-.02em}
s{color:var(--mut);margin-left:7px;font-size:16px}
small{font-size:15px;color:var(--mut)}
.tag{position:absolute;left:14px;top:14px;background:var(--second);color:var(--ons);border-radius:var(--rb);padding:6px 13px;font-weight:650;font-size:15px;line-height:1.3}
.tag.in{position:static;display:inline-block;margin-bottom:14px}
.tag.off{left:auto;right:14px;background:#111;color:#fff}
.gone .p{filter:grayscale(1) opacity(.65)}
.rows{display:grid;gap:18px}
.rows .card{flex-direction:row}
.rows .card .ph{width:34%;flex:none;aspect-ratio:16/10}
.rows .cb{justify-content:center}
.rail{position:relative}
.rt{display:grid;grid-auto-flow:column;grid-auto-columns:min(82%,364px);gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 18px;scrollbar-width:thin}
.rt>*{scroll-snap-align:start}
.rb{position:absolute;top:36%;width:52px;height:52px;border-radius:50%;background:#fff;color:#14181f;display:grid;place-items:center;box-shadow:0 10px 26px -10px rgb(0 0 0/.55);z-index:2}
.rb.l{left:-20px}.rb.r{right:-20px}
.rb[disabled]{opacity:0;pointer-events:none}
.chips{display:flex;flex-wrap:wrap;gap:9px}
.chip{min-height:46px;padding:9px 19px;border-radius:var(--rb);box-shadow:inset 0 0 0 1.5px var(--ln);font-weight:600;font-size:16px;transition:background-color .15s}
.chip[aria-pressed=true],.chip[aria-selected=true]{background:var(--fg);color:var(--bg);box-shadow:none}
.tools{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:center;margin-bottom:28px}
.tl{display:flex;gap:10px}
.sr{display:flex;align-items:center;gap:9px;box-shadow:inset 0 0 0 1.5px var(--ln);border-radius:var(--rs);padding-inline:14px}
.sr input{border:0;background:none;min-height:48px;width:150px;outline:0}
.sr:focus-within{box-shadow:inset 0 0 0 2px var(--link)}
.tl select{min-height:48px;border:0;border-radius:var(--rs);box-shadow:inset 0 0 0 1.5px var(--ln);background:var(--bg);padding:0 12px}
.none{padding:34px 0;font-size:18px}
.st{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:22px 30px}
.st li{display:flex;gap:14px}
.st .ic{color:var(--link);margin-top:1px}
.cl{height:100%;display:grid;gap:18px;align-content:start}
.cs .ph{border-radius:var(--r)}
.v-icons .cl{padding:26px 24px 28px;border-radius:var(--r);background:var(--card)}
.k-line .v-icons .cl{background:none;box-shadow:inset 0 0 0 1.5px var(--ln)}
.ib{width:54px;height:54px;border-radius:var(--rs);background:var(--accent);color:var(--on);display:grid;place-items:center}
.cs .h3+.sm,.sp-l .h3+.sm,.pe .role+.sm{margin-top:6px}
.no{font-family:var(--head);font-weight:var(--hw);font-stretch:var(--ws);font-size:calc(56px*var(--k));line-height:.95;color:var(--link)}
.v-rows .cs{grid-template-columns:1fr;gap:0}
.v-rows .cl{grid-template-columns:60px 1fr;padding:22px 0;border-top:1.5px solid var(--ln);gap:20px}
.tiles{display:grid;gap:14px}
.tile{display:block;position:relative;overflow:hidden;border-radius:var(--r);height:100%;color:#fff}
.tile::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgb(0 0 0/.02) 40%,rgb(0 0 0/.72))}
.tt{position:absolute;inset:auto 20px 18px;z-index:1;display:grid;gap:2px}
.tt b{font-family:var(--head);font-weight:var(--hw);font-stretch:var(--ws);text-transform:var(--hu);font-size:calc(27px*var(--k));line-height:1.08}
.tt span{font-size:16px}
.mosaic{grid-template-columns:repeat(12,1fr);grid-auto-rows:clamp(180px,19vw,270px)}
.mosaic li{grid-column:span 4}
.mosaic li:nth-child(5n+1){grid-column:span 7}.mosaic li:nth-child(5n+2){grid-column:span 5}
.mosaic.n4 li:nth-child(n+3){grid-column:span 6}
.mosaic.n6 li:nth-child(6){grid-column:span 12}
.mosaic.n3 li:nth-child(3){grid-column:span 12}
.tiles.rail{grid-auto-flow:column;grid-auto-columns:min(66%,270px);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:16px;scrollbar-width:thin}
.tiles.rail li{aspect-ratio:3/4;scroll-snap-align:start}
.tiles.round{grid-template-columns:repeat(auto-fit,minmax(140px,1fr))}
.round .tile{border-radius:0;overflow:visible;color:inherit;text-align:center}
.round .tile::after{display:none}
.round .tile .p{aspect-ratio:1;height:auto;border-radius:50%}
.round .tt{position:static;margin-top:14px}.round .tt b{font-family:var(--text);font-size:19px;font-weight:650;text-transform:none;font-stretch:100%}
/* menu */
.mt{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;align-items:center;margin-bottom:22px}
.sw{display:flex;align-items:center;gap:10px;min-height:44px;font-weight:600;cursor:pointer}
.sw input{width:22px;height:22px;accent-color:#15803d}
.dl{display:grid;grid-template-columns:1fr 1fr;gap:0 clamp(28px,5vw,72px)}
.dish-r{display:flex;gap:16px;align-items:center;padding:17px 0;border-bottom:1.5px dashed var(--ln)}
.dph{width:88px;height:88px;border-radius:var(--rs);overflow:hidden;flex:none}
.dt{flex:1}
.dish-r h4{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;font-size:19px}
.dish-r em{font-style:normal;font-size:15px;color:var(--link);font-weight:650}
.dp{display:grid;justify-items:end;gap:7px}
.dp .pr{font-size:19px}
.veg{width:15px;height:15px;border:1.8px solid #15803d;border-radius:3px;display:inline-block;position:relative;flex:none;translate:0 1px;background:#fff}
.veg::after{content:"";position:absolute;inset:2.4px;border-radius:50%;background:#15803d}
.veg.non{border-color:#b91c1c}.veg.non::after{background:#b91c1c}
/* timetable */
.tl-l{margin-top:16px}
.tl-l li{display:grid;grid-template-columns:130px 1fr 90px auto;gap:18px;align-items:center;padding:18px 0;border-bottom:1.5px solid var(--ln)}
.tm{font-weight:700;font-size:19px;color:var(--link);font-variant-numeric:tabular-nums}
.ln{color:var(--mut);font-size:16px}
/* plans */
.seg{display:inline-flex;flex-wrap:wrap;gap:4px;padding:5px;border-radius:calc(var(--rb) + 4px);background:color-mix(in srgb,var(--fg) 9%,transparent);margin-bottom:28px}
.seg button{min-height:46px;padding:0 20px;border-radius:var(--rb);font-weight:600;font-size:16px}
.seg [aria-checked=true]{background:var(--fg);color:var(--bg)}
.pl{align-items:stretch}
.pl>li{border-radius:var(--r);padding:28px 26px;display:flex;flex-direction:column;gap:12px;background:var(--card)}
.k-line .pl>li:not(.hot){background:none;box-shadow:inset 0 0 0 1.5px var(--ln)}
.pl .hot{background:var(--dark);color:#fff;--fg:#fff;--mut:rgb(255 255 255/.84);--link:#fff;--b:var(--accent);--bt:var(--on)}
.bg-dark .pl .hot{background:var(--accent);color:var(--on);--fg:var(--on);--mut:var(--on);--link:var(--on);--b:var(--on);--bt:var(--accent)}
.pp b{font-family:var(--head);font-weight:var(--hw);font-stretch:var(--ws);font-size:calc(42px*var(--k));letter-spacing:var(--hs);line-height:1.1}
.gt{display:grid;gap:9px;margin-block:6px 16px}
.gt li{display:flex;gap:10px;font-size:16px;line-height:1.45}
.gt .ic{margin-top:3px;color:var(--link)}
.pl .b{margin-top:auto}
.pl~.tiny,.mn~.tiny,[data-plans]~.tiny{margin-top:20px}
/* steps */
.sp-l li{display:grid;gap:14px;align-content:start}
.sp-l .ph{border-radius:var(--r)}
.tline{display:grid;gap:0;margin-top:6px}
.tline li{display:grid;grid-template-columns:110px 1fr;gap:22px;padding:0 0 26px;position:relative}
.tline li>div{padding-left:26px;border-left:2px solid var(--ln);padding-bottom:4px;position:relative}
.tline li>div::before{content:"";position:absolute;left:-8px;top:7px;width:14px;height:14px;border-radius:50%;background:var(--b)}
.tline .tm{font-size:17px}
/* story */
.story>.w{display:grid;grid-template-columns:1fr 1fr;gap:clamp(30px,6vw,92px);align-items:center}
.sti{position:relative;aspect-ratio:5/5.2;border-radius:var(--r)}
.sti>.p:first-child{border-radius:var(--r)}
.e-arch .sti>.p:first-child{border-radius:999px 999px var(--r) var(--r)}
.sti .i2{position:absolute;width:44%;height:40%;right:-7%;bottom:-8%;border-radius:var(--rs);border:9px solid var(--bg);background:var(--tint)}
.v-right .sti{order:2}
.v-right .sti .i2{right:auto;left:-7%}
.stx .body{margin-top:18px}
.sign{margin-top:20px;font-weight:650}
.story.v-wide{color:#fff;--fg:#fff;--mut:rgb(255 255 255/.9);--link:#fff;background:var(--dark);min-height:640px;display:flex;align-items:end}
.story.v-wide>.w{display:block}.story.v-wide .stx{max-width:640px}
/* people */
.pe .ph{aspect-ratio:4/4.7;border-radius:var(--r);margin-bottom:16px}
.role{font-size:16px;color:var(--link);font-weight:600}
.qu li{padding:26px;border-radius:var(--r);background:var(--card);display:grid;gap:14px;align-content:start}
.k-line .qu li{background:none;box-shadow:inset 0 0 0 1.5px var(--ln)}
.qu blockquote{font-size:19px;line-height:1.5}
.stars{display:flex;gap:3px;color:var(--second)}
.bg-plain .stars,.bg-tint .stars{color:#d97706}
.stars path{fill:currentColor}
/* photos */
.gal{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.chips+.gal{margin-top:22px}
.gal li{aspect-ratio:1}
.gal.mix{grid-auto-rows:clamp(150px,17vw,230px)}
.gal.mix li{aspect-ratio:auto}
.gal.mix li:nth-child(7n+1){grid-column:span 2;grid-row:span 2}
.gal.mix li:nth-child(7n+4){grid-column:span 2}
.gb{display:block;width:100%;height:100%;overflow:hidden;border-radius:var(--rs)}
.vid{position:relative;aspect-ratio:16/9;border-radius:var(--r);overflow:hidden;background:#000}
.vid iframe{width:100%;height:100%;border:0}
.play{position:absolute;inset:0;margin:auto;width:96px;height:96px;border-radius:50%;background:var(--accent);color:var(--on);display:grid;place-items:center;transition:scale .2s}
.play:hover{scale:1.07}.play path{fill:currentColor}
.num{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:34px 24px}
.num dt{font-family:var(--head);font-weight:var(--hw);font-stretch:var(--ws);font-size:calc(clamp(42px,4.8vw,66px)*var(--k));line-height:1}
.num dd{margin-top:8px;color:var(--mut)}
.faq>.w{display:grid;grid-template-columns:1fr 1.5fr;gap:clamp(26px,5vw,80px);align-items:start}
.faq .b{margin-top:22px}
.fq details{border-bottom:1.5px solid var(--ln)}
.fq summary{display:flex;justify-content:space-between;gap:18px;align-items:center;padding:20px 0;font-weight:650;font-size:19px;line-height:1.35;cursor:pointer;list-style:none}
.fq summary::-webkit-details-marker{display:none}
.fq .ic{transition:rotate .2s}.fq [open] .ic{rotate:45deg}
.an{padding:0 40px 22px 0;color:var(--mut)}
.countdown>.w{display:flex;flex-wrap:wrap;gap:22px 40px;align-items:center;justify-content:space-between}
.cd{display:flex;gap:10px}
.cd span{min-width:74px;text-align:center;padding:11px 8px;border-radius:var(--rs);background:color-mix(in srgb,var(--fg) 11%,transparent)}
.cd b{display:block;font-family:var(--head);font-weight:var(--hw);font-size:32px;line-height:1.05;font-variant-numeric:tabular-nums}
.cd small{color:inherit}
/* forms */
.f{display:grid;gap:7px;align-content:start}
.f>span,legend{font-weight:600;font-size:16px}
.f input,.f select,.f textarea{width:100%;min-height:54px;padding:12px 15px;border-radius:var(--rs);border:1.5px solid color-mix(in srgb,var(--fg) 32%,transparent);background:var(--bg);font-size:17px}
.f input:focus,.f select:focus,.f textarea:focus{border-color:var(--link)}
.f [aria-invalid=true]{border-color:#c81e1e;box-shadow:0 0 0 1.5px #c81e1e}
.ct{display:flex;align-items:center;border:1.5px solid color-mix(in srgb,var(--fg) 32%,transparent);border-radius:var(--rs);min-height:54px}
.ct button{width:54px;height:51px;display:grid;place-items:center}
.ct input{border:0!important;text-align:center;padding:0!important;min-height:48px!important;font-weight:650;min-width:0;background:none}
.ask{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ask .wide{grid-column:1/-1}
.er{color:#c81e1e;font-weight:600;grid-column:1/-1}
.bg-dark .er{color:#ffb4a8}
.hint{text-align:center}
.form>.w{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(28px,6vw,90px);align-items:start}
.form .ask,.box{background:#fff;color:#14181f;--fg:#14181f;--bg:#fff;--mut:#4b5260;--ln:#dfe3e9;--link:#14181f;--b:var(--accent);--bt:var(--on);border-radius:var(--r);padding:clamp(20px,3vw,34px);box-shadow:0 22px 60px -34px rgb(0 0 0/.55),0 0 0 1px rgb(0 0 0/.07)}
.cn{display:grid;gap:4px;margin-top:22px}
.cn li{display:flex;gap:13px;align-items:center;min-height:46px;font-weight:550}
.cn .ic{color:var(--link)}
.cn a:hover{text-decoration:underline;text-underline-offset:4px}
.contact>.w{display:grid;grid-template-columns:1fr 1.2fr;gap:clamp(28px,5vw,80px)}
.hr{margin-top:26px}
.hr dl{margin-top:8px}
.hr dl div{display:flex;justify-content:space-between;gap:18px;padding:9px 0;border-bottom:1px solid var(--ln);max-width:430px}
.open{font-weight:650;margin-left:8px;padding:3px 11px;border-radius:99px;font-size:15px}
.open.y{background:#d9f5e2;color:#0b5a2b}.open.n{background:#fde3e0;color:#8f1a10}
.map{display:grid;gap:14px;align-content:start}
.map iframe,.mapx{width:100%;height:440px;border:0;border-radius:var(--r);background:var(--card)}
.mapx{display:grid;place-content:center;justify-items:center;text-align:center;gap:8px;padding:24px;background:repeating-linear-gradient(0deg,transparent 0 38px,var(--ln) 38px 39px),repeating-linear-gradient(90deg,transparent 0 38px,var(--ln) 38px 39px),var(--card)}
.mapx .ic{color:var(--link)}
.cta .h2{max-width:18ch}
.cta.v-photo{color:#fff;--fg:#fff;--mut:rgb(255 255 255/.92);--link:#fff;background:var(--dark)}
.lt{font-weight:600;margin-bottom:20px;color:var(--mut)}
.lg{display:flex;flex-wrap:wrap;gap:18px 44px;align-items:center}
.lg .p{height:58px;width:auto;object-fit:contain;background:none}
.lg span{font-weight:700;font-size:20px;opacity:.8}
.todo{padding:22px;border:2px dashed var(--ln);border-radius:var(--rs);color:var(--mut)}
/* planner */
.pln{display:grid;grid-template-columns:1.5fr 1fr;gap:clamp(24px,4vw,56px);align-items:start}
.co{display:grid;gap:28px}
.co .ct{max-width:220px}
.opts{display:flex;flex-wrap:wrap;gap:10px;margin-top:11px}
.op input{position:absolute;opacity:0;pointer-events:none}
.op span{display:grid;min-height:54px;align-content:center;padding:9px 18px;border-radius:var(--rs);box-shadow:inset 0 0 0 1.5px var(--ln);font-weight:600;cursor:pointer;line-height:1.3}
.op input:checked+span{box-shadow:inset 0 0 0 2.5px var(--link);background:color-mix(in srgb,var(--link) 9%,transparent)}
.op input:focus-visible+span{outline:3px solid var(--link);outline-offset:2px}
.sum{position:sticky;top:100px;background:#fff;color:#14181f;--fg:#14181f;--bg:#fff;--mut:#4b5260;--b:var(--accent);--bt:var(--on);border-radius:var(--r);padding:28px;display:grid;gap:14px;box-shadow:0 22px 60px -34px rgb(0 0 0/.55),0 0 0 1px rgb(0 0 0/.07)}
.tot{font-family:var(--head);font-weight:var(--hw);font-stretch:var(--ws);font-size:calc(50px*var(--k));line-height:1}
/* donate */
.donate>.w{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(28px,5vw,80px);align-items:start}
.dnx .p{aspect-ratio:4/3;height:auto;border-radius:var(--r);margin-top:24px}
.da{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.da button{text-align:left;padding:18px 20px;border-radius:var(--rs);box-shadow:inset 0 0 0 1.5px var(--ln);display:grid;gap:3px;background:var(--bg)}
.da b{font-family:var(--head);font-weight:var(--hw);font-size:calc(28px*var(--k));line-height:1.1}
.da span{font-size:16px;color:var(--mut);line-height:1.35}
.da [aria-checked=true]{box-shadow:inset 0 0 0 3px var(--fg)}
.dq{display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:center;margin-top:18px;padding:20px;border-radius:var(--r);background:#fff;color:#14181f;--mut:#4b5260;--link:#14181f;--fg:#14181f;--b:var(--accent);--bt:var(--on);box-shadow:0 0 0 1px rgb(0 0 0/.08)}
.id{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;margin-top:6px}
code{font:600 16px/1.4 ui-monospace,Menlo,monospace}
.paynow{margin-top:12px}
.dn .tiny{margin-top:16px}
/* one item */
.it,.po{padding-top:clamp(20px,3vw,40px)}
.back{display:inline-flex;gap:8px;align-items:center;min-height:46px;font-weight:600;color:var(--mut)}
.shots{display:grid;gap:12px;margin:12px 0 clamp(26px,4vw,48px);height:clamp(280px,40vw,520px)}
.shots.n2{grid-template-columns:2fr 1fr}
.shots.n3{grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr}
.shots.n3 .gb:first-child{grid-row:span 2}
.shots .gb:nth-child(n+4){display:none}
.shots .gb{border-radius:var(--r)}
.im{display:grid;grid-template-columns:1fr 390px;gap:clamp(28px,5vw,72px);align-items:start}
.fx{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:18px;padding:22px 0;margin:26px 0;border-block:1.5px solid var(--ln)}
.fx dt{font-size:16px;color:var(--mut)}.fx dd{font-weight:650}
.gap{margin:38px 0 18px}
.yn{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:36px}
.yn ul{display:grid;gap:10px;margin-top:14px}
.yn li{display:flex;gap:11px;line-height:1.45}
.yn .ic{color:#15803d;margin-top:2px}.yn .n .ic{color:var(--mut)}
.box{position:sticky;top:100px;display:grid;gap:16px}
.bp .pr{font-size:33px}
.box .ask{grid-template-columns:1fr;gap:14px}
.po .w{max-width:820px}
.po .p{border-radius:var(--r);aspect-ratio:16/9;height:auto;margin:24px 0}
.post .ph{aspect-ratio:16/10}
/* windows */
dialog{border:0;padding:0;margin:auto;width:min(100% - 24px,620px);max-height:calc(100dvh - 24px);border-radius:var(--r);background:#fff;color:#14181f;--fg:#14181f;--bg:#fff;--mut:#4b5260;--ln:#dfe3e9;--link:#14181f;--b:var(--accent);--bt:var(--on);overflow:auto}
dialog::backdrop{background:rgb(8 10 16/.62)}
.dw{padding:clamp(20px,4vw,34px)}
.dh{display:flex;justify-content:space-between;gap:16px;align-items:start;margin-bottom:18px}
.dh .h3{font-size:24px;font-family:var(--head);font-weight:var(--hw)}
.dh button{width:46px;height:46px;display:grid;place-items:center;margin:-8px -10px 0 0;flex:none}
.bk li{display:grid;grid-template-columns:1fr auto auto;gap:14px;align-items:center;padding:14px 0;border-bottom:1px solid var(--ln)}
.bk .ct{min-height:44px}.bk .ct button{width:42px;height:42px}.bk .ct span{min-width:26px;text-align:center;font-weight:650}
.bt{display:flex;justify-content:space-between;font-size:21px;font-weight:700;padding:18px 0}
#light{width:min(100% - 24px,1200px);background:#000;border-radius:var(--rs)}
#light img{width:100%;height:auto;max-height:86dvh;object-fit:contain;background:#000}
#light button{position:absolute;top:50%;width:54px;height:54px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;translate:0 -50%}
#light .l{left:12px}#light .r{right:12px}#light .c{top:12px;right:12px;translate:0}
#say{position:fixed;left:50%;translate:-50% 0;bottom:96px;z-index:60;background:#111;color:#fff;border-radius:16px;padding:14px 20px;max-width:min(92vw,460px);font-size:16px;line-height:1.45;box-shadow:0 20px 50px -18px rgb(0 0 0/.7);white-space:pre-line}
#say b{display:block}
/* bottom */
.foot{background:var(--bg);color:var(--fg);padding-block:clamp(48px,6vw,84px) 34px}
.fg{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.2fr;gap:34px}
.fg p.stt{margin-bottom:10px}
.fg li a{min-height:42px;display:inline-flex;align-items:center}
.fg li a:hover{text-decoration:underline;text-underline-offset:4px}
.fb{display:flex;flex-wrap:wrap;gap:10px 26px;justify-content:space-between;margin-top:44px;padding-top:22px;border-top:1px solid var(--ln);font-size:15px;color:var(--mut)}
.fb a{text-decoration:underline;text-underline-offset:4px}
.so{display:flex;gap:4px;margin:14px 0 0 -12px}
.dock{display:none}
.wfl{position:fixed;right:22px;bottom:22px;z-index:28;width:62px;height:62px;border-radius:50%;background:#1fa855;color:#fff;display:grid;place-items:center;box-shadow:0 14px 34px -12px rgb(0 0 0/.55)}
@media (max-width:1000px){
.nav,.top .b{display:none}.burger{display:grid}
.g3,.g4{grid-template-columns:1fr 1fr}
.im{grid-template-columns:1fr}.box{position:static}
.find{grid-template-columns:1fr 1fr}.find .f:nth-of-type(2){border:0}.find .b{grid-column:1/-1;margin-top:8px}.find .f:nth-of-type(3){grid-column:1/-1;border-top:1px solid var(--ln)}
.pln{grid-template-columns:1fr}.sum{position:static}
.fg{grid-template-columns:1fr 1fr}
.rb{display:none}
}
@media (max-width:760px){
body{padding-bottom:var(--dk,0)}
.top .w{min-height:68px;gap:12px}.logo{font-size:calc(22px*var(--k))}.logo img{height:44px}
.bar-over .top{margin-bottom:-68px}
.hero.v-split>.w:first-child,.hero.v-seam>.w,.hero.v-arch>.w:first-child,.hero.v-poster>.w,.story>.w,.faq>.w,.form>.w,.contact>.w,.donate>.w{grid-template-columns:1fr}
.g3,.g4,.g2,.dl,.yn,.ask,.fg{grid-template-columns:1fr}
.sp-l.g,.cs.g{gap:26px}
.v-icons .cs{gap:12px}.v-icons .cl{grid-template-columns:54px 1fr;padding:20px}
.pe.g{grid-template-columns:1fr 1fr}
.il.g{gap:18px}
.hero.v-photo{min-height:88svh;padding-top:140px}
.fl{left:14px;right:14px;bottom:14px;max-width:none}
.ar{height:auto;grid-template-columns:1fr 1fr;grid-template-rows:230px 170px}
.ar .p:first-child{grid-column:1/-1;grid-row:1;border-radius:999px 999px var(--rs) var(--rs)}
.ar .a0,.ar .a1{border-radius:var(--rs)}
.hero.v-seam>.w{min-height:0;gap:0}.hero.v-seam .ht{padding-bottom:0}
.sm-ph{min-height:300px;margin-inline:-20px}.sm-ph .p{inset:0;width:100%;-webkit-mask:linear-gradient(#0000,#000 16%);mask:linear-gradient(#0000,#000 16%)}
.big{inset:120px 0 auto}.hero.v-type .w{display:block;padding-top:120px}
.sun{margin-top:34px;box-shadow:0 0 0 8px color-mix(in srgb,var(--second) 26%,transparent),0 0 0 24px color-mix(in srgb,var(--second) 13%,transparent)}
.hero.v-round .ht{margin-top:44px}.foot .fg{grid-template-columns:1fr 1fr!important;gap:30px 20px}.foot .fg>div:first-child,.foot .fg>div:last-child{grid-column:1/-1}
.bdg{width:96px;height:96px;font-size:17px}
.find{grid-template-columns:1fr;padding:8px 14px 14px}.find .f{border:0!important;border-bottom:1px solid var(--ln)!important;padding:11px 4px}.find .f:nth-of-type(3){grid-column:auto}
.mosaic{grid-auto-rows:190px;grid-template-columns:1fr 1fr}.mosaic li,.mosaic li:nth-child(n){grid-column:span 1}.mosaic li:nth-child(3n+1){grid-column:1/-1}.mosaic.n4 li:nth-child(4),.mosaic.n2 li:nth-child(2){grid-column:1/-1}
.tiles.round{grid-template-columns:1fr 1fr}
.tt b{font-size:calc(24px*var(--k))}
.tl{width:100%}.tl>*{flex:1}.sr input{width:100%}.tl select{width:100%}
.mt .chips,[data-days]>.chips,.tools .chips,[data-gal]{flex-wrap:nowrap;overflow-x:auto;margin-inline:-20px;padding-inline:20px;width:calc(100% + 40px);scrollbar-width:none}
.chip{flex:none}
.tl-l li{grid-template-columns:1fr auto;gap:4px 14px}.tl-l li>div{grid-column:1;grid-row:2}.tl-l .ln{grid-column:2;grid-row:1;text-align:right}.tl-l .b{grid-column:2;grid-row:2}
.rows .card{flex-direction:column}.rows .card .ph{width:auto;aspect-ratio:16/10}
.sti{aspect-ratio:1}.sti .i2{right:10px;bottom:-26px}.v-right .sti{order:0}.v-right .sti .i2{left:10px}
.sti:has(.i2){margin-bottom:30px}
.gal{grid-template-columns:1fr 1fr}.gal.mix{grid-auto-rows:150px}
.tline li{grid-template-columns:1fr;gap:4px}.tline li>div{margin-left:7px}.tline .tm{padding-left:33px}
.shots,.shots.n2,.shots.n3{height:auto;grid-template-columns:1fr 1fr;grid-template-rows:260px 130px}.shots .gb:first-child{grid-column:1/-1;grid-row:1!important}.shots.n1{grid-template-rows:260px}.shots.n2{grid-template-rows:240px 150px}.shots.n2 .gb:nth-child(2){grid-column:1/-1}
.dq{grid-template-columns:1fr}.dq .qr{max-width:200px}
.da button{padding:14px}
.map iframe,.mapx{height:300px}
.play{width:76px;height:76px}
.countdown>.w{display:grid}.cd span{min-width:0;flex:1}
.wfl{display:none}
.dock{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;position:fixed;inset:auto 0 0;z-index:28;background:var(--bg);color:var(--fg);box-shadow:0 -1px 0 var(--ln),0 -14px 30px -22px rgb(0 0 0/.6);padding:8px 10px calc(8px + env(safe-area-inset-bottom));gap:8px}
.dock .b{min-height:50px;padding:8px 10px;font-size:16px}
.has-dock{--dk:67px}
.has-dock #say{bottom:84px}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;
