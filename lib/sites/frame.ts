/** The page inside the preview window. It has no access to this website: it only gets drawings and sends back what was tapped. */

import { fontFiles } from "./fonts";
import { icon } from "./icons";
import { RUNTIME } from "./runtime";

const svg = (path: string) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;

const I = {
  up: svg('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'),
  down: svg('<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>'),
  left: svg('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'),
  right: svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
  copy: icon("copy", 18),
  trash: icon("trash-2", 18),
  eye: icon("eye", 18),
  plus: svg('<path d="M5 12h14M12 5v14"/>'),
  photo: icon("camera", 18),
  edit: svg('<path d="M21.200 6.800a2.800 2.800 0 0 0-4-4L4 16l-1.500 5.500L8 20Z"/><path d="m15 5 4 4"/>'),
  bold: svg('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>'),
  italic: svg('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),
};

const EDIT_CSS = `
[data-e]{cursor:text;outline:none}[data-e]:empty::before{content:attr(data-hint);opacity:.5}[data-s]:not(.ed-on) [data-e]:empty{display:none}[data-s]{scroll-margin-top:84px}
[data-p]{cursor:pointer}[data-b]{cursor:text}.is-hid{opacity:.35;filter:grayscale(1)}
[contenteditable=true]{caret-color:#2a3ce8;-webkit-user-select:text;user-select:text}
#ed,#ed *{box-sizing:border-box;font:600 14px/1 Inter,system-ui,-apple-system,sans-serif;letter-spacing:0;text-transform:none}
#ed .o{position:fixed;z-index:9000;pointer-events:none;border-radius:4px;display:none}
#ed .h{box-shadow:0 0 0 2px #2a3ce8,0 0 0 3px #fff}#ed .hs{box-shadow:inset 0 0 0 2px rgb(42 60 232/.35)}#ed .s1{box-shadow:inset 0 0 0 3px #2a3ce8;border-radius:0}
#ed .t{position:fixed;z-index:9002;display:none;align-items:center;gap:0;background:#14183a;color:#fff;border-radius:12px;padding:3px;box-shadow:0 10px 30px -8px rgb(0 0 0/.5);max-width:calc(100vw - 16px)}
#ed .t b{padding:0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px}
#ed .t button{width:40px;height:40px;display:grid;place-items:center;border-radius:9px;background:none;border:0;color:#fff;cursor:pointer;padding:0;flex:none}#ed .t button.w2{width:auto;padding:0 12px;display:flex;gap:7px;align-items:center}
#ed .t button:hover{background:rgb(255 255 255/.16)}#ed .t button:focus-visible{outline:2px solid #fff;outline-offset:-3px}#ed .t button[disabled]{opacity:.32;pointer-events:none}
#ed .add{position:fixed;z-index:9001;display:none;height:42px;padding:0 18px 0 12px;gap:7px;align-items:center;border-radius:99px;border:2px solid #fff;background:#2a3ce8;color:#fff;cursor:pointer;box-shadow:0 8px 22px -8px rgb(0 0 0/.55);transform:translate(-50%,-50%)}
@media (min-width:761px){#ed .t [data-do=edit]{display:none}}
@media (max-width:560px){#ed .t button{width:40px}#ed .t b{display:none}}
.wfl,.dock{opacity:.9}
[dir=rtl] #ed [data-row=back] svg,[dir=rtl] #ed [data-row=next] svg{scale:-1 1}
`;

/* Text, photos and buttons on the page can be tapped. Everything else keeps working as on the real website. */
const EDIT = String.raw`(function(){
"use strict";
var D=document,W=window,sel=null,row=null,hot=null,ed=null,raf=0,dirty=false;
var $=function(s,r){return (r||D).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))};
var post=function(m){parent.postMessage(m,"*")};
var ui=D.createElement("div");ui.id="ed";
ui.innerHTML='<div class="o hs"></div><div class="o s1"></div><div class="o h"></div><button class="add" type="button">__plus__Add section</button>'
+'<div class="t ts" role="toolbar" aria-label="Section"><b></b><button data-do="edit" aria-label="Settings of this section" title="Settings">__edit__</button><button data-do="up" aria-label="Move up" title="Move up">__up__</button><button data-do="down" aria-label="Move down" title="Move down">__down__</button><button data-do="photo" aria-label="Change the photo" title="Change the photo">__photo__</button><button data-do="copy" aria-label="Copy this section" title="Copy this section">__copy__</button><button data-do="hide" aria-label="Hide or show" title="Hide or show">__eye__</button><button data-do="delete" aria-label="Delete this section" title="Delete this section">__trash__</button></div>'
+'<div class="t tr2" role="toolbar" aria-label="Card"><button data-row="back" aria-label="Move back" title="Move back">__left__</button><button data-row="next" aria-label="Move forward" title="Move forward">__right__</button><button data-row="copy" aria-label="Add one more" title="Add one more">__plus__</button><button data-row="delete" aria-label="Delete this one" title="Delete this one">__trash__</button></div>'
+'<div class="t tt2" role="toolbar" aria-label="Text"><button data-cmd="bold" aria-label="Bold" title="Bold">__bold__</button><button data-cmd="italic" aria-label="Italic" title="Italic">__italic__</button></div>';
D.documentElement.appendChild(ui);
var hs=$(".hs",ui),s1=$(".s1",ui),h=$(".h",ui),ts=$(".ts",ui),tr=$(".tr2",ui),tt=$(".tt2",ui),addB=$(".add",ui);
function box(o,el,pad){if(!el||!el.isConnected){o.style.display="none";return null}var r=el.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight){o.style.display="none";return null}pad=pad||0;o.style.cssText="display:block;left:"+(r.left-pad)+"px;top:"+(r.top-pad)+"px;width:"+(r.width+pad*2)+"px;height:"+(r.height+pad*2)+"px";return r}
function put(t,x,y){t.style.display="flex";var w=t.offsetWidth,hh=t.offsetHeight;t.style.left=Math.max(8,Math.min(innerWidth-w-8,x))+"px";t.style.top=Math.max(8,Math.min(innerHeight-hh-8,y))+"px"}
function headH(){var t=$(".top");return t?Math.max(0,t.getBoundingClientRect().bottom):0}
function place(){raf=0;
var over=hot&&hot.sec&&hot.sec!==sel?hot.sec:null;box(hs,over);
var r=box(s1,sel);if(r){var n=$("b",ts);n.textContent=(W.NAMES||{})[sel.dataset.s]||"Section";var hid=sel.classList.contains("is-hid");$('[data-do=hide]',ts).setAttribute("aria-pressed",String(hid));$('[data-do=photo]',ts).style.display=$(".bgp [data-p],.sm-ph [data-p],.cut [data-p]",sel)?"":"none";
var all=$$("[data-s]"),i=all.indexOf(sel);$('[data-do=up]',ts).disabled=i<1;$('[data-do=down]',ts).disabled=i>all.length-2;
put(ts,r.right-ts.offsetWidth-14,Math.max(Math.min(headH(),innerHeight*.3)+10,r.top+12));
var dk=$(".dock"),bot=Math.min(r.bottom,innerHeight-34-(dk?dk.offsetHeight:0));if(r.bottom>40){addB.style.cssText="display:flex;left:"+(r.left+r.width/2)+"px;top:"+bot+"px"}else addB.style.display="none"}else{ts.style.display="none";addB.style.display="none"}
var el=ed||(hot&&hot.el);box(h,el&&el.isConnected?el:null,5);
if(row&&row.isConnected){var q=row.getBoundingClientRect(),p=row.dataset.i.split("|")[1].split("."),k=+p[p.length-1],cnt=$$('[data-i^="'+row.dataset.i.replace(/\d+$/,"")+'"]').length;if(q.bottom>0&&q.top<innerHeight){$('[data-row=back]',tr).disabled=k<1;$('[data-row=next]',tr).disabled=k>=cnt-1;$('[data-row=delete]',tr).disabled=cnt<2;put(tr,q.left,q.bottom+8)}else tr.style.display="none"}else tr.style.display="none";
if(ed&&ed.isConnected&&!/^(SPAN|B)$/.test(ed.tagName)){var e=ed.getBoundingClientRect();var over=e.top-tt.offsetHeight-12;put(tt,e.left,over<headH()+4||over<8?e.bottom+12:over);if(over<headH()+4&&row)tr.style.display="none"}else tt.style.display="none"}
function soon(){if(!raf)raf=requestAnimationFrame(place)}
function lit(){$$(".ed-on").forEach(function(o){if(o!==sel)o.classList.remove("ed-on")});if(sel)sel.classList.add("ed-on")}
function pick(x){sel=x?x.closest("[data-s]"):null;lit();row=x?x.closest("[data-i]"):null;soon()}
function parts(v){var i=v.indexOf("|");return {at:v.slice(0,i),path:v.slice(i+1)}}
function send(kind,el,v){var p=v?parts(v):{at:"",path:""};post({site:"select",kind:kind,at:p.at,path:p.path,id:sel?sel.dataset.s:"",row:row?parts(row.dataset.i):null})}
function clean(el){if(!el.textContent.trim()&&!el.querySelector("img"))el.innerHTML="";return el.innerHTML.replace(/&nbsp;/g," ").replace(/<div>|<p>/gi,"<br>").replace(/<\/div>|<\/p>/gi,"")}
function stop(){if(!ed)return;var el=ed;ed=null;el.contentEditable="false";el.removeAttribute("contenteditable");if(dirty){dirty=false;var html=clean(el),p=parts(el.dataset.e);$$("[data-e]").forEach(function(o){if(o!==el&&o.dataset.e===el.dataset.e)o.innerHTML=html});post({site:"text",at:p.at,path:p.path,html:html,done:true})}soon()}
function start(el,e){stop();ed=el;dirty=false;el.contentEditable="true";el.focus({preventScroll:true});var s=getSelection(),r=null;if(e&&D.caretPositionFromPoint){var c=D.caretPositionFromPoint(e.clientX,e.clientY);if(c&&el.contains(c.offsetNode)){r=D.createRange();r.setStart(c.offsetNode,c.offset)}}else if(e&&D.caretRangeFromPoint){r=D.caretRangeFromPoint(e.clientX,e.clientY);if(r&&!el.contains(r.startContainer))r=null}
if(!r){r=D.createRange();r.selectNodeContents(el);r.collapse(false)}s.removeAllRanges();s.addRange(r);soon()}
function eat(e){e.preventDefault();e.stopPropagation()}

D.addEventListener("click",function(e){var t=e.target,x;
if(ui.contains(t)){eat(e);var b=t.closest("button");if(!b)return;
if(b===addB)return post({site:"add",after:sel?sel.dataset.s:""});
if(b.dataset.do==="photo"){var im=$(".bgp [data-p],.sm-ph [data-p],.cut [data-p]",sel);return send("photo",im,im.dataset.p)}
if(b.dataset.do){stop();return post({site:"do",op:b.dataset.do,id:sel.dataset.s})}
if(b.dataset.row){stop();var p=parts(row.dataset.i);return post({site:"row",op:b.dataset.row,at:p.at,path:p.path})}
return}
if(t.closest("dialog"))return;
if(x=t.closest("[data-e]")){eat(e);if(x===ed)return;pick(x);start(x,e);var a=x.closest("[data-b]");return a?send("button",a,a.dataset.b):send("text",x,x.dataset.e)}
stop();
if(x=t.closest("[data-b]")){eat(e);pick(x);return send("button",x,x.dataset.b)}
if(x=t.closest("[data-c]")){eat(e);pick(x);return send("icon",x,x.dataset.c)}
if(x=t.closest("[data-o]")){eat(e);pick(x);return send("other",x,x.dataset.o)}
if(x=t.closest("[data-p]")){eat(e);pick(x);return send("photo",x,x.dataset.p)}
if(x=t.closest("button.gb,.vid,.tile")){var g=$("[data-p]",x);if(g){eat(e);pick(x);return send("photo",g,g.dataset.p)}}
if((x=t.closest("[data-it]"))&&!t.closest("[data-add]")){eat(e);pick(x);return post({site:"select",kind:"card",at:"@item:"+x.dataset.it,path:"",id:sel?sel.dataset.s:"",row:null})}
if(x=t.closest(".foot")){if(!t.closest("a[data-go]")){eat(e);pick(null);return post({site:"panel",to:"business"})}}
if(t.closest("a[href]")&&!t.closest("[data-go],[data-book]"))e.preventDefault();
if(t.closest("[data-go],[data-tabs] [role=tab],[data-day][role=tab],.chip,.seg button,.rb,[data-menu],[data-step],select,input,textarea,[data-amount],[data-term],[data-add],[data-open]")){pick(t);return}
if(t.closest("summary"))e.preventDefault();
if(x=t.closest("[data-s]")){pick(t);if(!t.closest("[data-book],[data-video],button[type=submit]"))eat(e);return send("section",x)}
pick(null);post({site:"select",kind:"none",at:"",path:"",id:""})},true);
D.addEventListener("submit",function(e){if(!e.target.closest("dialog"))eat(e)},true);
D.addEventListener("mousedown",function(e){if(ui.contains(e.target)){e.preventDefault();var b=e.target.closest("[data-cmd]");if(b&&ed){D.execCommand(b.dataset.cmd);dirty=true}}},true);
D.addEventListener("mouseover",function(e){var t=e.target;if(ui.contains(t))return;var s=t.closest("[data-s]");hot={sec:s,el:t.closest("dialog")?null:t.closest("[data-e],[data-b],[data-c],[data-o],[data-p]")};soon()});
D.addEventListener("mouseleave",function(){hot=null;soon()});
D.addEventListener("focusout",function(e){if(ed&&e.target===ed)setTimeout(function(){if(ed===e.target&&D.activeElement!==ed)stop()},0)});
D.addEventListener("input",function(e){if(ed&&ed.contains(e.target)){dirty=true;if(!ed.textContent.trim())ed.innerHTML="";var p=parts(ed.dataset.e);post({site:"text",at:p.at,path:p.path,html:clean(ed)});soon()}});
D.addEventListener("paste",function(e){if(!ed)return;e.preventDefault();D.execCommand("insertText",false,(e.clipboardData||W.clipboardData).getData("text/plain"))});
D.addEventListener("keydown",function(e){if(ed){e.stopPropagation();if(e.key==="Escape"){e.preventDefault();stop()}
else if(e.key==="Enter"){e.preventDefault();if(/^(SPAN|B|DT|DD)$/.test(ed.tagName))stop();else D.execCommand("insertLineBreak")}
else if(e.key===" "&&ed.closest("button,summary")){e.preventDefault();D.execCommand("insertText",false," ")}return}
if((e.metaKey||e.ctrlKey)&&/^[zy]$/i.test(e.key)){e.preventDefault();post({site:"key",key:e.key.toLowerCase()==="y"||e.shiftKey?"redo":"undo"})}
if(e.key==="Escape"){pick(null);post({site:"select",kind:"none",at:"",path:"",id:""})}},true);
D.addEventListener("keyup",function(e){if(ed&&e.key===" "&&ed.closest("button,summary"))e.preventDefault()},true);
W.addEventListener("scroll",soon,{passive:true});W.addEventListener("resize",soon);D.addEventListener("load",soon,true);
W.SiteEdit={busy:function(){return !!ed},before:function(){return {s:sel&&sel.dataset.s,i:row&&row.dataset.i}},after:function(k,want){ed=null;hot=null;var id=want===undefined?k.s:want;sel=id?$('[data-s="'+id+'"]'):null;row=k.i&&want===undefined?$$("[data-i]").filter(function(x){return x.dataset.i===k.i})[0]||null:null;lit();soon()}};
})();`.replace(/__(\w+)__/g, (_, key: keyof typeof I) => I[key].replace(/'/g, "\\'"));

const MAIN = String.raw`(function(){
var D=document,W=window,urls={},css="",first=true;
function fill(){Array.prototype.forEach.call(D.querySelectorAll("img[data-up]"),function(i){var u=urls[i.dataset.up];if(u&&i.src!==u)i.src=u})}
W.addEventListener("message",function(e){if(e.source!==parent)return;var m=e.data||{};
if(m.type==="blobs"){m.list.forEach(function(b){if(!urls[b.id])urls[b.id]=URL.createObjectURL(b.blob)});fill()}
if(m.type==="doc"){var y=m.keep?W.scrollY:0,k=W.SiteEdit&&m.keep?W.SiteEdit.before():{};if(m.css!==css){css=m.css;D.getElementById("css").textContent=css}
W.NAMES=m.names||{};D.documentElement.lang=m.lang||"en";D.documentElement.dir=/^ar/.test(m.lang)?"rtl":"ltr";D.body.className=m.cls;D.body.style.overflow="";D.body.innerHTML=m.html;fill();if(!first||!m.keep)W.scrollTo({top:y,behavior:"instant"});first=false;W.SiteBoot(m.find);if(W.SiteEdit)W.SiteEdit.after(k,m.select);
if(m.select){var s=D.querySelector('[data-s="'+m.select+'"]');if(s){var r=s.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)s.scrollIntoView({block:"start",behavior:m.keep?"smooth":"instant"})}}}
if(m.type==="focus"){var t=D.querySelector('[data-s="'+m.id+'"]');if(t){t.scrollIntoView({behavior:"smooth",block:"start"});if(W.SiteEdit)W.SiteEdit.after({},m.id)}}});
W.addEventListener("dragover",function(e){e.preventDefault()});W.addEventListener("drop",function(e){e.preventDefault()});
parent.postMessage({site:"ready"},"*")})();`;

/** Letters start loading at once, not after the first drawing. */
const early = (font: string | undefined, base: string) => (font ? fontFiles(font).filter((f) => !/-hi/.test(f)).map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${base}${f}.woff2">`).join("") : "");

/** The empty page that waits for drawings. `font` is the pair the design starts with, `words` translates the small tools. */
export const frame = (edit: boolean, font?: string, base = "", words: (text: string) => string = (text) => text) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${early(font, base)}<style id="css"></style>${edit ? `<style>${EDIT_CSS}</style>` : ""}</head><body><script>window.SAMPLE=true;window.WAIT=true;${edit ? "window.EDIT=true;" : ""}</script><script>${RUNTIME}</script>${edit ? `<script>${EDIT.replace(/(aria-label|title)="([^"]+)"|(Add section)(?=<)|(?<=\|\|")(Section)(?=")/g, (_, name?: string, text?: string, add?: string, section?: string) => (name ? `${name}="${words(text!)}"` : words((add ?? section)!)))}</script>` : ""}<script>${MAIN}</script></body></html>`;

/** A still picture of the top of a website, without any script. */
export const still = (css: string, cls: string, html: string, arabic = false) =>
  `<!doctype html><html ${arabic ? 'lang="ar" dir="rtl"' : 'lang="en"'}><head><meta charset="utf-8"><meta name="viewport" content="width=1280"><style>${css}body{overflow:hidden!important;pointer-events:none}.wfl,.dock,[data-close-notice]{display:none!important}*{animation:none!important}</style></head><body class="${cls}">${html}</body></html>`;
