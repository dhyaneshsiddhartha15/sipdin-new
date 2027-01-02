/** The script inside every website: search, filters, basket, forms, photos. Plain JavaScript, no library. */

export const RUNTIME = String.raw`(function(){
"use strict";
var D=document,W=window,mem={},wired=false;
var $=function(s,r){return (r||D).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||D).querySelectorAll(s))};
var store={get:function(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return mem[k]||null}},set:function(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
var inr=function(n){return (rtl()?"\u200E":"")+"\u20B9"+Math.round(n).toLocaleString("en-IN")};
function data(){try{return JSON.parse($("#site-data").textContent)}catch(e){return {}}}
/* The words of this script, in the language of the website. */
function T(s,x){s=(data().t||{})[s]||s;return x==null?s:s.replace("{x}",x)}
function rtl(){return D.documentElement.dir==="rtl"}
var sayT;
function say(t,ms){var b=$("#say");if(!b)return;b.innerHTML="";t.split("\n\n").forEach(function(x,i){var p=D.createElement(i?"span":"b");p.textContent=x+(i?"\n":"");b.appendChild(p)});b.hidden=false;clearTimeout(sayT);sayT=setTimeout(function(){b.hidden=true},ms||4200)}
function open(id){var d=D.getElementById(id);if(d&&d.showModal&&!d.open){d.showModal();}return d}
/* In a sample nothing is sent. It shows what the owner would receive. */
function send(url,text){if(W.SAMPLE){var el=$("dialog[open]");if(el)el.close();say(T("Sample. This message would reach your WhatsApp:")+"\n\n"+text,9000);return}W.open(url,"_blank","noopener")}
function whats(text){send("https://wa.me/"+data().wa+"?text="+encodeURIComponent(text),text)}

function check(form){var bad=null;$$("input[required]",form).forEach(function(i){var ok=i.value.trim()&&(i.type!=="tel"||i.value.replace(/\D/g,"").length>=8);i.setAttribute("aria-invalid",ok?"false":"true");if(!ok&&!bad)bad=i});
var ds=$$("input[data-day]",form);if(!bad&&ds.length===2&&ds[0].value&&ds[1].value&&ds[1].value<=ds[0].value){bad=ds[1];bad.setAttribute("aria-invalid","true");bad.dataset.why=T("Choose a check-out day after the check-in day.")}
var er=$(".er",form);if(er){er.hidden=!bad;if(bad){er.textContent=bad.dataset.why||(bad.type==="tel"?T("Please write a phone number we can call."):bad.type==="date"?T("Please choose a date."):T("Please fill in: ")+(bad.name||T("this field"))+".");delete bad.dataset.why}}if(bad)bad.focus();return !bad}
function nice(v){return /^\d{4}-\d\d-\d\d$/.test(v)?new Date(v+"T00:00").toLocaleDateString(data().lang==="ar"?"ar-AE-u-nu-latn":"en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"}):v}
function lines(form){var out=[];$$("input,select,textarea",form).forEach(function(i){if(!i.name||((i.type==="checkbox"||i.type==="radio")&&!i.checked))return;var v=(i.value||"").trim();if(!v||v===T("Not sure yet")||(i.name===T("Children")&&v==="0"))return;var last=out[out.length-1];if(last&&last[0]===i.name)last[1]+=", "+v;else out.push([i.name,nice(v)])});return out}

/* ---- basket ---- */
function key(){return "basket-"+(data().key||"")}
function basket(){return store.get(key())||[]}
function draw(){var b=basket(),n=0,sum=0;b.forEach(function(x){n+=x.n;sum+=x.n*x.p});$$("[data-count-all]").forEach(function(i){i.textContent=n;i.hidden=!n});
$$("[data-basket],[data-basket-page]").forEach(function(box){box.innerHTML="";if(!b.length){var p=D.createElement("p");p.textContent=T("Your basket is empty. Add something you like.");box.appendChild(p);return}
var ul=D.createElement("ul");ul.className="bk";b.forEach(function(x,i){var li=D.createElement("li");li.innerHTML='<b></b><div class="ct"><button type="button" aria-label="'+T("One less")+'" data-less="'+i+'">\u2212</button><span></span><button type="button" aria-label="'+T("One more")+'" data-more="'+i+'">+</button></div><span></span>';$("b",li).textContent=x.t;$(".ct span",li).textContent=x.n;li.lastChild.textContent=inr(x.n*x.p);ul.appendChild(li)});box.appendChild(ul);
var t=D.createElement("p");t.className="bt";t.innerHTML="<span>"+T("Total")+"</span><span></span>";t.lastChild.textContent=inr(sum);box.appendChild(t);
var f=D.createElement("form");f.className="ask";f.noValidate=true;f.dataset.order="1";f.innerHTML='<label class="f"><span>'+T("Your name")+'</span><input name="'+T("Your name")+'" autocomplete="name" required></label><label class="f"><span>'+T("Phone")+'</span><input name="'+T("Phone")+'" type="tel" autocomplete="tel" required></label><label class="f wide"><span>'+T("Address, or write pickup")+'</span><textarea name="'+T("Address")+'" rows="2" autocomplete="street-address"></textarea></label><p class="er" role="alert" hidden></p><button class="b b1 wide" type="submit"><span>'+T("Send the order on WhatsApp")+'</span></button>';box.appendChild(f);
if(data().qr){var q=D.createElement("div");q.className="dq";q.innerHTML=data().qr+'<div><p class="stt">'+T("Pay {x} with UPI",inr(sum))+'</p><p class="sm">'+T("Scan with any UPI app and type the amount, or pay after we confirm your order.")+'</p></div>';box.appendChild(q)}})}
function add(id,t,p,n){var b=basket(),x=b.filter(function(y){return y.id===id})[0];if(x)x.n+=n;else b.push({id:id,t:t,p:p,n:n});b=b.filter(function(y){return y.n>0});store.set(key(),b);draw()}

/* ---- lists ---- */
function filter(box){var t=$("[data-tools]",box),list=$(".il,.rows",box);if(!t||!list)return;var cat=($('[data-cat][aria-pressed="true"]',t)||{dataset:{}}).dataset.cat||"",q=($("[data-q]",t).value||"").trim().toLowerCase(),max=+(box.dataset.max||0),by=$("[data-sort]",t).value,n=0,all=$$(".card",list);
if(!list.order)list.order=all.slice();var o=list.order.slice();if(by)o.sort(function(a,b){return (a.dataset.p-b.dataset.p)*(by==="low"?1:-1)});o.forEach(function(x){list.appendChild(x)});
all.forEach(function(x){var ok=(!cat||x.dataset.c===cat)&&(!max||+x.dataset.p<=max)&&q.split(/\s+/).every(function(w){return x.dataset.n.indexOf(w)>-1});x.hidden=!ok;if(ok)n++});$(".none",box).hidden=n>0}
function applyFind(f){var box=$("[data-tools]");if(!box)return false;var sec=box.closest(".s");if(f.cat!=null)$$("[data-cat]",box).forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.cat===f.cat))});$("[data-q]",box).value=f.q||"";sec.dataset.max=f.max||"";filter(sec);sec.scrollIntoView();return true}

function total(f){var n=+($("[data-count]",f)||{value:1}).value||1,s=(+f.dataset.base||0)*n;$$("input[data-p]:checked",f).forEach(function(i){s+=(+i.dataset.p)*(i.dataset.once?1:n)});$("[data-total]",f).textContent=inr(s);return s}

var shots=[],at=0;
function show(i){at=(i+shots.length)%shots.length;var im=$("#light img");im.src=shots[at].currentSrc||shots[at].src;im.alt=shots[at].alt}

function tick(){$$("[data-until]").forEach(function(c){var ms=new Date(c.dataset.until).getTime()-Date.now(),b=$$("b",c);if(isNaN(ms)||ms<0)ms=0;[864e5,36e5,6e4,1e3].forEach(function(u,i){var v=Math.floor(ms/u);ms-=v*u;if(b[i])b[i].textContent=v})})}
function hours(){$$("[data-hours]").forEach(function(s){try{var h=JSON.parse(s.dataset.hours),now=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"})),d=(now.getDay()+6)%7,m=now.getHours()*60+now.getMinutes(),mins=function(t){var a=t.split(":");return a[0]*60+(+a[1])},t=h[d],y=t&&m>=mins(t[0])&&m<mins(t[1]);s.textContent=T(y?"Open now":"Closed now");s.className="open "+(y?"y":"n")}catch(e){}})}
function sun(){var t=$(".top");if(t)t.classList.toggle("on",W.scrollY>40)}

function menu(on){var s=$("#sheet");if(!s)return;s.hidden=!on;$$("[data-menu]").forEach(function(b){b.setAttribute("aria-expanded",String(on))});D.body.style.overflow=on?"hidden":"";if(on)$("button",s).focus()}

function click(e){var t=e.target,b;
if(b=t.closest("[data-menu]"))return menu($("#sheet").hidden);
if(b=t.closest("#sheet a"))menu(false);
if(b=t.closest("[data-close]"))return b.closest("dialog").close();
if(t.tagName==="DIALOG")return t.close();
if(b=t.closest("[data-close-notice]")){b.closest("[data-notice]").remove();return}
if(b=t.closest("[data-book]")){e.preventDefault();var d=open("ask");if(!d)return;var s=$("[data-pick]",d),v=b.dataset.book;if(s){var f=false;$$("option",s).forEach(function(o){if(v&&o.textContent===v){s.value=o.value;f=true}});if(v&&!f){var o=D.createElement("option");o.textContent=v;s.appendChild(o);s.value=v}}return}
if(b=t.closest("[data-open]"))return void open(b.dataset.open);
if(b=t.closest("[data-step]")){var i=$("input",b.parentNode);i.value=Math.max(+(i.dataset.min||0),Math.min(99,(+i.value||0)+(+b.dataset.step)));i.dispatchEvent(new Event("change",{bubbles:true}));return}
if(b=t.closest("[data-add]")){add(b.dataset.add,b.dataset.name,+b.dataset.price,1);say(b.dataset.name+T(" is in your basket."),2200);return}
if(b=t.closest("[data-less]")){var x=basket()[+b.dataset.less];return add(x.id,x.t,x.p,-1)}
if(b=t.closest("[data-more]")){var y=basket()[+b.dataset.more];return add(y.id,y.t,y.p,1)}
if(b=t.closest("[data-cat]")){$$("[data-cat]",b.parentNode).forEach(function(o){o.setAttribute("aria-pressed",String(o===b))});b.closest(".s").dataset.max="";return filter(b.closest(".s"))}
if(b=t.closest("[data-k].chip")){$$(".chip",b.parentNode).forEach(function(o){o.setAttribute("aria-pressed",String(o===b))});$$("[data-light]>li",b.closest(".s")).forEach(function(l){l.hidden=!!b.dataset.k&&l.dataset.k!==b.dataset.k});return}
if(b=t.closest("[data-tabs] [role=tab]")){var box=b.closest("[data-tabs]");$$("[role=tab]",box).forEach(function(o){var on=o===b;o.setAttribute("aria-selected",String(on));D.getElementById(o.getAttribute("aria-controls")).hidden=!on});return}
if(b=t.closest("[data-day][role=tab]")){return day(b.closest("[data-days]"),+b.dataset.day)}
if(b=t.closest("[data-term]")){var pl=b.closest("[data-plans]");$$("[data-term]",pl).forEach(function(o){o.setAttribute("aria-checked",String(o===b))});$$("[data-price-term]",pl).forEach(function(o){o.hidden=o.dataset.priceTerm!==b.dataset.term});return}
if(b=t.closest("[data-amount]")){var dn=b.closest("[data-donate]"),a=b.dataset.amount;$$("[data-amount]",dn).forEach(function(o){o.setAttribute("aria-checked",String(o===b))});$$("[data-qr]",dn).forEach(function(o){o.hidden=o.dataset.qr!==a});$$("[data-pay]",dn).forEach(function(o){o.hidden=o.dataset.pay!==a});return}
if(b=t.closest("[data-copy]")){var c=b.dataset.copy;if(navigator.clipboard)navigator.clipboard.writeText(c).then(function(){say(T("Copied: ")+c,2200)},function(){say(c)});return}
if(b=t.closest("[data-video]")){if(!b.dataset.video)return say(T("The film comes soon."));b.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+b.dataset.video+'?autoplay=1" title="'+T("Film")+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';return}
if((b=t.closest("[data-light] .gb"))&&!W.EDIT){shots=$$(".gb img",b.closest("[data-light]")).filter(function(i){return !i.closest("[hidden]")});show(shots.indexOf($("img",b)));open("light");return}
if(b=t.closest("#light .l"))return show(at-1);if(b=t.closest("#light .r"))return show(at+1);
if(b=t.closest(".rb")){var r=$(".rt",b.parentNode);r.scrollBy({left:r.clientWidth*.8*(b.classList.contains("l")?-1:1)*(rtl()?-1:1),behavior:"smooth"});return}
if(W.SAMPLE&&(b=t.closest("a[href]"))){var h=b.getAttribute("href");if(b.dataset.go!=null){e.preventDefault();parent.postMessage({site:"go",to:b.dataset.go},"*");return}
if(/^(https:\/\/wa\.me|tel:|mailto:|upi:|https:\/\/www\.google\.com\/maps)/.test(h)){e.preventDefault();say(/wa\.me/.test(h)?T("Sample. This message would reach your WhatsApp:")+"\n\n"+decodeURIComponent((h.split("text=")[1]||"").replace(/\+/g," ")):/^tel/.test(h)?T("Sample. On your website this calls you."):/^mailto/.test(h)?T("Sample. On your website this writes you an email."):/^upi/.test(h)?T("Sample. On a phone this opens a UPI app with the amount filled in."):T("Sample. On your website this opens Google Maps at your door."),6000)}}}

function day(box,n){$$("[data-day]",box).forEach(function(o){o.setAttribute("aria-selected",String(+o.dataset.day===n))});var k=0;$$("[data-on]",box).forEach(function(l){var on=l.dataset.on.charAt(n)==="1";l.hidden=!on;if(on)k++});$(".none",box).hidden=k>0}

function submit(e){var f=e.target;
if(f.matches("[data-find]")){e.preventDefault();var v={cat:f.cat.value,q:f.q.value,max:f.max.value};if(applyFind(v))return;store.set("find",v);var to=f.getAttribute("data-to");if(W.SAMPLE)parent.postMessage({site:"go",to:f.dataset.go,find:v},"*");else location.href=to;return}
if(f.matches("[data-order]")){e.preventDefault();if(!check(f))return;var b=basket(),s=0,t=T("Namaste {x}, I would like to order:",data().name)+"\n";b.forEach(function(x){s+=x.n*x.p;t+="\n"+x.n+" x "+x.t+" = "+inr(x.n*x.p)});t+="\n"+T("Total")+": "+inr(s)+"\n";lines(f).forEach(function(l){t+="\n"+l[0]+": "+l[1]});save(t,f);whats(t);return}
if(f.matches("[data-ask]")){e.preventDefault();if(!check(f))return;var m=f.dataset.ask+"\n";lines(f).forEach(function(l){m+="\n"+l[0]+": "+l[1]});if(f.matches("[data-calc]"))m+="\n"+T("Estimate")+": "+inr(total(f));save(m,f);whats(m)}}
/* In WordPress every enquiry is also kept in the dashboard. */
function save(t,f){if(!W.SITE_SAVE)return;var b=new FormData();b.append("action","site_enquiry");b.append("nonce",W.SITE_SAVE.nonce);b.append("text",t);b.append("trap",(f.trap||{}).value||"");try{fetch(W.SITE_SAVE.url,{method:"POST",body:b,keepalive:true})}catch(e){}}

function change(e){var t=e.target,f;if(t.matches("[data-sort]"))filter(t.closest(".s"));if(f=t.closest("[data-calc]"))total(f);if(t.matches("[data-vegonly]"))$$("[data-veg]",t.closest("[data-tabs]")).forEach(function(l){l.hidden=t.checked&&l.dataset.veg==="0"})}
function input(e){if(e.target.matches("[data-q]"))filter(e.target.closest(".s"));if(e.target.getAttribute("aria-invalid")==="true"&&e.target.value.trim())e.target.setAttribute("aria-invalid","false")}

function boot(find){var today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());today=today.toISOString().slice(0,10);
$$("input[data-day]").forEach(function(i){i.min=today});$$("[data-calc]").forEach(total);draw();tick();hours();sun();
$$("[data-days]").forEach(function(b){day(b,(new Date().getDay()+6)%7)});
var f=find||(!W.SAMPLE&&store.get("find"));if(f&&$("[data-tools]")){applyFind(f);store.set("find",null)}
$$("[data-rail]").forEach(function(r){var t=$(".rt",r),l=$(".l",r),n=$(".r",r),u=function(){var x=t.scrollLeft*(rtl()?-1:1);l.disabled=x<8;n.disabled=x+t.clientWidth>t.scrollWidth-8};t.addEventListener("scroll",u,{passive:true});u()});
if(!wired){wired=true;D.addEventListener("click",click);D.addEventListener("submit",submit);D.addEventListener("change",change);D.addEventListener("input",input);W.addEventListener("scroll",sun,{passive:true});setInterval(tick,1000);
D.addEventListener("keydown",function(e){if(e.key==="Escape")menu(false);var l=$("#light");if(l&&l.open){if(e.key==="ArrowLeft")show(at-(rtl()?-1:1));if(e.key==="ArrowRight")show(at+(rtl()?-1:1))}});
var p=$("#pop");if(p&&!W.EDIT&&!store.get("pop-"+data().key))setTimeout(function(){if(!$("dialog[open]")){open("pop");store.set("pop-"+data().key,1)}},(+p.dataset.after||8)*1000)}}
W.SiteBoot=boot;if(!W.WAIT)boot();
})();`;
